package api

import (
	"net/http"
	"testing"
)

func TestDeleteDraftWithFiles(t *testing.T) {
	srv, _ := newTestServer(t, nil)
	defer srv.Close()

	projectID := createProject(t, srv, "")
	fileID := uploadBrochure(t, srv, projectID, []byte("%PDF-1.4\nbrochure\n%%EOF\n"))

	req, _ := http.NewRequest("DELETE", srv.URL+"/api/projects/"+projectID, nil)
	req.Header.Set("X-Admin-Token", "test-admin")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	res.Body.Close()
	if res.StatusCode != http.StatusNoContent {
		t.Fatalf("borrar borrador: %d", res.StatusCode)
	}

	// el proyecto y su archivo ya no existen
	for _, url := range []string{"/api/projects/" + projectID, "/api/files/" + fileID} {
		res, err := http.Get(srv.URL + url)
		if err != nil {
			t.Fatal(err)
		}
		res.Body.Close()
		if res.StatusCode != http.StatusNotFound {
			t.Fatalf("%s tras borrar: %d", url, res.StatusCode)
		}
	}
}

func TestDeletePublishedRejected(t *testing.T) {
	srv, _ := newTestServer(t, nil)
	defer srv.Close()

	projectID := createProject(t, srv, `,"status":"published"`)
	req, _ := http.NewRequest("DELETE", srv.URL+"/api/projects/"+projectID, nil)
	req.Header.Set("X-Admin-Token", "test-admin")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	res.Body.Close()
	if res.StatusCode != http.StatusConflict {
		t.Fatalf("borrar publicado: %d, esperaba 409", res.StatusCode)
	}
}
