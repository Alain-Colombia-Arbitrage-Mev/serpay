// Datos de facturación de la empresa emisora (comprobantes de pago).
export const BILLING = {
  company: 'VANDERCORE S.A.S',
  nit: '902085630',
  dv: '7',
  country: 'Colombia',
  department: 'Boyacá',
  city: 'Tunja',
  address: 'CARRERA 1A ESTE 42 A 60 CA A 9 BRR LA ESMERALDA',
  email: 'hola@inkuby.com',
};

export function billingLine() {
  return `${BILLING.company} · NIT ${BILLING.nit}-${BILLING.dv} · ${BILLING.city}, ${BILLING.department}, ${BILLING.country}`;
}

export const BILLING_ROWS = [
  ['Razón social', BILLING.company],
  ['NIT', `${BILLING.nit} - DV ${BILLING.dv}`],
  ['País', BILLING.country],
  ['Departamento', BILLING.department],
  ['Ciudad / Municipio', BILLING.city],
  ['Dirección principal', BILLING.address],
];
