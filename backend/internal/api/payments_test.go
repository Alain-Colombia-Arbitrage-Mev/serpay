package api

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/inkuby/portal/internal/payments"
)

func TestListingFeeFlow(t *testing.T) {
	invoices := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		json.NewEncoder(w).Encode(map[string]any{
			"id":          "inv-42",
			"invoice_url": "https://nowpayments.io/payment/?iid=42",
		})
	}))
	defer invoices.Close()

	np := payments.New("clave", "secreto-ipn", false)
	np.BaseURL = invoices.URL

	srv, _ := newTestServer(t, np)
	defer srv.Close()

	// 1. proyecto en borrador con su brochure (el cobro lo exige)
	projectID := createProject(t, srv, "")
	var project struct {
		ID     string `json:"id"`
		Status string `json:"status"`
	}
	getJSON(t, srv.URL+"/api/projects/"+projectID, &project)
	if project.Status != "draft" {
		t.Fatalf("estado inicial: %s", project.Status)
	}

	// sin brochure el cobro se rechaza
	resNo, err := http.Post(srv.URL+"/api/projects/"+projectID+"/checkout", "application/json", nil)
	if err != nil {
		t.Fatal(err)
	}
	resNo.Body.Close()
	if resNo.StatusCode != http.StatusConflict {
		t.Fatalf("checkout sin brochure: %d", resNo.StatusCode)
	}
	uploadBrochure(t, srv, projectID, []byte("%PDF-1.4\nbrochure\n%%EOF\n"))

	// 2. checkout crea la factura y deja el proyecto pendiente de pago
	res2, err := http.Post(srv.URL+"/api/projects/"+projectID+"/checkout", "application/json", nil)
	if err != nil {
		t.Fatal(err)
	}
	var inv struct {
		InvoiceURL string `json:"invoice_url"`
	}
	json.NewDecoder(res2.Body).Decode(&inv)
	res2.Body.Close()
	if res2.StatusCode != http.StatusOK || inv.InvoiceURL != "https://nowpayments.io/payment/?iid=42" {
		t.Fatalf("checkout: %d %+v", res2.StatusCode, inv)
	}
	var after struct {
		Status string `json:"status"`
	}
	getJSON(t, srv.URL+"/api/projects/"+projectID, &after)
	if after.Status != "pending" {
		t.Fatalf("tras checkout: %s", after.Status)
	}

	// 3. webhook con firma inválida
	body := map[string]any{
		"order_id": projectID, "payment_status": "finished",
		"price_amount": 15000, "price_currency": "usd",
	}
	raw, _ := json.Marshal(body)
	reqBad, _ := http.NewRequest("POST", srv.URL+"/api/payments/ipn", bytes.NewReader(raw))
	reqBad.Header.Set("x-nowpayments-sig", "firma-falsa")
	resBad, err := http.DefaultClient.Do(reqBad)
	if err != nil {
		t.Fatal(err)
	}
	resBad.Body.Close()
	if resBad.StatusCode != http.StatusUnauthorized {
		t.Fatalf("firma inválida: %d", resBad.StatusCode)
	}

	// 4. webhook válido marca el proyecto como pagado
	sig, err := payments.Sign("secreto-ipn", body)
	if err != nil {
		t.Fatal(err)
	}
	reqGood, _ := http.NewRequest("POST", srv.URL+"/api/payments/ipn", bytes.NewReader(raw))
	reqGood.Header.Set("x-nowpayments-sig", sig)
	resGood, err := http.DefaultClient.Do(reqGood)
	if err != nil {
		t.Fatal(err)
	}
	resGood.Body.Close()
	if resGood.StatusCode != http.StatusOK {
		t.Fatalf("ipn válido: %d", resGood.StatusCode)
	}
	getJSON(t, srv.URL+"/api/projects/"+projectID, &after)
	if after.Status != "paid" {
		t.Fatalf("tras el pago: %s", after.Status)
	}
}

func getJSON(t *testing.T, url string, v any) {
	t.Helper()
	res, err := http.Get(url)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if err := json.NewDecoder(res.Body).Decode(v); err != nil {
		t.Fatal(err)
	}
}
