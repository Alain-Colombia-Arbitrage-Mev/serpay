package store

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"
)

// D1 consulta Cloudflare D1 por su API HTTP: el contenedor no tiene binding
// nativo, así que habla con el endpoint REST de la cuenta.
type D1 struct {
	AccountID string
	Database  string
	Token     string
	BaseURL   string // permite apuntar a un servidor de pruebas
	HTTP      *http.Client
}

func NewD1(account, database, token string) *D1 {
	return &D1{AccountID: account, Database: database, Token: token, HTTP: &http.Client{Timeout: 20 * time.Second}}
}

type d1Response struct {
	Success bool `json:"success"`
	Errors  []struct {
		Message string `json:"message"`
	} `json:"errors"`
	Result []struct {
		Results []map[string]any `json:"results"`
	} `json:"result"`
}

func (d *D1) query(ctx context.Context, sql string, params ...any) ([]map[string]any, error) {
	body, err := json.Marshal(map[string]any{"sql": sql, "params": params})
	if err != nil {
		return nil, err
	}
	url := fmt.Sprintf("https://api.cloudflare.com/client/v4/accounts/%s/d1/database/%s/query", d.AccountID, d.Database)
	if d.BaseURL != "" {
		url = d.BaseURL + "/query"
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+d.Token)
	req.Header.Set("Content-Type", "application/json")
	res, err := d.HTTP.Do(req)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()
	raw, _ := io.ReadAll(res.Body)
	var out d1Response
	if err := json.Unmarshal(raw, &out); err != nil {
		return nil, fmt.Errorf("d1: respuesta inválida (%s)", res.Status)
	}
	if !out.Success || res.StatusCode >= 300 {
		msg := "error desconocido"
		if len(out.Errors) > 0 {
			msg = out.Errors[0].Message
		}
		return nil, fmt.Errorf("d1: %s", msg)
	}
	if len(out.Result) == 0 {
		return nil, nil
	}
	return out.Result[0].Results, nil
}

func (d *D1) CreateProject(ctx context.Context, p *Project) error {
	now := time.Now().UTC()
	p.CreatedAt, p.UpdatedAt = now, now
	_, err := d.query(ctx, `INSERT INTO projects
		(id, slug, title, summary, sector, country, category, status, currency, soft_cap, hard_cap, target, term_months, ticket, score, cover_file_id, owner_email, owner_wallet, wrapped_key, created_at, updated_at)
		VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
		p.ID, p.Slug, p.Title, p.Summary, p.Sector, p.Country, p.Category, string(p.Status), p.Currency,
		p.SoftCap, p.HardCap, p.Target, p.TermMonths, p.Ticket, p.Score, p.CoverFileID, p.OwnerEmail, p.OwnerWallet,
		base64.StdEncoding.EncodeToString(p.WrappedKey), p.CreatedAt.Format(time.RFC3339), p.UpdatedAt.Format(time.RFC3339))
	return err
}

func (d *D1) UpdateProject(ctx context.Context, p *Project) error {
	p.UpdatedAt = time.Now().UTC()
	_, err := d.query(ctx, `UPDATE projects SET slug=?, title=?, summary=?, sector=?, country=?, category=?, status=?,
		currency=?, soft_cap=?, hard_cap=?, target=?, term_months=?, ticket=?, score=?, cover_file_id=?, updated_at=? WHERE id=?`,
		p.Slug, p.Title, p.Summary, p.Sector, p.Country, p.Category, string(p.Status), p.Currency,
		p.SoftCap, p.HardCap, p.Target, p.TermMonths, p.Ticket, p.Score, p.CoverFileID, p.UpdatedAt.Format(time.RFC3339), p.ID)
	return err
}

func (d *D1) Project(ctx context.Context, id string) (*Project, error) {
	rows, err := d.query(ctx, `SELECT * FROM projects WHERE id = ?`, id)
	if err != nil {
		return nil, err
	}
	if len(rows) == 0 {
		return nil, ErrNotFound
	}
	p := projectFromRow(rows[0])
	files, err := d.query(ctx, `SELECT id, project_id, kind, name, content_type, size, r2_key, created_at FROM files WHERE project_id = ? ORDER BY created_at`, p.ID)
	if err != nil {
		return nil, err
	}
	for _, r := range files {
		p.Files = append(p.Files, File{
			ID: str(r["id"]), ProjectID: str(r["project_id"]), Kind: FileKind(str(r["kind"])),
			Name: str(r["name"]), ContentType: str(r["content_type"]),
			Size: int64(num(r["size"])), R2Key: str(r["r2_key"]), CreatedAt: when(r["created_at"]),
		})
	}
	return p, nil
}

func (d *D1) ListProjects(ctx context.Context, f Filter) ([]*Project, error) {
	sqlText := `SELECT * FROM projects`
	var where []string
	var params []any
	if f.Status != "" {
		where = append(where, "status = ?")
		params = append(params, string(f.Status))
	}
	if f.Category != "" {
		where = append(where, "category = ?")
		params = append(params, f.Category)
	}
	if f.Owner != "" {
		where = append(where, "owner_email = ?")
		params = append(params, f.Owner)
	}
	if len(where) > 0 {
		sqlText += " WHERE " + strings.Join(where, " AND ")
	}
	sqlText += " ORDER BY created_at DESC"
	if f.Limit > 0 {
		sqlText += " LIMIT ?"
		params = append(params, f.Limit)
		if f.Offset > 0 {
			sqlText += " OFFSET ?"
			params = append(params, f.Offset)
		}
	}
	rows, err := d.query(ctx, sqlText, params...)
	if err != nil {
		return nil, err
	}
	out := make([]*Project, 0, len(rows))
	for _, r := range rows {
		out = append(out, projectFromRow(r))
	}
	return out, nil
}

func (d *D1) AddFile(ctx context.Context, f *File) error {
	f.CreatedAt = time.Now().UTC()
	_, err := d.query(ctx, `INSERT INTO files (id, project_id, kind, name, content_type, size, r2_key, created_at) VALUES (?,?,?,?,?,?,?,?)`,
		f.ID, f.ProjectID, string(f.Kind), f.Name, f.ContentType, f.Size, f.R2Key, f.CreatedAt.Format(time.RFC3339))
	return err
}

func (d *D1) DeleteProject(ctx context.Context, id string) error {
	if _, err := d.query(ctx, `DELETE FROM files WHERE project_id = ?`, id); err != nil {
		return err
	}
	_, err := d.query(ctx, `DELETE FROM projects WHERE id = ?`, id)
	return err
}

func (d *D1) Files(ctx context.Context, projectID string) ([]File, error) {
	rows, err := d.query(ctx, `SELECT id, project_id, kind, name, content_type, size, r2_key, created_at FROM files WHERE project_id = ? ORDER BY created_at`, projectID)
	if err != nil {
		return nil, err
	}
	out := make([]File, 0, len(rows))
	for _, r := range rows {
		out = append(out, File{
			ID: str(r["id"]), ProjectID: str(r["project_id"]), Kind: FileKind(str(r["kind"])),
			Name: str(r["name"]), ContentType: str(r["content_type"]),
			Size: int64(num(r["size"])), R2Key: str(r["r2_key"]), CreatedAt: when(r["created_at"]),
		})
	}
	return out, nil
}

func (d *D1) File(ctx context.Context, id string) (*File, error) {
	rows, err := d.query(ctx, `SELECT id, project_id, kind, name, content_type, size, r2_key, created_at FROM files WHERE id = ?`, id)
	if err != nil {
		return nil, err
	}
	if len(rows) == 0 {
		return nil, ErrNotFound
	}
	r := rows[0]
	return &File{ID: str(r["id"]), ProjectID: str(r["project_id"]), Kind: FileKind(str(r["kind"])),
		Name: str(r["name"]), ContentType: str(r["content_type"]), Size: int64(num(r["size"])),
		R2Key: str(r["r2_key"]), CreatedAt: when(r["created_at"])}, nil
}

func projectFromRow(r map[string]any) *Project {
	return &Project{
		ID: str(r["id"]), Slug: str(r["slug"]), Title: str(r["title"]), Summary: str(r["summary"]),
		Sector: str(r["sector"]), Country: str(r["country"]), Category: str(r["category"]),
		Status: Status(str(r["status"])), Currency: str(r["currency"]),
		SoftCap: int64(num(r["soft_cap"])), HardCap: int64(num(r["hard_cap"])), Target: int64(num(r["target"])),
		TermMonths: int(num(r["term_months"])), Ticket: int64(num(r["ticket"])), Score: int(num(r["score"])),
		CoverFileID: str(r["cover_file_id"]), OwnerEmail: str(r["owner_email"]), OwnerWallet: str(r["owner_wallet"]), WrappedKey: decodeKey(str(r["wrapped_key"])),
		CreatedAt: when(r["created_at"]), UpdatedAt: when(r["updated_at"]),
	}
}

// decodeKey lee la clave envuelta guardada en base64.
func decodeKey(s string) []byte {
	if s == "" {
		return nil
	}
	if raw, err := base64.StdEncoding.DecodeString(s); err == nil {
		return raw
	}
	return []byte(s)
}

func str(v any) string {
	switch t := v.(type) {
	case string:
		return t
	case nil:
		return ""
	default:
		return fmt.Sprint(t)
	}
}

func num(v any) float64 {
	switch t := v.(type) {
	case float64:
		return t
	case int64:
		return float64(t)
	case json.Number:
		f, _ := t.Float64()
		return f
	case string:
		var f float64
		fmt.Sscan(t, &f)
		return f
	}
	return 0
}

func when(v any) time.Time {
	t, err := time.Parse(time.RFC3339, str(v))
	if err != nil {
		return time.Time{}
	}
	return t
}

var _ = sql.ErrNoRows
