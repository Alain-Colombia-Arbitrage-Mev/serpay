// Package store define el modelo de proyectos y su persistencia.
package store

import (
	"context"
	"errors"
	"time"
)

var ErrNotFound = errors.New("no encontrado")

type Status string

const (
	StatusDraft     Status = "draft"     // el cliente lo está llenando
	StatusPending   Status = "pending"   // enviado, esperando el listing fee
	StatusPaid      Status = "paid"      // pagado, en revisión
	StatusPublished Status = "published" // visible en el catálogo
)

type FileKind string

const (
	KindBrochure FileKind = "brochure"
	KindVideo    FileKind = "video"
	KindImage    FileKind = "image"
)

type File struct {
	ID          string    `json:"id"`
	ProjectID   string    `json:"project_id"`
	Kind        FileKind  `json:"kind"`
	Name        string    `json:"name"`
	ContentType string    `json:"content_type"`
	Size        int64     `json:"size"`
	R2Key       string    `json:"-"`
	CreatedAt   time.Time `json:"created_at"`
}

type Project struct {
	ID          string    `json:"id"`
	Slug        string    `json:"slug"`
	Title       string    `json:"title"`
	Summary     string    `json:"summary"`
	Sector      string    `json:"sector"`
	Country     string    `json:"country"`
	Category    string    `json:"category"`
	Status      Status    `json:"status"`
	Currency    string    `json:"currency"`
	SoftCap     int64     `json:"soft_cap"` // en centavos
	HardCap     int64     `json:"hard_cap"` // en centavos
	Target      int64     `json:"target"`   // retorno estimado en puntos base
	TermMonths  int       `json:"term_months"`
	Ticket      int64     `json:"ticket"`                  // ticket mínimo en centavos
	Score       int       `json:"score"`                   // 0-100 para el ranking
	CoverFileID string    `json:"cover_file_id,omitempty"` // imagen de portada
	OwnerEmail  string    `json:"-"`
	OwnerWallet string    `json:"-"`
	WrappedKey  []byte    `json:"-"`
	Files       []File    `json:"files,omitempty"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type Filter struct {
	Status   Status
	Category string
	Owner    string
	Limit    int
	Offset   int
}

type Store interface {
	CreateProject(ctx context.Context, p *Project) error
	Project(ctx context.Context, id string) (*Project, error)
	UpdateProject(ctx context.Context, p *Project) error
	ListProjects(ctx context.Context, f Filter) ([]*Project, error)
	AddFile(ctx context.Context, f *File) error
	File(ctx context.Context, id string) (*File, error)
	Files(ctx context.Context, projectID string) ([]File, error)
	DeleteProject(ctx context.Context, id string) error
}
