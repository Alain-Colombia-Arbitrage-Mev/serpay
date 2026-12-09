package api

import (
	"encoding/json"
	"net/http"
	"net/url"
	"strings"
	"testing"
)

// login devuelve la cookie de sesión usando el enlace mágico.
func login(t *testing.T, srv string) *http.Cookie {
	t.Helper()
	res, err := http.Post(srv+"/api/auth/email", "application/json", strings.NewReader(`{"email":"cliente@ejemplo.com"}`))
	if err != nil {
		t.Fatal(err)
	}
	var out struct {
		DevLink string `json:"dev_link"`
	}
	json.NewDecoder(res.Body).Decode(&out)
	res.Body.Close()
	link, _ := url.Parse(out.DevLink)
	base, _ := url.Parse(srv)
	link.Scheme, link.Host = base.Scheme, base.Host
	req, _ := http.NewRequest("GET", link.String(), nil)
	client := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	res, err = client.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	res.Body.Close()
	for _, c := range res.Cookies() {
		if c.Name == "inkuby_session" {
			return c
		}
	}
	t.Fatal("sin cookie de sesión")
	return nil
}

func TestCSRFOriginCheck(t *testing.T) {
	srv, _ := newTestServer(t, nil)
	defer srv.Close()
	cookie := login(t, srv.URL)

	body := `{"title":"Proyecto","summary":"x","soft_cap":100000,"hard_cap":200000,"target":1100,"term_months":36,"ticket":10000}`
	send := func(origin string) int {
		req, _ := http.NewRequest("POST", srv.URL+"/api/projects", strings.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		req.AddCookie(cookie)
		if origin != "" {
			req.Header.Set("Origin", origin)
		}
		res, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		res.Body.Close()
		return res.StatusCode
	}

	if code := send(""); code != http.StatusForbidden {
		t.Fatalf("con cookie y sin Origin: %d, esperaba 403", code)
	}
	if code := send("https://sitio-falso.example"); code != http.StatusForbidden {
		t.Fatalf("origen ajeno: %d, esperaba 403", code)
	}
	if code := send("http://localhost:3000"); code != http.StatusCreated {
		t.Fatalf("origen correcto: %d, esperaba 201", code)
	}
}
