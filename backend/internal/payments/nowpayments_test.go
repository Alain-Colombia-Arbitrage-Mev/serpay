package payments

import (
	"context"
	"crypto/hmac"
	"crypto/sha512"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestCreateInvoice(t *testing.T) {
	var got map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/invoice" {
			t.Errorf("ruta %s", r.URL.Path)
		}
		if r.Header.Get("x-api-key") != "clave" {
			t.Errorf("falta la clave de API")
		}
		json.NewDecoder(r.Body).Decode(&got)
		json.NewEncoder(w).Encode(map[string]any{"id": "inv-1", "invoice_url": "https://nowpayments.io/payment/?iid=1"})
	}))
	defer srv.Close()

	np := New("clave", "secreto", false)
	np.BaseURL = srv.URL
	inv, err := np.CreateInvoice(context.Background(), 15000, "proj-1", "Listing fee · Demo", "https://x/api/payments/ipn", "https://x/ok", "https://x/cancel")
	if err != nil {
		t.Fatal(err)
	}
	if inv.InvoiceURL == "" || inv.ID != "inv-1" {
		t.Fatalf("factura inesperada: %+v", inv)
	}
	if got["price_amount"].(float64) != 15000 || got["price_currency"] != "usd" || got["order_id"] != "proj-1" {
		t.Fatalf("cuerpo inesperado: %+v", got)
	}
	if got["ipn_callback_url"] != "https://x/api/payments/ipn" {
		t.Fatalf("ipn: %+v", got["ipn_callback_url"])
	}
}

func signBody(secret string, body any) string {
	canonical, _ := json.Marshal(sortKeys(body))
	mac := hmac.New(sha512.New, []byte(secret))
	mac.Write(canonical)
	return hex.EncodeToString(mac.Sum(nil))
}

func TestVerifyIPN(t *testing.T) {
	np := New("clave", "secreto-ipn", false)
	payload := map[string]any{
		"order_id": "abc", "payment_status": "finished", "price_amount": 15000.0,
		"price_currency": "usd", "invoice_id": 987, "nested": map[string]any{"b": 2, "a": 1},
	}
	raw, _ := json.Marshal(payload)
	got, err := np.VerifyIPN(raw, signBody("secreto-ipn", payload))
	if err != nil {
		t.Fatal(err)
	}
	if got.OrderID != "abc" || got.PaymentStatus != "finished" || got.PriceAmount != 15000 {
		t.Fatalf("payload: %+v", got)
	}
	if _, err := np.VerifyIPN(raw, "deadbeef"); err == nil {
		t.Fatal("debería rechazar una firma inválida")
	}
	if _, err := np.VerifyIPN([]byte("{no-json"), "x"); err == nil {
		t.Fatal("debería rechazar un cuerpo inválido")
	}
}

func TestVerifyIPNRequiresSecret(t *testing.T) {
	np := New("clave", "", false)
	if _, err := np.VerifyIPN([]byte(`{}`), "x"); err == nil {
		t.Fatal("sin secreto no debe verificar")
	}
}
