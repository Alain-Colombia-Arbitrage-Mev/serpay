package api

import (
	"net"
	"net/http"
	"sync"
	"time"
)

// limiter limita peticiones por IP en una ventana deslizante (en memoria).
// Suficiente para frenar abuso del enlace mágico; en varias instancias cada una
// lleva su propia cuenta.
type limiter struct {
	mu     sync.Mutex
	hits   map[string][]time.Time
	max    int
	window time.Duration
}

func newLimiter(max int, window time.Duration) *limiter {
	return &limiter{hits: map[string][]time.Time{}, max: max, window: window}
}

func (l *limiter) allow(ip string) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	now := time.Now()
	cut := now.Add(-l.window)
	kept := l.hits[ip][:0]
	for _, t := range l.hits[ip] {
		if t.After(cut) {
			kept = append(kept, t)
		}
	}
	if len(kept) >= l.max {
		l.hits[ip] = kept
		return false
	}
	l.hits[ip] = append(kept, now)
	return true
}

// limit aplica el límite a un handler usando la IP de la conexión.
func (s *Server) limit(l *limiter, next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		ip := r.RemoteAddr
		if host, _, err := net.SplitHostPort(ip); err == nil {
			ip = host
		}
		if forwarded := r.Header.Get("CF-Connecting-IP"); forwarded != "" {
			ip = forwarded
		}
		if !l.allow(ip) {
			writeErr(w, http.StatusTooManyRequests, "demasiados_intentos")
			return
		}
		next(w, r)
	}
}
