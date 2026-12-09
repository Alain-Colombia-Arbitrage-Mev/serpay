// Package crypto implementa cifrado en reposo con claves por proyecto
// (envelope encryption): una clave maestra envuelve la clave de datos de cada
// proyecto y los archivos se cifran con AES-256-GCM en bloques.
package crypto

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/binary"
	"errors"
	"fmt"
	"io"
)

const (
	masterAAD   = "inkuby:master:v1"
	chunkSize   = 1 << 20 // 1 MiB
	nonceSize   = 12
	tagSize     = 16
	magic       = "IKB1"
)

type Master struct{ key []byte }

func NewMaster(key []byte) (*Master, error) {
	if len(key) != 32 {
		return nil, errors.New("la clave maestra debe tener 32 bytes")
	}
	return &Master{key: key}, nil
}

// NewDataKey genera una clave de datos y la devuelve envuelta con la maestra.
func (m *Master) NewDataKey() (key, wrapped []byte, err error) {
	key = make([]byte, 32)
	if _, err = rand.Read(key); err != nil {
		return nil, nil, err
	}
	wrapped, err = m.seal(m.key, key, []byte(masterAAD))
	return key, wrapped, err
}

func (m *Master) Unwrap(wrapped []byte) ([]byte, error) {
	return m.open(m.key, wrapped, []byte(masterAAD))
}

func (m *Master) seal(key, plain, aad []byte) ([]byte, error) {
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	nonce := make([]byte, nonceSize)
	if _, err = rand.Read(nonce); err != nil {
		return nil, err
	}
	return aead.Seal(nonce, nonce, plain, aad), nil
}

func (m *Master) open(key, blob, aad []byte) ([]byte, error) {
	if len(blob) < nonceSize {
		return nil, errors.New("blob demasiado corto")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	return aead.Open(nil, blob[:nonceSize], blob[nonceSize:], aad)
}

// SealStream cifra un flujo en bloques: cabecera "IKB1" y, por bloque,
// longitud + nonce + texto cifrado. El AAD liga el archivo a su proyecto.
func SealStream(dst io.Writer, key []byte, aad string, src io.Reader) (int64, error) {
	if len(key) != 32 {
		return 0, errors.New("clave de datos inválida")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return 0, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return 0, err
	}
	var written int64
	if _, err := dst.Write([]byte(magic)); err != nil {
		return 0, err
	}
	written += int64(len(magic))
	buf := make([]byte, chunkSize)
	for i := uint32(0); ; i++ {
		n, err := io.ReadFull(src, buf)
		if n > 0 {
			nonce := make([]byte, nonceSize)
			if _, err := rand.Read(nonce); err != nil {
				return written, err
			}
			chunkAAD := fmt.Sprintf("%s:%d", aad, i)
			ct := aead.Seal(nil, nonce, buf[:n], []byte(chunkAAD))
			frame := make([]byte, 4+nonceSize+len(ct))
			binary.BigEndian.PutUint32(frame[:4], uint32(nonceSize+len(ct)))
			copy(frame[4:4+nonceSize], nonce)
			copy(frame[4+nonceSize:], ct)
			if _, err := dst.Write(frame); err != nil {
				return written, err
			}
			written += int64(len(frame))
		}
		if err == io.EOF || err == io.ErrUnexpectedEOF {
			return written, nil
		}
		if err != nil {
			return written, err
		}
	}
}

// OpenStream descifra lo producido por SealStream.
func OpenStream(dst io.Writer, key []byte, aad string, src io.Reader) error {
	block, err := aes.NewCipher(key)
	if err != nil {
		return err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return err
	}
	head := make([]byte, len(magic))
	if _, err := io.ReadFull(src, head); err != nil {
		return err
	}
	if string(head) != magic {
		return errors.New("formato de archivo desconocido")
	}
	lenBuf := make([]byte, 4)
	for i := uint32(0); ; i++ {
		_, err := io.ReadFull(src, lenBuf)
		if err == io.EOF {
			return nil
		}
		if err != nil {
			return err
		}
		size := binary.BigEndian.Uint32(lenBuf)
		if size < nonceSize+tagSize || size > chunkSize+nonceSize+tagSize {
			return errors.New("bloque inválido")
		}
		frame := make([]byte, size)
		if _, err := io.ReadFull(src, frame); err != nil {
			return err
		}
		chunkAAD := fmt.Sprintf("%s:%d", aad, i)
		plain, err := aead.Open(nil, frame[:nonceSize], frame[nonceSize:], []byte(chunkAAD))
		if err != nil {
			return errors.New("no se pudo descifrar el bloque")
		}
		if _, err := dst.Write(plain); err != nil {
			return err
		}
	}
}
