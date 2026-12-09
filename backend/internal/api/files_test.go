package api

import (
	"bytes"
	"encoding/json"
	"io"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"net/textproto"
	"strings"
	"testing"
)

// sube un archivo y devuelve el id del proyecto y del archivo.
func uploadFixture(t *testing.T, srv *httptest.Server, content []byte) (string, string) {
	t.Helper()
	createBody := `{"title":"Proyecto de prueba","summary":"prueba","soft_cap":100000,"hard_cap":200000,"target":1200,"term_months":36,"ticket":10000,"status":"published"}`
	req, _ := http.NewRequest("POST", srv.URL+"/api/projects", strings.NewReader(createBody))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-Admin-Token", "test-admin")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	var project struct {
		ID string `json:"id"`
	}
	json.NewDecoder(res.Body).Decode(&project)
	if project.ID == "" {
		t.Fatal("no se creó el proyecto")
	}

	var buf bytes.Buffer
	mw := multipart.NewWriter(&buf)
	_ = mw.WriteField("kind", "brochure")
	h := textproto.MIMEHeader{}
	h.Set("Content-Disposition", `form-data; name="file"; filename="brochure.pdf"`)
	h.Set("Content-Type", "application/pdf")
	fw, _ := mw.CreatePart(h)
	fw.Write(content)
	mw.Close()

	req2, _ := http.NewRequest("POST", srv.URL+"/api/projects/"+project.ID+"/files", &buf)
	req2.Header.Set("Content-Type", mw.FormDataContentType())
	req2.Header.Set("X-Admin-Token", "test-admin")
	res2, err := http.DefaultClient.Do(req2)
	if err != nil {
		t.Fatal(err)
	}
	defer res2.Body.Close()
	if res2.StatusCode != http.StatusCreated {
		t.Fatalf("subida: %s", res2.Status)
	}
	var file struct {
		ID string `json:"id"`
	}
	json.NewDecoder(res2.Body).Decode(&file)
	return project.ID, file.ID
}

func TestDownloadDecryptsAndServesRanges(t *testing.T) {
	srv, _ := newTestServer(t, nil)
	defer srv.Close()

	plain := []byte("%PDF-1.4\ncontenido de prueba para inkuby\n%%EOF\n")
	_, fileID := uploadFixture(t, srv, plain)

	res, err := http.Get(srv.URL + "/api/files/" + fileID)
	if err != nil {
		t.Fatal(err)
	}
	got, _ := io.ReadAll(res.Body)
	res.Body.Close()
	if !bytes.Equal(got, plain) {
		t.Fatalf("descarga distinta: %q", got)
	}

	req, _ := http.NewRequest("GET", srv.URL+"/api/files/"+fileID, nil)
	req.Header.Set("Range", "bytes=7-15")
	res2, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res2.Body.Close()
	if res2.StatusCode != http.StatusPartialContent {
		t.Fatalf("range: %s", res2.Status)
	}
	part, _ := io.ReadAll(res2.Body)
	if !bytes.Equal(part, plain[7:16]) {
		t.Fatalf("rango distinto: %q vs %q", part, plain[7:16])
	}
	if cr := res2.Header.Get("Content-Range"); cr != "bytes 7-15/47" {
		t.Fatalf("content-range: %q", cr)
	}
}
