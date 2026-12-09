package api

import (
	"io"
	"log/slog"
	"net/http/httptest"
	"testing"

	"github.com/inkuby/portal/internal/config"
	ikcrypto "github.com/inkuby/portal/internal/crypto"
	"github.com/inkuby/portal/internal/media"
	"github.com/inkuby/portal/internal/payments"
	"github.com/inkuby/portal/internal/store"
)

func newTestServer(t *testing.T, np *payments.NOWPayments) (*httptest.Server, *config.Config) {
	t.Helper()
	key := make([]byte, 32)
	for i := range key {
		key[i] = byte(i + 1)
	}
	master, err := ikcrypto.NewMaster(key)
	if err != nil {
		t.Fatal(err)
	}
	fs, err := media.NewFS(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	cfg := &config.Config{
		PublicURL:      "http://localhost:8099",
		AllowedOrigin:  "http://localhost:3000",
		SessionSecret:  []byte("test-secret"),
		AdminToken:     "test-admin",
		NOWPaymentsKey: "clave",
		NOWPaymentsIPN: "secreto-ipn",
		ListingFeeUSD:  15000,
	}
	log := slog.New(slog.NewTextHandler(io.Discard, nil))
	return httptest.NewServer(New(cfg, store.NewMemory(), fs, master, np, log).Routes()), cfg
}
