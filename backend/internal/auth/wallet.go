package auth

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/ethereum/go-ethereum/accounts"
	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/crypto"
)

type challenge struct {
	address string
	message string
	expires time.Time
}

// NewChallenge crea el mensaje que el cliente firma con su wallet (EIP-191).
func (m *Manager) NewChallenge(address string, domain string) (nonce, message string, err error) {
	if !common.IsHexAddress(address) {
		return "", "", errors.New("dirección inválida")
	}
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		return "", "", err
	}
	nonce = hex.EncodeToString(buf)
	message = fmt.Sprintf("%s quiere que inicies sesión con tu wallet:\n\n%s\n\nNonce: %s\nEmitido: %s",
		domain, common.HexToAddress(address).Hex(), nonce, time.Now().UTC().Format(time.RFC3339))

	m.mu.Lock()
	m.challenges[nonce] = challenge{address: common.HexToAddress(address).Hex(), message: message, expires: time.Now().Add(10 * time.Minute)}
	m.mu.Unlock()
	return nonce, message, nil
}

// VerifyWallet comprueba la firma contra el mensaje generado y devuelve la dirección.
func (m *Manager) VerifyWallet(address, signature, nonce string) (string, error) {
	m.mu.Lock()
	c, ok := m.challenges[nonce]
	delete(m.challenges, nonce)
	m.mu.Unlock()
	if !ok {
		return "", errors.New("reto_desconocido")
	}
	if time.Now().After(c.expires) {
		return "", errors.New("reto_caducado")
	}
	if !strings.EqualFold(c.address, common.HexToAddress(address).Hex()) {
		return "", errors.New("direccion_no_coincide")
	}

	raw := strings.TrimPrefix(signature, "0x")
	sig, err := hex.DecodeString(raw)
	if err != nil || len(sig) != 65 {
		return "", errors.New("firma_invalida")
	}
	if sig[64] >= 27 {
		sig[64] -= 27
	}
	hash := accounts.TextHash([]byte(c.message))
	pub, err := crypto.SigToPub(hash, sig)
	if err != nil {
		return "", errors.New("firma_invalida")
	}
	recovered := crypto.PubkeyToAddress(*pub)
	if !strings.EqualFold(recovered.Hex(), c.address) {
		return "", errors.New("firma_no_corresponde")
	}
	return recovered.Hex(), nil
}

// Checksum devuelve la dirección en su forma con mayúsculas de control (EIP-55).
func Checksum(address string) string { return common.HexToAddress(address).Hex() }

// WalletID es el identificador de sesión para una wallet.
func WalletID(address string) string { return "wallet:" + strings.ToLower(address) }

func IsWalletID(id string) (string, bool) {
	if strings.HasPrefix(id, "wallet:") {
		return strings.TrimPrefix(id, "wallet:"), true
	}
	return "", false
}
