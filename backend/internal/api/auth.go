package api

import (
	"bytes"
	"context"
	"crypto/subtle"
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/inkuby/portal/internal/auth"
	"github.com/inkuby/portal/internal/store"
)

var emailRe = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`)

// requestLink envía (o registra en el log) el enlace mágico de acceso.
func (s *Server) requestLink(w http.ResponseWriter, r *http.Request) {
	var in struct {
		Email string `json:"email"`
	}
	if err := json.NewDecoder(r.Body).Decode(&in); err != nil || !emailRe.MatchString(strings.ToLower(in.Email)) {
		writeErr(w, http.StatusUnprocessableEntity, "email_invalido")
		return
	}
	token, err := s.sessions.NewLink(in.Email)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_crear_enlace")
		return
	}
	link := s.cfg.PublicURL + "/api/auth/verify?token=" + url.QueryEscape(token)
	if err := s.sendMagicLink(r.Context(), in.Email, link); err != nil {
		s.log.Error("email", "err", err)
		writeErr(w, http.StatusBadGateway, "no_se_pudo_enviar_email")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"ok": true, "dev_link": devLink(link, s.cfg.ResendKey)})
}

// devLink devuelve el enlace solo cuando no hay proveedor de email configurado.
func devLink(link, key string) string {
	if key == "" {
		return link
	}
	return ""
}

func (s *Server) verifyLink(w http.ResponseWriter, r *http.Request) {
	email, err := s.sessions.Consume(r.URL.Query().Get("token"))
	if err != nil {
		http.Redirect(w, r, s.cfg.PanelURL+"?error=enlace_invalido", http.StatusFound)
		return
	}
	http.SetCookie(w, s.sessions.Session(email))
	http.Redirect(w, r, s.cfg.PanelURL, http.StatusFound)
}

// walletChallenge entrega el mensaje que el cliente firma con su wallet.
func (s *Server) walletChallenge(w http.ResponseWriter, r *http.Request) {
	address := r.URL.Query().Get("address")
	domain := "inkuby.com"
	nonce, message, err := s.sessions.NewChallenge(address, domain)
	if err != nil {
		writeErr(w, http.StatusUnprocessableEntity, "direccion_invalida")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"nonce": nonce, "message": message})
}

// walletVerify comprueba la firma y abre sesión con la wallet.
func (s *Server) walletVerify(w http.ResponseWriter, r *http.Request) {
	var in struct {
		Address   string `json:"address"`
		Signature string `json:"signature"`
		Nonce     string `json:"nonce"`
	}
	if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
		writeErr(w, http.StatusBadRequest, "json_invalido")
		return
	}
	addr, err := s.sessions.VerifyWallet(in.Address, in.Signature, in.Nonce)
	if err != nil {
		writeErr(w, http.StatusUnauthorized, "firma_invalida")
		return
	}
	http.SetCookie(w, s.sessions.Session(auth.WalletID(addr)))
	writeJSON(w, http.StatusOK, map[string]any{"ok": true, "wallet": addr})
}

func (s *Server) logout(w http.ResponseWriter, _ *http.Request) {
	http.SetCookie(w, auth.Clear())
	writeJSON(w, http.StatusOK, map[string]any{"ok": true})
}

func (s *Server) me(w http.ResponseWriter, r *http.Request) {
	id, ok := s.sessions.User(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "sin_sesion")
		return
	}
	if wallet, isWallet := auth.IsWalletID(id); isWallet {
		writeJSON(w, http.StatusOK, map[string]any{"email": "", "wallet": auth.Checksum(wallet)})
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"email": id, "wallet": ""})
}

// myProjects lista los proyectos del cliente autenticado.
func (s *Server) myProjects(w http.ResponseWriter, r *http.Request) {
	email, ok := s.sessions.User(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "sin_sesion")
		return
	}
	items, err := s.store.ListProjects(r.Context(), store.Filter{Owner: email})
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "no_se_pudo_listar")
		return
	}
	if items == nil {
		items = []*store.Project{}
	}
	writeJSON(w, http.StatusOK, map[string]any{"projects": items})
}

// sendMagicLink usa Resend si hay clave; si no, deja el enlace en el log.
func (s *Server) sendMagicLink(ctx context.Context, email, link string) error {
	if s.cfg.ResendKey == "" {
		s.log.Warn("enlace_magico", "email", email, "link", link)
		return nil
	}
	body, _ := json.Marshal(map[string]any{
		"from":    s.cfg.EmailFrom,
		"to":      []string{email},
		"subject": "Tu acceso a inkuby",
		"html":    fmt.Sprintf(`<p>Entra a tu panel de proyectos:</p><p><a href="%s">Abrir mi panel</a></p><p>El enlace caduca en 30 minutos.</p>`, link),
	})
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://api.resend.com/emails", bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+s.cfg.ResendKey)
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode >= 300 {
		return fmt.Errorf("resend: %s", res.Status)
	}
	return nil
}

func (s *Server) isAdmin(r *http.Request) bool {
	token := r.Header.Get("X-Admin-Token")
	return s.cfg.AdminToken != "" && subtle.ConstantTimeCompare([]byte(token), []byte(s.cfg.AdminToken)) == 1
}

// canManage indica si la petición puede editar el proyecto (admin o dueño).
func (s *Server) canManage(r *http.Request, p *store.Project) bool {
	if s.isAdmin(r) {
		return true
	}
	if email, ok := s.sessions.User(r); ok && email != "" && email == p.OwnerEmail {
		return true
	}
	return false
}
