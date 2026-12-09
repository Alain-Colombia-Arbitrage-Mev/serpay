package api

import (
	"bytes"
	"encoding/hex"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/ethereum/go-ethereum/accounts"
	"github.com/ethereum/go-ethereum/crypto"
	"github.com/inkuby/portal/internal/config"
	ikcrypto "github.com/inkuby/portal/internal/crypto"
	"github.com/inkuby/portal/internal/media"
	"github.com/inkuby/portal/internal/store"
)

func testServer(t *testing.T) *httptest.Server {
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
	cfg := &config.Config{PublicURL: "http://localhost:8099", SessionSecret: []byte("test-secret"), AdminToken: "test-admin"}
	log := slog.New(slog.NewTextHandler(io.Discard, nil))
	return httptest.NewServer(New(cfg, store.NewMemory(), fs, master, nil, log).Routes())
}

func TestWalletLoginFlow(t *testing.T) {
	srv := testServer(t)
	defer srv.Close()

	key, err := crypto.GenerateKey()
	if err != nil {
		t.Fatal(err)
	}
	address := crypto.PubkeyToAddress(key.PublicKey).Hex()

	res, err := http.Get(srv.URL + "/api/auth/wallet/challenge?address=" + address)
	if err != nil {
		t.Fatal(err)
	}
	var ch struct {
		Nonce   string `json:"nonce"`
		Message string `json:"message"`
	}
	if err := json.NewDecoder(res.Body).Decode(&ch); err != nil {
		t.Fatal(err)
	}
	res.Body.Close()
	if ch.Nonce == "" || ch.Message == "" {
		t.Fatalf("reto vacío: %+v", ch)
	}

	sig, err := crypto.Sign(accounts.TextHash([]byte(ch.Message)), key)
	if err != nil {
		t.Fatal(err)
	}
	sig[64] += 27
	body, _ := json.Marshal(map[string]string{"address": address, "signature": "0x" + hex.EncodeToString(sig), "nonce": ch.Nonce})
	res2, err := http.Post(srv.URL+"/api/auth/wallet/verify", "application/json", bytes.NewReader(body))
	if err != nil {
		t.Fatal(err)
	}
	defer res2.Body.Close()
	if res2.StatusCode != http.StatusOK {
		t.Fatalf("verify: %s", res2.Status)
	}
	cookies := res2.Cookies()
	if len(cookies) == 0 {
		t.Fatal("sin cookie de sesión")
	}

	req, _ := http.NewRequest("GET", srv.URL+"/api/auth/me", nil)
	for _, c := range cookies {
		req.AddCookie(c)
	}
	res3, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res3.Body.Close()
	var me struct {
		Wallet string `json:"wallet"`
	}
	json.NewDecoder(res3.Body).Decode(&me)
	if me.Wallet != address {
		t.Fatalf("wallet %q, esperaba %q", me.Wallet, address)
	}
}
