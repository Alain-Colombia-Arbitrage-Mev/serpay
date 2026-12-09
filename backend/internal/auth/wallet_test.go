package auth

import (
	"testing"

	"github.com/ethereum/go-ethereum/accounts"
	"github.com/ethereum/go-ethereum/crypto"
)

func TestWalletChallengeAndVerify(t *testing.T) {
	m := New([]byte("secreto-de-prueba"), false)
	key, err := crypto.GenerateKey()
	if err != nil {
		t.Fatal(err)
	}
	address := crypto.PubkeyToAddress(key.PublicKey).Hex()

	nonce, message, err := m.NewChallenge(address, "inkuby.com")
	if err != nil {
		t.Fatal(err)
	}
	sig, err := crypto.Sign(accounts.TextHash([]byte(message)), key)
	if err != nil {
		t.Fatal(err)
	}
	sig[64] += 27 // como lo envía una wallet

	got, err := m.VerifyWallet(address, "0x"+bytesToHex(sig), nonce)
	if err != nil {
		t.Fatalf("verify: %v", err)
	}
	if got != address {
		t.Fatalf("dirección %s, esperaba %s", got, address)
	}
	if _, err := m.VerifyWallet(address, "0x"+bytesToHex(sig), nonce); err == nil {
		t.Fatal("el nonce no debe reutilizarse")
	}
}

func bytesToHex(b []byte) string {
	const hexdigits = "0123456789abcdef"
	out := make([]byte, len(b)*2)
	for i, v := range b {
		out[i*2] = hexdigits[v>>4]
		out[i*2+1] = hexdigits[v&0x0f]
	}
	return string(out)
}
