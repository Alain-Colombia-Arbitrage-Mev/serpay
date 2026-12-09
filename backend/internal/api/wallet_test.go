package api

import (
	"bytes"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"testing"

	"github.com/ethereum/go-ethereum/accounts"
	"github.com/ethereum/go-ethereum/crypto"
)

func TestWalletLoginFlow(t *testing.T) {
	srv, _ := newTestServer(t, nil)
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
