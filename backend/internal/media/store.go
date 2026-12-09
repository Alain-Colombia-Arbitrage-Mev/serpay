package media

import (
	"context"
	"io"
)

// Store es el almacenamiento de objetos cifrados (R2 en producción, disco en desarrollo).
type Store interface {
	Put(ctx context.Context, key string, body io.Reader, size int64, contentType string) error
	Get(ctx context.Context, key string) (io.ReadCloser, error)
	Delete(ctx context.Context, key string) error
}

var (
	_ Store = (*R2)(nil)
	_ Store = (*FS)(nil)
)
