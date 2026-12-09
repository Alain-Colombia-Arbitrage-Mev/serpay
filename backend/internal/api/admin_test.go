package api

import (
	"bytes"
	"encoding/json"
	"net/http"
	"strings"
	"testing"
)

func TestAdminReviewFlow(t *testing.T) {
	srv, _ := newTestServer(t, nil)
	defer srv.Close()

	// sin token no se puede ver la cola de revisión
	res, err := http.Get(srv.URL + "/api/admin/projects")
	if err != nil {
		t.Fatal(err)
	}
	res.Body.Close()
	if res.StatusCode != http.StatusUnauthorized {
		t.Fatalf("sin token: %d", res.StatusCode)
	}

	// proyecto nuevo (borrador)
	create := `{"title":"Planta de revisión","summary":"prueba","soft_cap":100000,"hard_cap":200000,"target":1200,"term_months":36,"ticket":10000}`
	req, _ := http.NewRequest("POST", srv.URL+"/api/projects", strings.NewReader(create))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-Admin-Token", "test-admin")
	res, err = http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	var p struct {
		ID string `json:"id"`
	}
	json.NewDecoder(res.Body).Decode(&p)
	res.Body.Close()

	// la cola lo incluye
	req, _ = http.NewRequest("GET", srv.URL+"/api/admin/projects?status=draft", nil)
	req.Header.Set("X-Admin-Token", "test-admin")
	res, err = http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	var list struct {
		Projects []struct {
			ID string `json:"id"`
		} `json:"projects"`
	}
	json.NewDecoder(res.Body).Decode(&list)
	res.Body.Close()
	if len(list.Projects) != 1 || list.Projects[0].ID != p.ID {
		t.Fatalf("cola: %+v", list.Projects)
	}

	// publicar un borrador no está permitido
	publish := func() int {
		req, _ := http.NewRequest("POST", srv.URL+"/api/admin/projects/"+p.ID+"/publish", nil)
		req.Header.Set("X-Admin-Token", "test-admin")
		res, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		res.Body.Close()
		return res.StatusCode
	}
	if code := publish(); code != http.StatusConflict {
		t.Fatalf("publicar borrador: %d", code)
	}

	// pasarlo a pagado y publicar
	patch := `{"title":"Planta de revisión","summary":"prueba","soft_cap":100000,"hard_cap":200000,"target":1200,"term_months":36,"ticket":10000,"status":"paid"}`
	req, _ = http.NewRequest("PATCH", srv.URL+"/api/projects/"+p.ID, bytes.NewReader([]byte(patch)))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-Admin-Token", "test-admin")
	res, err = http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	res.Body.Close()

	if code := publish(); code != http.StatusOK {
		t.Fatalf("publicar pagado: %d", code)
	}

	var after struct {
		Status string `json:"status"`
	}
	getJSON(t, srv.URL+"/api/projects/"+p.ID, &after)
	if after.Status != "published" {
		t.Fatalf("estado final: %s", after.Status)
	}
}

func TestMagicLinkRateLimit(t *testing.T) {
	srv, _ := newTestServer(t, nil)
	defer srv.Close()

	body := `{"email":"alguien@ejemplo.com"}`
	var last int
	for i := 0; i < 7; i++ {
		res, err := http.Post(srv.URL+"/api/auth/email", "application/json", strings.NewReader(body))
		if err != nil {
			t.Fatal(err)
		}
		res.Body.Close()
		last = res.StatusCode
	}
	if last != http.StatusTooManyRequests {
		t.Fatalf("se esperaba 429 al superar el límite, llegó %d", last)
	}
}
