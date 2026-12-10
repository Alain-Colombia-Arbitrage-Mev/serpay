// Columnas y consultas compartidas del portal.
export const PROJECT_COLUMNS = `
  id, slug, title, summary, sector, country, category, status, currency,
  soft_cap, hard_cap, target_bps AS target, term_months, ticket_min AS ticket,
  score, cover_file_id, is_food_business, is_chain, locations_count, disbursement_stages, published_at, created_at, updated_at
`;

export const PUBLIC_PROJECT_COLUMNS = `
  id, slug, title, summary, sector, country, category, currency,
  soft_cap, hard_cap, target AS target, term_months, ticket AS ticket,
  score, cover_file_id, published_at, created_at, updated_at
`;
