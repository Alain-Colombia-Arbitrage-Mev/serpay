// Package payments integra el cobro del listing fee con NOWPayments.
package payments

import (
	"bytes"
	"context"
	"crypto/hmac"
	"crypto/sha512"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"sort"
	"strings"
	"time"
)

type NOWPayments struct {
	APIKey  string
	IPN     string
	Sandbox bool
	BaseURL string // permite apuntar a un servidor de pruebas
	HTTP    *http.Client
}

func New(apiKey, ipn string, sandbox bool) *NOWPayments {
	return &NOWPayments{APIKey: apiKey, IPN: ipn, Sandbox: sandbox, HTTP: &http.Client{Timeout: 20 * time.Second}}
}

func (n *NOWPayments) base() string {
	if n.BaseURL != "" {
		return n.BaseURL
	}
	if n.Sandbox {
		return "https://api-sandbox.nowpayments.io/v1"
	}
	return "https://api.nowpayments.io/v1"
}

type Invoice struct {
	ID         string `json:"id"`
	InvoiceURL string `json:"invoice_url"`
}

func (n *NOWPayments) CreateInvoice(ctx context.Context, amount float64, orderID, description, ipnURL, successURL, cancelURL string) (*Invoice, error) {
	body, _ := json.Marshal(map[string]any{
		"price_amount":      amount,
		"price_currency":    "usd",
		"order_id":          orderID,
		"order_description": description,
		"ipn_callback_url":  ipnURL,
		"success_url":       successURL,
		"cancel_url":        cancelURL,
	})
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, n.base()+"/invoice", bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("x-api-key", n.APIKey)
	req.Header.Set("Content-Type", "application/json")
	res, err := n.HTTP.Do(req)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()
	var inv Invoice
	if err := json.NewDecoder(res.Body).Decode(&inv); err != nil || inv.InvoiceURL == "" {
		return nil, fmt.Errorf("NOWPayments no devolvió factura (%s)", res.Status)
	}
	return &inv, nil
}

// IPNPayload son los campos que usamos del webhook.
type IPNPayload struct {
	OrderID       string  `json:"order_id"`
	InvoiceID     any     `json:"invoice_id"`
	PaymentID     any     `json:"payment_id"`
	PaymentStatus string  `json:"payment_status"`
	PriceAmount   float64 `json:"price_amount"`
	PriceCurrency string  `json:"price_currency"`
	ActuallyPaid  float64 `json:"actually_paid"`
	PayCurrency   string  `json:"pay_currency"`
}

// VerifyIPN comprueba la firma x-nowpayments-sig: HMAC-SHA512 del JSON con las
// claves ordenadas alfabéticamente, incluidas las anidadas.
func (n *NOWPayments) VerifyIPN(rawBody []byte, signature string) (*IPNPayload, error) {
	if n.IPN == "" {
		return nil, errors.New("IPN no configurado")
	}
	var generic any
	if err := json.Unmarshal(rawBody, &generic); err != nil {
		return nil, errors.New("cuerpo inválido")
	}
	canonical, err := json.Marshal(sortKeys(generic))
	if err != nil {
		return nil, err
	}
	mac := hmac.New(sha512.New, []byte(n.IPN))
	mac.Write(canonical)
	expected := hex.EncodeToString(mac.Sum(nil))
	if !hmac.Equal([]byte(strings.ToLower(expected)), []byte(strings.ToLower(signature))) {
		return nil, errors.New("firma inválida")
	}
	var p IPNPayload
	if err := json.Unmarshal(rawBody, &p); err != nil {
		return nil, err
	}
	return &p, nil
}

// Sign calcula la firma HMAC-SHA512 que NOWPayments envía en x-nowpayments-sig.
// Sirve para pruebas y para reproducir un webhook manualmente.
func Sign(secret string, payload any) (string, error) {
	canonical, err := json.Marshal(sortKeys(payload))
	if err != nil {
		return "", err
	}
	mac := hmac.New(sha512.New, []byte(secret))
	mac.Write(canonical)
	return hex.EncodeToString(mac.Sum(nil)), nil
}

func sortKeys(v any) any {
	switch t := v.(type) {
	case map[string]any:
		keys := make([]string, 0, len(t))
		for k := range t {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		out := make(map[string]any, len(t))
		for _, k := range keys {
			out[k] = sortKeys(t[k])
		}
		return out
	case []any:
		for i := range t {
			t[i] = sortKeys(t[i])
		}
		return t
	default:
		return v
	}
}
