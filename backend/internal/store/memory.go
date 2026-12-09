package store

import (
	"context"
	"sort"
	"sync"
	"time"
)

// Memory es una implementación para desarrollo y pruebas.
type Memory struct {
	mu       sync.RWMutex
	projects map[string]*Project
	files    map[string]*File
}

func NewMemory() *Memory {
	return &Memory{projects: map[string]*Project{}, files: map[string]*File{}}
}

func (m *Memory) CreateProject(_ context.Context, p *Project) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	now := time.Now().UTC()
	p.CreatedAt, p.UpdatedAt = now, now
	cp := *p
	m.projects[p.ID] = &cp
	return nil
}

func (m *Memory) Project(_ context.Context, id string) (*Project, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	p, ok := m.projects[id]
	if !ok {
		return nil, ErrNotFound
	}
	cp := *p
	return &cp, nil
}

func (m *Memory) UpdateProject(_ context.Context, p *Project) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.projects[p.ID]; !ok {
		return ErrNotFound
	}
	p.UpdatedAt = time.Now().UTC()
	if len(p.Files) == 0 {
		// Los archivos se gestionan con AddFile; no se pierden al actualizar la ficha.
		p.Files = m.projects[p.ID].Files
	}
	cp := *p
	m.projects[p.ID] = &cp
	return nil
}

func (m *Memory) ListProjects(_ context.Context, f Filter) ([]*Project, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []*Project
	for _, p := range m.projects {
		if f.Status != "" && p.Status != f.Status {
			continue
		}
		if f.Category != "" && p.Category != f.Category {
			continue
		}
		if f.Owner != "" && p.OwnerEmail != f.Owner {
			continue
		}
		cp := *p
		out = append(out, &cp)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].CreatedAt.After(out[j].CreatedAt) })
	if f.Offset > 0 && f.Offset < len(out) {
		out = out[f.Offset:]
	}
	if f.Limit > 0 && f.Limit < len(out) {
		out = out[:f.Limit]
	}
	return out, nil
}

func (m *Memory) AddFile(_ context.Context, f *File) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.projects[f.ProjectID]; !ok {
		return ErrNotFound
	}
	f.CreatedAt = time.Now().UTC()
	cp := *f
	m.files[f.ID] = &cp
	p := m.projects[f.ProjectID]
	p.Files = append(p.Files, cp)
	return nil
}

func (m *Memory) DeleteProject(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.projects[id]; !ok {
		return ErrNotFound
	}
	for fid, f := range m.files {
		if f.ProjectID == id {
			delete(m.files, fid)
		}
	}
	delete(m.projects, id)
	return nil
}

func (m *Memory) Files(_ context.Context, projectID string) ([]File, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	p, ok := m.projects[projectID]
	if !ok {
		return nil, ErrNotFound
	}
	out := make([]File, len(p.Files))
	copy(out, p.Files)
	return out, nil
}

func (m *Memory) File(_ context.Context, id string) (*File, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	f, ok := m.files[id]
	if !ok {
		return nil, ErrNotFound
	}
	cp := *f
	return &cp, nil
}
