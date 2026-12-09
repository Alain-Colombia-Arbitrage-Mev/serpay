// Package api expone el HTTP del portal: proyectos, archivos cifrados y cobro.
package api

import (
	"crypto/rand"
	"crypto/subtle"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/inkuby/portal/internal/auth"
	"github.com/inkuby/portal/internal/config"
	"github.com/inkuby/portal/internal/crypto"
	"github.com/inkuby/portal/internal/media"
	"github.com/inkuby/portal/internal/payments"
	"github.com/inkuby/portal/internal/store"
)

type Server struct {
	cfg      *config.Config
	store    store.Store
	objects  media.Store
	crypto   *crypto.Master
	pay      *payments.NOWPayments
	sessions *auth.Manager
	log      *slog.Logger
}

func New(cfg *config.Config, st store.Store, objects media.Store, m *crypto.Master, pay *payments.NOWPayments, log *slog.Logger) *Server {
	return &Server{cfg: cfg, store: st, objects: objects, crypto: m, pay: pay, sessions: auth.New(cfg.SessionSecret, strings.HasPrefix(cfg.PublicURL, "https")), log: log}
}

// Categories del catálogo, en orden de presentación.
var Categories = []map[string]string{
	{"id": "recomendado", "name": "Recomendado", "hint": "Revisión completa y equipo con historial"},
	{"id": "alto-rendimiento", "name": "Alto rendimiento", "hint": "Retorno objetivo por encima de la media"},
	{"id": "energia", "name": "Energía", "hint": "Solar, eólica y almacenamiento"},
	{"id": "logistica", "name": "Logística", "hint": "Bodegas, flotas y última milla"},
	{"id": "agro", "name": "Agro", "hint": "Café, cacao y exportación"},
	{"id": "inmobiliario", "name": "Inmobiliario", "hint": "Vivienda y renta dolarizada"},
	{"id": "tecnologia", "name": "Tecnología", "hint": "Software, IA y marketplaces"},
	{"id": "impacto", "name": "Impacto", "hint": "Educación, clima y comunidad"},
}

func (s *Server) Routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", s.health)
	mux.HandleFunc("GET /api/categories", s.categories)
	mux.HandleFunc("GET /api/portal/config", s.portalConfig)
	mux.HandleFunc("GET /api/projects", s.listProjects)
	mux.HandleFunc("GET /api/projects/{id}", s.getProject)
	mux.HandleFunc("POST /api/projects", s.createProject)
	mux.HandleFunc("PATCH /api/projects/{id}", s.updateProject)
	mux.HandleFunc("POST /api/projects/{id}/files", s.uploadFile)
	mux.HandleFunc("GET /api/files/{id}", s.downloadFile)
	mux.HandleFunc("DELETE /api/projects/{id}", s.deleteProject)
	mux.HandleFunc("POST /api/projects/{id}/checkout", s.checkout)
	mux.HandleFunc("POST /api/payments/ipn", s.ipn)
	mux.HandleFunc("POST /api/auth/email", s.limit(newLimiter(5, time.Minute), s.requestLink))
	mux.HandleFunc("GET /api/auth/verify", s.verifyLink)
	mux.HandleFunc("POST /api/auth/logout", s.logout)
	mux.HandleFunc("GET /api/auth/me", s.me)
	mux.HandleFunc("GET /api/auth/wallet/challenge", s.walletChallenge)
	mux.HandleFunc("POST /api/auth/wallet/verify", s.walletVerify)
	mux.HandleFunc("GET /api/my/projects", s.myProjects)
	mux.HandleFunc("GET /api/admin/projects", s.adminProjects)
	mux.HandleFunc("POST /api/admin/projects/{id}/publish", s.adminPublish)
	mux.HandleFunc("POST /api/admin/projects/{id}/unpublish", s.adminUnpublish)
	return s.logging(s.cors(s.originCheck(mux)))
}

func (s *Server) cors(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if origin != "" && origin == s.cfg.AllowedOrigin {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Credentials", "true")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS")
			w.Header().Set("Vary", "Origin")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

// originCheck bloquea escrituras con cookie desde otros orígenes (CSRF).
func (s *Server) originCheck(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet, http.MethodHead, http.MethodOptions:
			next.ServeHTTP(w, r)
			return
		}
		origin := r.Header.Get("Origin")
		if origin != "" && origin != s.cfg.AllowedOrigin {
			writeErr(w, http.StatusForbidden, "origen_no_permitido")
			return
		}
		// Los webhooks vienen de fuera; se autentican con su firma.
		if r.URL.Path == "/api/payments/ipn" {
			next.ServeHTTP(w, r)
			return
		}
		if origin == "" && s.usesCookie(r) {
			writeErr(w, http.StatusForbidden, "origen_no_permitido")
			return
		}
		next.ServeHTTP(w, r)
	})
}

// usesCookie indica si la petición trae la cookie de sesión del panel.
func (s *Server) usesCookie(r *http.Request) bool {
	_, err := r.Cookie("inkuby_session")
	return err == nil
}

func (s *Server) logging(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next.ServeHTTP(w, r)
		s.log.Info("http", "method", r.Method, "path", r.URL.Path, "ms", time.Since(start).Milliseconds())
	})
}

// auth protege las rutas de escritura con un token de administración.
func (s *Server) auth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		token := r.Header.Get("X-Admin-Token")
		if s.cfg.AdminToken == "" || subtle.ConstantTimeCompare([]byte(token), []byte(s.cfg.AdminToken)) != 1 {
			writeErr(w, http.StatusUnauthorized, "no_autorizado")
			return
		}
		next(w, r)
	}
}

func (s *Server) health(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{"ok": true, "objects": s.objects != nil, "storage": fmt.Sprintf("%T", s.store)})
}

func (s *Server) categories(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{"categories": Categories})
}

// adminProjects lista proyectos para revisión (cualquier estado).
func (s *Server) adminProjects(w http.ResponseWriter, r *http.Request) {
	if !s.isAdmin(r) {
		writeErr(w, http.StatusUnauthorized, "no_autorizado")
		return
	}
	f := store.Filter{Category: r.URL.Query().Get("category"), Limit: 100}
	if st := r.URL.Query().Get("status"); st != "" {
		f.Status = store.Status(st)
	}
	items, err := s.store.ListProjects(r.Context(), f)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_listar")
		return
	}
	if items == nil {
		items = []*store.Project{}
	}
	writeJSON(w, http.StatusOK, map[string]any{"projects": items})
}

// adminPublish publica un proyecto pagado para que entre al catálogo.
func (s *Server) adminPublish(w http.ResponseWriter, r *http.Request) {
	if !s.isAdmin(r) {
		writeErr(w, http.StatusUnauthorized, "no_autorizado")
		return
	}
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	if p.Status != store.StatusPaid && p.Status != store.StatusPublished {
		writeErr(w, http.StatusConflict, "el_proyecto_no_esta_pagado")
		return
	}
	p.Status = store.StatusPublished
	if err := s.store.UpdateProject(r.Context(), p); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_publicar")
		return
	}
	writeJSON(w, http.StatusOK, p)
}

// adminUnpublish devuelve el proyecto a borrador (por ejemplo si falta algo).
func (s *Server) adminUnpublish(w http.ResponseWriter, r *http.Request) {
	if !s.isAdmin(r) {
		writeErr(w, http.StatusUnauthorized, "no_autorizado")
		return
	}
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	p.Status = store.StatusDraft
	if err := s.store.UpdateProject(r.Context(), p); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_actualizar")
		return
	}
	writeJSON(w, http.StatusOK, p)
}

// portalConfig expone lo que el panel necesita conocer (tarifa y categorías).
func (s *Server) portalConfig(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{
		"listing_fee_usd": s.cfg.ListingFeeUSD,
		"categories":      Categories,
	})
}

func (s *Server) listProjects(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	f := store.Filter{Category: q.Get("category")}
	if st := q.Get("status"); st != "" {
		f.Status = store.Status(st)
	} else {
		f.Status = store.StatusPublished
	}
	if limit := q.Get("limit"); limit != "" {
		fmt.Sscan(limit, &f.Limit)
	}
	items, err := s.store.ListProjects(r.Context(), f)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_listar")
		return
	}
	if items == nil {
		items = []*store.Project{}
	}
	writeJSON(w, http.StatusOK, map[string]any{"projects": items})
}

func (s *Server) getProject(w http.ResponseWriter, r *http.Request) {
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	writeJSON(w, http.StatusOK, p)
}

type projectInput struct {
	Title      string `json:"title"`
	Summary    string `json:"summary"`
	Sector     string `json:"sector"`
	Country    string `json:"country"`
	Category   string `json:"category"`
	Currency   string `json:"currency"`
	SoftCap    int64  `json:"soft_cap"`
	HardCap    int64  `json:"hard_cap"`
	Target     int64  `json:"target"`
	TermMonths int    `json:"term_months"`
	Ticket     int64  `json:"ticket"`
	Status     string `json:"status"`
	Score      int    `json:"score"`
}

var slugRe = regexp.MustCompile(`[^a-z0-9]+`)

func slugify(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	s = slugRe.ReplaceAllString(s, "-")
	return strings.Trim(s, "-")
}

func newID() string {
	b := make([]byte, 12)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

func (s *Server) createProject(w http.ResponseWriter, r *http.Request) {
	var in projectInput
	if err := json.NewDecoder(io.LimitReader(r.Body, 1<<20)).Decode(&in); err != nil {
		writeErr(w, http.StatusBadRequest, "json_invalido")
		return
	}
	owner, _ := s.sessions.User(r)
	if owner == "" {
		if !s.isAdmin(r) {
			writeErr(w, http.StatusUnauthorized, "sin_sesion")
			return
		}
		owner = r.Header.Get("X-Owner-Email")
	}
	if strings.TrimSpace(in.Title) == "" || in.SoftCap <= 0 || in.HardCap < in.SoftCap {
		writeErr(w, http.StatusUnprocessableEntity, "revisa_titulo_y_caps")
		return
	}
	key, wrapped, err := s.crypto.NewDataKey()
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_crear_llave")
		return
	}
	_ = key
	p := &store.Project{
		ID: newID(), Slug: slugify(in.Title), Title: in.Title, Summary: in.Summary,
		Sector: in.Sector, Country: in.Country, Category: in.Category, Status: store.StatusDraft,
		Currency: "USD", SoftCap: in.SoftCap, HardCap: in.HardCap, Target: in.Target,
		TermMonths: in.TermMonths, Ticket: in.Ticket, WrappedKey: wrapped,
		OwnerEmail: owner,
	}
	if p.Category == "" {
		p.Category = "recomendado"
	}
	if s.isAdmin(r) {
		if in.Status == "published" {
			p.Status = store.StatusPublished
		}
		if in.Score >= 0 && in.Score <= 100 {
			p.Score = in.Score
		}
	}
	if err := s.store.CreateProject(r.Context(), p); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_guardar")
		return
	}
	writeJSON(w, http.StatusCreated, p)
}

// deleteProject borra un borrador del cliente y sus archivos cifrados.
func (s *Server) deleteProject(w http.ResponseWriter, r *http.Request) {
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	if !s.canManage(r, p) {
		writeErr(w, http.StatusForbidden, "sin_permiso")
		return
	}
	if p.Status != store.StatusDraft && p.Status != store.StatusPending {
		writeErr(w, http.StatusConflict, "no_se_puede_borrar")
		return
	}
	files, err := s.store.Files(r.Context(), p.ID)
	if err == nil {
		for _, f := range files {
			if err := s.objects.Delete(r.Context(), f.R2Key); err != nil {
				s.log.Error("delete_object", "err", err)
			}
		}
	}
	if err := s.store.DeleteProject(r.Context(), p.ID); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_borrar")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (s *Server) updateProject(w http.ResponseWriter, r *http.Request) {
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	if !s.canManage(r, p) {
		writeErr(w, http.StatusForbidden, "sin_permiso")
		return
	}
	var in projectInput
	if err := json.NewDecoder(io.LimitReader(r.Body, 1<<20)).Decode(&in); err != nil {
		writeErr(w, http.StatusBadRequest, "json_invalido")
		return
	}
	p.Title, p.Summary, p.Sector, p.Country = in.Title, in.Summary, in.Sector, in.Country
	if in.Category != "" {
		p.Category = in.Category
	}
	p.SoftCap, p.HardCap, p.Target, p.TermMonths, p.Ticket = in.SoftCap, in.HardCap, in.Target, in.TermMonths, in.Ticket
	if in.Score >= 0 && in.Score <= 100 && s.isAdmin(r) {
		p.Score = in.Score
	}
	if in.Status != "" && s.isAdmin(r) {
		switch store.Status(in.Status) {
		case store.StatusDraft, store.StatusPending, store.StatusPaid, store.StatusPublished:
			p.Status = store.Status(in.Status)
		}
	}
	if err := s.store.UpdateProject(r.Context(), p); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_actualizar")
		return
	}
	writeJSON(w, http.StatusOK, p)
}

var allowedTypes = map[string]bool{
	"application/pdf": true,
	"video/mp4":       true,
	"video/webm":      true,
	"video/quicktime": true,
	"image/jpeg":      true,
	"image/png":       true,
	"image/webp":      true,
}

func (s *Server) uploadFile(w http.ResponseWriter, r *http.Request) {
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	if s.objects == nil {
		writeErr(w, http.StatusServiceUnavailable, "almacenamiento_no_configurado")
		return
	}
	if !s.canManage(r, p) {
		writeErr(w, http.StatusForbidden, "sin_permiso")
		return
	}
	if err := r.ParseMultipartForm(32 << 20); err != nil {
		writeErr(w, http.StatusBadRequest, "formulario_invalido")
		return
	}
	kind := store.FileKind(r.FormValue("kind"))
	if kind != store.KindBrochure && kind != store.KindVideo && kind != store.KindImage {
		writeErr(w, http.StatusBadRequest, "tipo_invalido")
		return
	}
	file, header, err := r.FormFile("file")
	if err != nil {
		writeErr(w, http.StatusBadRequest, "falta_archivo")
		return
	}
	defer file.Close()
	ctype := header.Header.Get("Content-Type")
	if !allowedTypes[ctype] {
		writeErr(w, http.StatusUnsupportedMediaType, "formato_no_permitido")
		return
	}
	const maxSize = 512 << 20
	if header.Size > maxSize {
		writeErr(w, http.StatusRequestEntityTooLarge, "archivo_demasiado_grande")
		return
	}
	key, err := s.crypto.Unwrap(p.WrappedKey)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "llave_invalida")
		return
	}
	id := newID()
	tmp, err := os.CreateTemp("", "inkuby-*")
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "sin_espacio_temporal")
		return
	}
	defer os.Remove(tmp.Name())
	defer tmp.Close()
	aad := p.ID + ":" + id
	size, err := crypto.SealStream(tmp, key, aad, file)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_cifrar")
		return
	}
	if _, err := tmp.Seek(0, io.SeekStart); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_leer")
		return
	}
	r2key := fmt.Sprintf("%s/%s/%s.bin", p.ID, kind, id)
	if err := s.objects.Put(r.Context(), r2key, tmp, size, ctype); err != nil {
		s.log.Error("r2_put", "err", err)
		writeErr(w, http.StatusBadGateway, "no_se_pudo_guardar_archivo")
		return
	}
	f := &store.File{ID: id, ProjectID: p.ID, Kind: kind, Name: header.Filename, ContentType: ctype, Size: header.Size, R2Key: r2key}
	// La portada se actualiza antes de registrar el archivo para no pisar la lista.
	if kind == store.KindImage {
		p.CoverFileID = f.ID
		if err := s.store.UpdateProject(r.Context(), p); err != nil {
			s.log.Error("update_cover", "err", err)
		}
	}
	if err := s.store.AddFile(r.Context(), f); err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_registrar")
		return
	}
	writeJSON(w, http.StatusCreated, f)
}

func (s *Server) downloadFile(w http.ResponseWriter, r *http.Request) {
	f, err := s.store.File(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	p, err := s.store.Project(r.Context(), f.ProjectID)
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	if p.Status != store.StatusPublished && !s.canManage(r, p) {
		writeErr(w, http.StatusForbidden, "no_publicado")
		return
	}
	key, err := s.crypto.Unwrap(p.WrappedKey)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "llave_invalida")
		return
	}
	body, err := s.objects.Get(r.Context(), f.R2Key)
	if err != nil {
		writeErr(w, http.StatusBadGateway, "no_se_pudo_leer_archivo")
		return
	}
	defer body.Close()
	w.Header().Set("Content-Type", f.ContentType)
	w.Header().Set("Content-Disposition", fmt.Sprintf("inline; filename=%q", f.Name))
	w.Header().Set("Accept-Ranges", "bytes")

	// Soporte de Range para que los vídeos se puedan reproducir y adelantar.
	var dst io.Writer = w
	start, end := int64(0), f.Size-1
	if rangeHeader := r.Header.Get("Range"); rangeHeader != "" && f.Size > 0 {
		var ok bool
		start, end, ok = parseRange(rangeHeader, f.Size)
		if !ok {
			w.Header().Set("Content-Range", fmt.Sprintf("bytes */%d", f.Size))
			w.WriteHeader(http.StatusRequestedRangeNotSatisfiable)
			return
		}
		w.Header().Set("Content-Range", fmt.Sprintf("bytes %d-%d/%d", start, end, f.Size))
		w.Header().Set("Content-Length", fmt.Sprint(end-start+1))
		w.WriteHeader(http.StatusPartialContent)
		dst = &windowWriter{w: w, skip: start, from: start, to: end}
	}
	if err := crypto.OpenStream(dst, key, p.ID+":"+f.ID, body); err != nil {
		if !errors.Is(err, errWindowDone) {
			s.log.Error("decrypt", "err", err)
		}
	}
}

func (s *Server) checkout(w http.ResponseWriter, r *http.Request) {
	p, err := s.store.Project(r.Context(), r.PathValue("id"))
	if err != nil {
		writeErr(w, http.StatusNotFound, "no_encontrado")
		return
	}
	if s.pay == nil || s.cfg.NOWPaymentsKey == "" {
		writeErr(w, http.StatusServiceUnavailable, "pagos_no_configurados")
		return
	}
	files, err := s.store.Files(r.Context(), p.ID)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_leer_archivos")
		return
	}
	tieneBrochure := false
	for _, f := range files {
		if f.Kind == store.KindBrochure {
			tieneBrochure = true
			break
		}
	}
	if !tieneBrochure {
		writeErr(w, http.StatusConflict, "se_requiere_brochure")
		return
	}

	base := s.cfg.PublicURL
	inv, err := s.pay.CreateInvoice(r.Context(), s.cfg.ListingFeeUSD, p.ID,
		"Listing fee inkuby · "+p.Title, base+"/api/payments/ipn",
		base+"/panel/proyecto/"+p.ID+"?pago=ok", base+"/panel/proyecto/"+p.ID+"?pago=cancelado")
	if err != nil {
		s.log.Error("invoice", "err", err)
		writeErr(w, http.StatusBadGateway, "no_se_pudo_crear_factura")
		return
	}
	p.Status = store.StatusPending
	if err := s.store.UpdateProject(r.Context(), p); err != nil {
		s.log.Error("update_pending", "err", err)
	}
	writeJSON(w, http.StatusOK, map[string]any{"invoice_url": inv.InvoiceURL, "invoice_id": inv.ID})
}

func (s *Server) ipn(w http.ResponseWriter, r *http.Request) {
	raw, err := io.ReadAll(io.LimitReader(r.Body, 1<<20))
	if err != nil {
		writeErr(w, http.StatusBadRequest, "cuerpo_invalido")
		return
	}
	payload, err := s.pay.VerifyIPN(raw, r.Header.Get("x-nowpayments-sig"))
	if err != nil {
		writeErr(w, http.StatusUnauthorized, "firma_invalida")
		return
	}
	p, err := s.store.Project(r.Context(), payload.OrderID)
	if err != nil {
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "ignored": "orden_desconocida"})
		return
	}
	paid := payload.PaymentStatus == "finished" || payload.PaymentStatus == "confirmed"
	if paid && strings.EqualFold(payload.PriceCurrency, "usd") && payload.PriceAmount >= s.cfg.ListingFeeUSD {
		p.Status = store.StatusPaid
	}
	if err := s.store.UpdateProject(r.Context(), p); err != nil {
		s.log.Error("update_ipn", "err", err)
	}
	writeJSON(w, http.StatusOK, map[string]any{"ok": true})
}

var errWindowDone = errors.New("ventana_completa")

// windowWriter descarta los primeros `skip` bytes y deja de escribir al llegar a `to`.
type windowWriter struct {
	w       io.Writer
	skip    int64
	from    int64
	to      int64
	written int64 // bytes descifrados vistos
}

func (w *windowWriter) Write(p []byte) (int, error) {
	total := len(p)
	if w.written+int64(total) <= w.skip {
		w.written += int64(total)
		return total, nil
	}
	if w.written < w.skip {
		cut := int(w.skip - w.written)
		p = p[cut:]
		w.written += int64(cut)
	}
	remaining := w.to - w.from + 1 - (w.written - w.skip)
	if int64(len(p)) > remaining {
		p = p[:remaining]
	}
	if len(p) > 0 {
		if _, err := w.w.Write(p); err != nil {
			return 0, err
		}
		w.written += int64(len(p))
	}
	if w.written-w.skip >= w.to-w.from+1 {
		return total, errWindowDone
	}
	return total, nil
}

// parseRange interpreta "bytes=inicio-fin" dentro de un archivo de tamaño size.
func parseRange(header string, size int64) (int64, int64, bool) {
	spec := strings.TrimPrefix(header, "bytes=")
	parts := strings.SplitN(spec, "-", 2)
	if len(parts) != 2 {
		return 0, 0, false
	}
	var start, end int64 = 0, size - 1
	if parts[0] != "" {
		if _, err := fmt.Sscan(parts[0], &start); err != nil {
			return 0, 0, false
		}
	}
	if parts[1] != "" {
		if _, err := fmt.Sscan(parts[1], &end); err != nil {
			return 0, 0, false
		}
	}
	if start < 0 || start >= size || end < start {
		return 0, 0, false
	}
	if end >= size {
		end = size - 1
	}
	return start, end, true
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, status int, code string) {
	writeJSON(w, status, map[string]any{"ok": false, "error": code})
}

var _ = errors.New
