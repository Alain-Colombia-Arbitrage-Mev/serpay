package crypto

import (
	"bytes"
	"crypto/rand"
	"testing"
)

func master(t *testing.T) *Master {
	t.Helper()
	key := make([]byte, 32)
	if _, err := rand.Read(key); err != nil {
		t.Fatal(err)
	}
	m, err := NewMaster(key)
	if err != nil {
		t.Fatal(err)
	}
	return m
}

func TestDataKeyRoundTrip(t *testing.T) {
	m := master(t)
	key, wrapped, err := m.NewDataKey()
	if err != nil {
		t.Fatal(err)
	}
	got, err := m.Unwrap(wrapped)
	if err != nil || !bytes.Equal(key, got) {
		t.Fatalf("unwrap: %v", err)
	}
}

func TestStreamRoundTrip(t *testing.T) {
	m := master(t)
	plain := make([]byte, 3*chunkSize+123) // varios bloques y un resto
	if _, err := rand.Read(plain); err != nil {
		t.Fatal(err)
	}
	var enc bytes.Buffer
	if _, err := SealStream(&enc, m.key, "proj:file", bytes.NewReader(plain)); err != nil {
		t.Fatal(err)
	}
	var dec bytes.Buffer
	if err := OpenStream(&dec, m.key, "proj:file", bytes.NewReader(enc.Bytes())); err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(plain, dec.Bytes()) {
		t.Fatal("el texto descifrado no coincide")
	}
}

func TestStreamWrongAAD(t *testing.T) {
	m := master(t)
	var enc bytes.Buffer
	if _, err := SealStream(&enc, m.key, "proj:a", bytes.NewReader([]byte("hola"))); err != nil {
		t.Fatal(err)
	}
	var dec bytes.Buffer
	if err := OpenStream(&dec, m.key, "proj:b", bytes.NewReader(enc.Bytes())); err == nil {
		t.Fatal("debería fallar con otro AAD")
	}
}
