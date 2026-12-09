// Package auth gestiona el acceso de clientes: enlace mágico por email y
// sesiones firmadas. La verificación de wallet se añade en la siguiente pasada.
package auth

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"net/http"
	"strconv"
	"strings"
	"sync"
	"time"
)

const cookieName = "inkuby_session"

type magic struct {
	email   string
	expires time.Time
}

type Manager struct {
	secret     []byte
	ttl        time.Duration
	secure     bool
	mu         sync.Mutex
	links      map[string]magic
	challenges map[string]challenge
}

func New(secret []byte, secure bool) *Manager {
	return &Manager{secret: secret, ttl: 30 * time.Minute, secure: secure, links: map[string]magic{}, challenges: map[string]challenge{}}
}

// NewLink genera un token de un solo uso para el email indicado.
func (m *Manager) NewLink(email string) (string, error) {
	token := make([]byte, 24)
	if _, err := rand.Read(token); err != nil {
		return "", err
	}
	key := hex.EncodeToString(token)
	m.mu.Lock()
	m.links[key] = magic{email: strings.ToLower(strings.TrimSpace(email)), expires: time.Now().Add(m.ttl)}
	m.mu.Unlock()
	return key, nil
}

func (m *Manager) Consume(token string) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	v, ok := m.links[token]
	if !ok {
		return "", errors.New("enlace_invalido")
	}
	delete(m.links, token)
	if time.Now().After(v.expires) {
		return "", errors.New("enlace_caducado")
	}
	return v.email, nil
}

func (m *Manager) sign(value string) string {
	mac := hmac.New(sha256.New, m.secret)
	mac.Write([]byte(value))
	return base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

// Session crea una cookie firmada con el email y 30 días de validez.
func (m *Manager) Session(email string) *http.Cookie {
	payload := email + "|" + strconv.FormatInt(time.Now().Add(30*24*time.Hour).Unix(), 10)
	value := base64.RawURLEncoding.EncodeToString([]byte(payload)) + "." + m.sign(payload)
	return &http.Cookie{
		Name: cookieName, Value: value, Path: "/", HttpOnly: true,
		SameSite: http.SameSiteLaxMode, Secure: true, MaxAge: 30 * 24 * 3600,
	}
}

// User devuelve el email de la sesión si la firma es válida y no ha caducado.
func (m *Manager) User(r *http.Request) (string, bool) {
	c, err := r.Cookie(cookieName)
	if err != nil {
		return "", false
	}
	parts := strings.SplitN(c.Value, ".", 2)
	if len(parts) != 2 {
		return "", false
	}
	raw, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return "", false
	}
	payload := string(raw)
	if !hmac.Equal([]byte(m.sign(payload)), []byte(parts[1])) {
		return "", false
	}
	fields := strings.SplitN(payload, "|", 2)
	if len(fields) != 2 {
		return "", false
	}
	exp, err := strconv.ParseInt(fields[1], 10, 64)
	if err != nil || time.Now().Unix() > exp {
		return "", false
	}
	return fields[0], fields[0] != ""
}

func Clear() *http.Cookie {
	return &http.Cookie{Name: cookieName, Value: "", Path: "/", MaxAge: -1, HttpOnly: true, SameSite: http.SameSiteLaxMode}
}
