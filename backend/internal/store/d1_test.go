package store

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"
)

type fakeD1 struct {
	mu        sync.Mutex
	queries   []string
	params    [][]any
	responder func(sql string) any
}

func (f *fakeD1) server(t *testing.T) *httptest.Server {
	t.Helper()
	return httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/query" {
			t.Errorf("ruta %s", r.URL.Path)
		}
		if r.Header.Get("Authorization") != "Bearer token" {
			t.Errorf("falta el token")
		}
		var body struct {
			SQL    string `json:"sql"`
			Params []any  `json:"params"`
		}
		json.NewDecoder(r.Body).Decode(&body)
		f.mu.Lock()
		f.queries = append(f.queries, body.SQL)
		f.params = append(f.params, body.Params)
		f.mu.Unlock()
		out := map[string]any{"success": true, "result": []any{map[string]any{"results": f.responder(body.SQL)}}}
		json.NewEncoder(w).Encode(out)
	}))
}

func TestD1CreateAndRead(t *testing.T) {
	f := &fakeD1{responder: func(sql string) any {
		if strings.HasPrefix(strings.TrimSpace(sql), "SELECT * FROM projects") {
			return []any{map[string]any{
				"id": "p1", "slug": "planta", "title": "Planta", "summary": "resumen",
				"sector": "Energía", "country": "Chile", "category": "energia", "status": "published",
				"currency": "USD", "soft_cap": 100000.0, "hard_cap": 200000.0, "target": 1100.0,
				"term_months": 48.0, "ticket": 10000.0, "score": 92.0,
				"owner_email": "cliente@ejemplo.com", "wrapped_key": "AQID",
				"created_at": "2026-12-09T15:00:00Z", "updated_at": "2026-12-09T15:00:00Z",
			}}
		}
		if strings.HasPrefix(strings.TrimSpace(sql), "SELECT id, project_id") {
			return []any{map[string]any{
				"id": "f1", "project_id": "p1", "kind": "brochure", "name": "b.pdf",
				"content_type": "application/pdf", "size": 42.0, "r2_key": "p1/brochure/f1.bin",
				"created_at": "2026-12-09T15:01:00Z",
			}}
		}
		return []any{}
	}}
	srv := f.server(t)
	defer srv.Close()
	d := NewD1("acc", "db", "token")
	d.BaseURL = srv.URL

	created := time.Date(2026, 12, 9, 15, 0, 0, 0, time.UTC)
	if err := d.CreateProject(context.Background(), &Project{
		ID: "p1", Slug: "planta", Title: "Planta", Status: StatusPublished,
		SoftCap: 100000, HardCap: 200000, WrappedKey: []byte{1, 2, 3}, CreatedAt: created,
	}); err != nil {
		t.Fatal(err)
	}
	if len(f.params[0]) != 21 {
		t.Fatalf("parámetros del INSERT: %d", len(f.params[0]))
	}

	p, err := d.Project(context.Background(), "p1")
	if err != nil {
		t.Fatal(err)
	}
	if p.Title != "Planta" || p.Score != 92 || p.TermMonths != 48 || p.Status != StatusPublished {
		t.Fatalf("mapeo: %+v", p)
	}
	if string(p.WrappedKey) != string([]byte{1, 2, 3}) {
		t.Fatalf("clave envuelta: %v", p.WrappedKey)
	}
	if len(p.Files) != 1 || p.Files[0].Kind != KindBrochure || p.Files[0].Size != 42 {
		t.Fatalf("archivos: %+v", p.Files)
	}
	if p.CreatedAt.Year() != 2026 {
		t.Fatalf("fecha: %v", p.CreatedAt)
	}
}

func TestD1ListFilters(t *testing.T) {
	f := &fakeD1{responder: func(string) any { return []any{} }}
	srv := f.server(t)
	defer srv.Close()
	d := NewD1("acc", "db", "token")
	d.BaseURL = srv.URL

	if _, err := d.ListProjects(context.Background(), Filter{Status: StatusPublished, Category: "energia", Limit: 10}); err != nil {
		t.Fatal(err)
	}
	sql := f.queries[0]
	for _, want := range []string{"WHERE status = ?", "category = ?", "LIMIT ?"} {
		if !strings.Contains(sql, want) {
			t.Fatalf("SQL %q no contiene %q", sql, want)
		}
	}
	if fmt.Sprint(f.params[0]) != "[published energia 10]" {
		t.Fatalf("parámetros: %v", f.params[0])
	}
}

func TestD1Errors(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		json.NewEncoder(w).Encode(map[string]any{
			"success": false, "errors": []any{map[string]any{"message": "no such table"}},
		})
	}))
	defer srv.Close()
	d := NewD1("acc", "db", "token")
	d.BaseURL = srv.URL
	if _, err := d.ListProjects(context.Background(), Filter{}); err == nil {
		t.Fatal("debería devolver error")
	}
}
