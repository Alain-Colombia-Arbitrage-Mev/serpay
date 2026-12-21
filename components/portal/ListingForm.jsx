'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Field, Input, Notice, Select } from './ui';
import { CATEGORY_OPTIONS, FOOD_OPTIONS, checkEligibility } from '@/lib/portal/eligibility';
import { LISTING_TIERS, planById, tierForCapital, usdBand, usd } from '@/lib/listing-tiers';
import { usePlan } from '@/components/portal/plan-context';
import { RE_TYPES, RE_STATUS, TOKEN_TYPES, CHAINS, DISTRIBUTIONS, requiredDocs, validateRealEstate } from '@/lib/real-estate';
import { STAGES, BUSINESS_MODELS, FINANCIAL_DOCS, runwayMonths, ltvCac, validateFinancial } from '@/lib/financials';
import { BILLING } from '@/lib/billing';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const digits = (v) => String(v ?? '').replace(/[^\d]/g, '');
const grouped = (v) => (digits(v) ? Number(digits(v)).toLocaleString('en-US') : '');
const CAP_PRESETS = [1000000, 5000000, 15000000, 20000000];
const DOC_TYPES = 'application/pdf,image/png,image/jpeg,image/webp';
const MIN_PITCH = 30;
const MIN_NAME = 3;

const EMPTY = {
  project: '', category: '', country: '', pitch: '', target: '', softcap: '', hardcap: '',
  term: '', website: '', food_type: 'no', locations_count: '',
  social: { website: '', instagram: '', linkedin: '', x: '', tiktok: '', youtube: '', facebook: '' },
  media: { logo: null, banner: null, video: null, video_url: '' },
  representative: { name: '', document: '', nationality: '', role: 'Representante legal', email: '', phone: '' },
  ubos: [],
  re: {
    type: '', status: '', address: '', city: '', units: '', bedrooms: '', bathrooms: '', m2_built: '', m2_lot: '',
    appraisal: '', monthly_rent: '', occupancy: '', monthly_expenses: '', max_investors: '',
    flipping: 'no', flip_buy_price: '', flip_renovation: '', flip_months: '', flip_target_sale: '',
    token_type: '', chain: '', num_tokens: '', token_price: '', min_investment: '', distribution: '',
  },
  fin: {
    stage: '', business_model: '', plan_summary: '', mrr: '', growth_mom: '', customers: '', cash: '', burn: '',
    gross_margin: '', cac: '', ltv: '', churn: '', use_of_funds: '', projection: '',
  },
  name: '', email: '', phone: '', company: '', taxid: '', city: '', legal: '', consent: false,
};

function MoneyField({ id, label, hint, value, onChange }) {
  return (
    <Field id={id} label={label} hint={hint}>
      <Input id={id} inputMode="numeric" value={grouped(value)} onChange={(e) => onChange(digits(e.target.value))} />
    </Field>
  );
}

export default function ListingForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [docs, setDocs] = useState({});
  const [uploading, setUploading] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [payAck, setPayAck] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [finSkipped, setFinSkipped] = useState(false);
  const [skippedDocs, setSkippedDocs] = useState({});
  const [solicitud, setSolicitud] = useState(null);
  const { planId, setPlanId, setAutoPlanId, selected } = usePlan();
  const [draftId] = useState(() => {
    try { return crypto.randomUUID(); } catch { return '00000000-0000-4000-8000-000000000000'; }
  });

  const isRE = form.category === 'real-estate';
  const isInstitution = ['colegios', 'clinicas', 'ong'].includes(form.category);
  const steps = useMemo(
    () => ['Proyecto', 'Marca', isRE ? 'Real Estate' : 'Modelo financiero', 'Documentación', 'Contacto y UBOs', 'Plan y pago'],
    [isRE]
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('solicitud');
    if (id) setSolicitud(id);
  }, []);

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };
  const setRe = (key) => (e) => setForm((f) => ({ ...f, re: { ...f.re, [key]: e.target.value } }));
  const setReNum = (key) => (value) => setForm((f) => ({ ...f, re: { ...f.re, [key]: value } }));
  const setFin = (key) => (e) => setForm((f) => ({ ...f, fin: { ...f.fin, [key]: e.target.value } }));
  const setFinNum = (key) => (value) => setForm((f) => ({ ...f, fin: { ...f.fin, [key]: value } }));

  const eligibility = useMemo(
    () => checkEligibility({
      categoryId: form.category,
      targetBps: Math.round(Number(form.target || 0) * 100),
      foodType: isRE || isInstitution ? 'no' : form.food_type,
      locationsCount: isRE || isInstitution ? 0 : Number(form.locations_count || 0),
    }),
    [form.category, form.target, form.food_type, form.locations_count, isRE]
  );

  // Plan sugerido según el HARD CAP y plan elegido en las tarjetas.
  const autoTier = useMemo(() => tierForCapital(Math.round(Number(digits(form.hardcap)) * 100)), [form.hardcap]);
  useEffect(() => { setAutoPlanId(autoTier ? autoTier.id : null); }, [autoTier, setAutoPlanId]);
  const chosenPlan = useMemo(() => (planId ? planById(planId) : autoTier), [planId, autoTier]);
  const feeInfo = chosenPlan ? { tier: chosenPlan, fee_cents: chosenPlan.fee_cents } : null;
  const planMismatch = Boolean(chosenPlan && autoTier && chosenPlan.id !== autoTier.id);
  const capitalAlerts = useMemo(() => {
    const soft = Number(digits(form.softcap));
    const hard = Number(digits(form.hardcap));
    if (hard > 0 && (hard < 1000000 || hard > 20000000)) return 'El hard cap debe estar entre $1M y $20M.';
    if (soft > 0 && hard > 0 && soft > hard) return 'El soft cap no puede ser mayor que el hard cap.';
    return '';
  }, [form.softcap, form.hardcap]);

  const docList = useMemo(() => (isRE ? requiredDocs(form.re) : FINANCIAL_DOCS), [isRE, form.re]);
  const kycId = isRE ? 'kyc' : 'kyc_emisor';
  const missingDocs = useMemo(
    () => (isRE ? docList.filter((d) => d.required && !docs[d.id]) : []),
    [isRE, docList, docs]
  );
  const requiredDocsCount = docList.filter((d) => d.required).length;
  const uploadedCount = Object.keys(docs).length;
  const pendingOptional = docList.filter((d) => !d.required && !docs[d.id] && !skippedDocs[d.id]);

  const reCheck = useMemo(() => (isRE ? validateRealEstate(form.re) : { ok: true }), [isRE, form.re]);
  const finCheck = useMemo(() => (isRE ? { ok: true } : validateFinancial(form.fin)), [isRE, form.fin]);
  const runway = runwayMonths(form.fin.cash, form.fin.burn);
  const arr = Math.round(Number(digits(form.fin.mrr)) * 12);
  const arpu = Number(digits(form.fin.customers)) > 0 ? Math.round(Number(digits(form.fin.mrr)) / Number(digits(form.fin.customers))) : null;
  const ltcac = ltvCac(form.fin.ltv, form.fin.cac);

  const stepValid = useMemo(() => {
    if (step === 0) {
      return form.project.trim().length >= MIN_NAME && form.pitch.trim().length >= MIN_PITCH && Boolean(form.country.trim())
        && eligibility.ok && Number(digits(form.softcap)) > 0 && Number(digits(form.softcap)) <= Number(digits(form.hardcap))
        && Number(digits(form.hardcap)) >= 1000000 && Number(digits(form.hardcap)) <= 20000000;
    }
    if (step === 1) return true;
    if (step === 2) return isRE ? reCheck.ok : (finSkipped || finCheck.ok);
    if (step === 3) return missingDocs.length === 0;
    if (step === 4) {
      return form.name.trim().length >= 3 && EMAIL.test(form.email) && form.phone.replace(/\D/g, '').length >= 7
        && Boolean(form.company.trim()) && Boolean(form.taxid.trim()) && Boolean(form.city.trim())
        && Boolean(form.legal.trim()) && form.consent;
    }
    return Boolean(feeInfo);
  }, [step, form, eligibility, feeInfo, isRE, reCheck, finCheck, missingDocs]);

  function stepMessage() {
    if (step === 0) {
      if (form.project.trim().length < MIN_NAME) return `El nombre del proyecto debe tener al menos ${MIN_NAME} caracteres.`;
      if (form.pitch.trim().length < MIN_PITCH) return `El resumen del proyecto debe tener al menos ${MIN_PITCH} caracteres (llevas ${form.pitch.trim().length}).`;
      return capitalAlerts || 'Completa proyecto, resumen, categoría, retorno ≥ 20 % y los caps (hard cap entre $1M y $20M).';
    }
    if (step === 2) return isRE ? (reCheck.message || 'Completa los datos del inmueble y de la tokenización.') : (finCheck.message || 'Completa el modelo financiero o pulsa Omitir esta información.');
    if (step === 3) return `Sube la documentación obligatoria: ${missingDocs.map((d) => d.name).join(', ')}.`;
    if (step === 4) return 'Completa contacto, representante legal y UBOs (participación total 100 %), y acepta que te contactemos.';
    return 'Tu hard cap debe estar entre $1M y $20M para calcular el plan.';
  }

  const errLine = (id) => (fieldErrors[id] ? (
    <p className="mt-1 text-[12px] font-semibold text-[#b3261e]">{fieldErrors[id]}</p>
  ) : null);

  function focusField(id) {
    const el = document.getElementById(id);
    if (el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // Errores concretos por campo para señalar exactamente dónde corregir.
  function collectErrors() {
    const e = {};
    const num = (v) => Number(digits(v));
    if (step === 0) {
      if (form.project.trim().length < MIN_NAME) e.project = `Mínimo ${MIN_NAME} caracteres.`;
      if (form.pitch.trim().length < MIN_PITCH) e.pitch = `Mínimo ${MIN_PITCH} caracteres (llevas ${form.pitch.trim().length}).`;
      if (!form.category) e.category = 'Elige una categoría.';
      else if (!eligibility.ok) e.category = eligibility.message;
      if (!form.country.trim()) e.country = 'Indica el país.';
      if (!(num(form.target) >= 20)) e.target = 'El interés anual mínimo es 20 %.';
      if (!(num(form.softcap) > 0)) e.softcap = 'Indica el capital mínimo.';
      if (!(num(form.hardcap) >= 1000000 && num(form.hardcap) <= 20000000)) e.hardcap = 'El hard cap debe estar entre $1M y $20M.';
      else if (num(form.softcap) > num(form.hardcap)) e.softcap = 'El soft cap no puede superar el hard cap.';
    }
    if (step === 2) {
      if (isRE) {
        const map = {
          tipo_inmueble: 're_type', direccion: 're_address', ciudad: 're_city', estado_inmueble: 're_status',
          unidades: 're_units', habitaciones: 're_bedrooms', metros: 're_m2_built', avaluo: 're_appraisal',
          max_inversionistas: 're_max_investors', token: 're_token_type', red: 're_chain', tokens: 're_num_tokens',
          precio_token: 're_token_price', inversion_minima: 're_min_investment', distribucion: 're_distribution',
          flip_compra: 're_flip_buy', flip_reforma: 're_flip_renovation', flip_meses: 're_flip_months',
          flip_venta: 're_flip_sale', renta: 're_monthly_rent', ocupacion: 're_occupancy',
        };
        if (!reCheck.ok) e[map[reCheck.error] || 're_type'] = reCheck.message;
      } else if (!finSkipped && !finCheck.ok) {
        const map = {
          etapa: 'fin_stage', modelo: 'fin_model', plan: 'fin_plan', uso: 'fin_use', caja: 'fin_cash',
          burn: 'fin_burn', margen: 'fin_margin', crecimiento: 'fin_growth', churn: 'fin_churn',
          mrr: 'fin_mrr', customers: 'fin_customers', cac: 'fin_cac', ltv: 'fin_ltv',
        };
        e[map[finCheck.error] || 'fin_stage'] = finCheck.message;
      }
    }
    if (step === 3 && missingDocs.length) {
      missingDocs.forEach((d) => { e[`doc_${d.id}`] = 'Documento obligatorio: adjúntalo para continuar.'; });
    }
    if (step === 4) {
      if (form.name.trim().length < MIN_NAME) e.name = 'Escribe tu nombre completo.';
      if (!EMAIL.test(form.email)) e.email = 'Correo no válido.';
      if (form.phone.replace(/\D/g, '').length < 7) e.phone = 'Teléfono con al menos 7 dígitos.';
      if (!form.company.trim()) e.company = 'Indica la empresa.';
      if (!form.taxid.trim()) e.taxid = 'Indica la identificación fiscal.';
      if (!form.city.trim()) e.city = 'Indica la ciudad.';
      if (!form.legal.trim()) e.legal = 'Indica el representante legal.';
      if (form.representative.document.trim().length < 4) e.rep_document = 'Indica el documento del representante.';
      if (form.representative.nationality.trim().length < 2) e.rep_nationality = 'Indica la nacionalidad del representante.';
      if (form.ubos.length === 0) e.ubos = 'Añade al menos un UBO o usa el botón de propietario único.';
      else {
        if (form.ubos.some((u) => u.name.trim().length < 3)) e.ubos = 'Completa el nombre de cada UBO.';
        else if (form.ubos.some((u) => u.document.trim().length < 4)) e.ubos = 'Completa el documento de cada UBO.';
        else if (form.ubos.some((u) => u.nationality.trim().length < 2)) e.ubos = 'Completa la nacionalidad de cada UBO.';
        else if (Math.abs(uboSum - 100) > 1) e.ubos = `La participación de los UBOs debe sumar 100 % (ahora ${uboSum} %).`;
      }
      if (!form.consent) e.consent = 'Acepta el contacto para continuar.';
    }
    if (step === steps.length - 1) {
      if (!feeInfo) e.hardcap = 'Tu capital debe estar entre $1M y $20M para calcular el plan.';
      if (!payAck) e.payack = 'Acepta la condición de pago para continuar.';
    }
    return e;
  }

  function next() {
    setError('');
    const errs = collectErrors();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      setError('Revisa los campos marcados en rojo.');
      const first = Object.keys(errs)[0];
      if (first.startsWith('doc_')) {
        const row = document.getElementById(first);
        if (row) { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      } else if (first === 'payack') {
        const el = document.getElementById('pay-ack');
        if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      } else {
        focusField(first);
      }
      return;
    }
    setFieldErrors({});
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  const [mediaBusy, setMediaBusy] = useState('');
  const [previews, setPreviews] = useState({});
  const setSocial = (key) => (e) => setForm((f) => ({ ...f, social: { ...f.social, [key]: e.target.value } }));
  const setVideo = (e) => setForm((f) => ({ ...f, media: { ...f.media, video_url: e.target.value } }));
  const setRep = (key) => (e) => setForm((f) => ({ ...f, representative: { ...f.representative, [key]: e.target.value } }));
  const addUbo = () => setForm((f) => ({ ...f, ubos: [...f.ubos, { name: '', document: '', nationality: '', ownership: '', pep: false }] }));
  const updateUbo = (i, key, value) => setForm((f) => ({ ...f, ubos: f.ubos.map((u, j) => (j === i ? { ...u, [key]: value } : u)) }));
  const removeUbo = (i) => setForm((f) => ({ ...f, ubos: f.ubos.filter((_, j) => j !== i) }));
  const setUboSoleOwner = () => setForm((f) => ({
    ...f,
    representative: { ...f.representative, name: f.representative.name || f.legal },
    ubos: [{ name: f.representative.name || f.legal, document: f.representative.document, nationality: f.representative.nationality, ownership: '100', pep: false }],
  }));
  const uboSum = form.ubos.reduce((acc, u) => acc + Number(String(u.ownership || '').replace(/[^\d.]/g, '') || 0), 0);

  async function uploadMedia(kind, file) {
    if (!file) return;
    setMediaBusy(kind);
    setError('');
    try {
      const fd = new FormData();
      fd.append('draft_id', draftId);
      fd.append('kind', kind);
      fd.append('file', file);
      const res = await fetch('/api/listing/media', { method: 'POST', body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError(data?.message || 'No pudimos subir el archivo.');
      } else {
        setForm((f) => ({ ...f, media: { ...f.media, [kind]: data.media } }));
        setPreviews((p) => ({ ...p, [kind]: URL.createObjectURL(file) }));
      }
    } catch {
      setError('No pudimos subir la imagen. Revisa tu conexión.');
    }
    setMediaBusy('');
  }

  async function uploadDoc(kind, file) {
    if (!file) return;
    setUploading(kind);
    setError('');
    try {
      const fd = new FormData();
      fd.append('draft_id', draftId);
      fd.append('kind', kind);
      fd.append('file', file);
      const res = await fetch('/api/listing/docs', { method: 'POST', body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError(data?.message || 'No pudimos subir el documento.');
      } else {
        setDocs((d) => ({ ...d, [kind]: data.doc }));
      }
    } catch {
      setError('No pudimos subir el documento. Revisa tu conexión.');
    }
    setUploading('');
  }

  async function pay() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/listing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project: form.project, category: form.category, country: form.country, pitch: form.pitch,
          target: Math.round(Number(form.target || 0) * 100), softcap: Number(digits(form.softcap)),
          hardcap: Number(digits(form.hardcap)), horizon: Number(form.term || 0), url: form.social.website || form.website,
          food_type: isRE || isInstitution ? 'no' : form.food_type, locations_count: isRE || isInstitution ? 0 : Number(form.locations_count || 0),
          plan_id: chosenPlan?.id,
          real_estate: isRE ? form.re : undefined,
          financial_profile: isRE || finSkipped ? undefined : form.fin,
          financial_skipped: !isRE && finSkipped,
          draft_id: draftId,
          docs: Object.values(docs),
          docs_skipped: Object.keys(skippedDocs).filter((k) => !docs[k]),
          social: form.social,
          media: form.media,
          representative: { ...form.representative, name: form.legal },
          ubos: form.ubos,
          name: form.name, email: form.email, phone: form.phone, company: form.company,
          taxid: form.taxid, city: form.city, legal: form.legal, consent_contact: form.consent,
          website: '',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.invoice_url) {
        const serverMap = {
          retorno_minimo: 'target', categoria_no_permitida: 'category', comida_sin_cadena: 'food_type',
          capital_fuera_de_rango: 'hardcap', tipo_inmueble: 're_type', direccion: 're_address', ciudad: 're_city',
          estado_inmueble: 're_status', unidades: 're_units', habitaciones: 're_bedrooms', metros: 're_m2_built',
          avaluo: 're_appraisal', max_inversionistas: 're_max_investors', token: 're_token_type', red: 're_chain',
          tokens: 're_num_tokens', precio_token: 're_token_price', inversion_minima: 're_min_investment',
          distribucion: 're_distribution', flip_compra: 're_flip_buy', flip_reforma: 're_flip_renovation',
          flip_meses: 're_flip_months', flip_venta: 're_flip_sale', etapa: 'fin_stage', modelo: 'fin_model',
          plan: 'fin_plan', uso: 'fin_use', caja: 'fin_cash', burn: 'fin_burn', margen: 'fin_margin',
          crecimiento: 'fin_growth', churn: 'fin_churn',
        };
        const field = serverMap[data?.error];
        if (data?.error === 'documentacion_faltante') {
          const errs = {};
          (data.missing || []).forEach((k) => { errs[`doc_${k}`] = 'Documento obligatorio: adjúntalo para continuar.'; });
          setFieldErrors(errs);
          setStep(2);
          setError(data.message || 'Falta documentación obligatoria.');
          document.getElementById('documents')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (field) {
          setFieldErrors({ [field]: data?.message || 'Revisa este campo.' });
          setError('Revisa el campo marcado en rojo.');
          const targetStep = field.startsWith('re_') ? 1 : field.startsWith('fin_') ? 1 : field === 'category' || field === 'target' ? 0 : field === 'hardcap' ? 0 : 3;
          setStep(targetStep);
          setTimeout(() => focusField(field), 150);
        } else {
          setError(data?.message || data?.error || 'No pudimos crear la factura de pago.');
        }
        setBusy(false);
        return;
      }
      window.location.href = data.invoice_url;
    } catch {
      setError('No pudimos conectar con el procesador de pagos. Inténtalo de nuevo.');
      setBusy(false);
    }
  }

  if (solicitud) return <PaymentStatus id={solicitud} onReset={() => { setSolicitud(null); window.history.replaceState({}, '', window.location.pathname); }} />;

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Paso {step + 1} de {steps.length}</p>
        <span className="text-[12px] text-muted">{steps[step]}</span>
      </div>
      <p className="mt-1 text-[12px] text-muted"><span className="text-warning">*</span> Campos obligatorios · avance paso a paso; puedes volver atrás sin perder datos.</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-inset">
        <span className="block h-full rounded-full bg-lime transition-all duration-200" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {steps.map((label, i) => (
          <button key={label} type="button" disabled={i >= step}
            onClick={() => { setFieldErrors({}); setError(''); setStep(i); }}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              i === step ? 'bg-petrol text-white' : i < step ? 'bg-inset text-petrol hover:bg-line' : 'text-muted/60'
            }`}>
            {i < step ? '↩ ' : ''}{label}
          </button>
        ))}
      </div>

      {Object.keys(fieldErrors).filter((k) => !k.startsWith('doc_')).length > 0 && (
        <div role="alert" className="mt-4 rounded-lg border border-warning bg-warning-soft p-3">
          <p className="text-[12px] font-semibold text-warning">Corrige estos campos para continuar:</p>
          <ul className="mt-1 grid list-none gap-1 pl-0">
            {Object.entries(fieldErrors).filter(([k]) => !k.startsWith('doc_')).map(([id, msg]) => (
              <li key={id}>
                <button type="button" onClick={() => (id === 'payack' ? focusField('pay-ack') : focusField(id))}
                  className="text-left text-[12px] font-medium text-warning underline">
                  {msg}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 grid gap-5">
        {step === 0 && (
          <>
            <Field id="project" label={<>Nombre del proyecto <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['project'] ? 'true' : undefined} id="project" value={form.project} onChange={set('project')} placeholder="Torre Digital Andina" maxLength={120} /></Field>{errLine('project')}
            <Field id="pitch" label={<span>Resumen del proyecto <span className="text-warning">*</span></span>} hint="Qué haces, a quién atiendes y qué permitiría lograr la inversión.">
              <textarea aria-invalid={fieldErrors['pitch'] ? 'true' : undefined} id="pitch" rows={4} value={form.pitch} onChange={set('pitch')} maxLength={3000} minLength={MIN_PITCH} required
                aria-describedby="pitch-hint"
                className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-ink outline-none ${
                  form.pitch.length > 0 && form.pitch.trim().length < MIN_PITCH ? 'border-warning' : 'border-line-strong focus:border-petrol'
                }`} />
              <div id="pitch-hint" className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[12px]">
                <span className={form.pitch.trim().length < MIN_PITCH ? 'font-semibold text-[#b3261e]' : 'text-muted'}>
                  {form.pitch.trim().length} caracteres · mínimo {MIN_PITCH}
                </span>
                <span className="tabular-nums text-muted">máximo 3.000</span>
              </div>
            </Field>{errLine('pitch')}
            <Field id="category" label={<>Categoría <span className="text-warning">*</span></>}>
              <Select aria-invalid={fieldErrors['category'] ? 'true' : undefined} id="category" value={form.category} onChange={set('category')}>
                <option value="">Elige una categoría</option>
                {CATEGORY_OPTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
            </Field>{errLine('category')}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="country" label={<>País <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['country'] ? 'true' : undefined} id="country" value={form.country} onChange={set('country')} placeholder="Chile" /></Field>{errLine('country')}
              <Field id="target" label={<>Interés anual estimado (%) <span className="text-warning">*</span></>} hint="Mínimo 20 % anual."><Input aria-invalid={fieldErrors['target'] ? 'true' : undefined} id="target" inputMode="decimal" value={form.target} onChange={set('target')} placeholder="20" /></Field>{errLine('target')}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="softcap" label={<>Capital objetivo mínimo (soft cap, USD) <span className="text-warning">*</span></>} hint="Desde $1M.">
                <Input aria-invalid={fieldErrors['softcap'] ? 'true' : undefined} id="softcap" inputMode="numeric" value={grouped(form.softcap)} onChange={(e) => setForm((f) => ({ ...f, softcap: digits(e.target.value) }))} placeholder="1,000,000" />
              </Field>{errLine('softcap')}
              <Field id="hardcap" label={<>Capital objetivo máximo (hard cap, USD) <span className="text-warning">*</span></>} hint="Hasta $20M. El plan se calcula con este valor.">
                <Input aria-invalid={fieldErrors['hardcap'] ? 'true' : undefined} id="hardcap" inputMode="numeric" value={grouped(form.hardcap)} onChange={(e) => setForm((f) => ({ ...f, hardcap: digits(e.target.value) }))} placeholder="5,000,000" />
              </Field>{errLine('hardcap')}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] text-muted">Valores rápidos:</span>
              {CAP_PRESETS.map((v) => (
                <button key={v} type="button" onClick={() => setForm((f) => ({ ...f, hardcap: String(v) }))}
                  className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition ${
                    digits(form.hardcap) === String(v) ? 'border-petrol bg-petrol text-white' : 'border-line bg-white text-muted hover:border-petrol'
                  }`}>
                  ${v / 1000000}M
                </button>
              ))}
            </div>
            <Field id="term" label="Plazo estimado (meses)"><Input aria-invalid={fieldErrors['term'] ? 'true' : undefined} id="term" inputMode="numeric" value={form.term} onChange={set('term')} placeholder="48" /></Field>{errLine('term')}
            {!isRE && !isInstitution && (
              <>
                <Field id="food_type" label="¿Es un restaurante o negocio de comida?">
                  <Select aria-invalid={fieldErrors['food_type'] ? 'true' : undefined} id="food_type" value={form.food_type} onChange={set('food_type')}>
                    {FOOD_OPTIONS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </Select>
                </Field>{errLine('food_type')}
                {form.food_type === 'chain' && (
                  <>
                    <Field id="locations_count" label="Locales de la cadena"><Input aria-invalid={fieldErrors['locations_count'] ? 'true' : undefined} id="locations_count" inputMode="numeric" value={form.locations_count} onChange={set('locations_count')} placeholder="2" /></Field>{errLine('locations_count')}
                  </>
                )}
              </>
            )}
            {!eligibility.ok && <Notice tone="warning">{eligibility.message}</Notice>}
            {capitalAlerts && <Notice tone="warning">{capitalAlerts}</Notice>}
            {!capitalAlerts && feeInfo && (
              <Notice tone="success">
                Con tu hard cap de <b>{usd(Math.round(Number(digits(form.hardcap)) * 100))}</b> el plan es <b>{feeInfo.tier.name}</b>: {usd(feeInfo.fee_cents)}.
              </Notice>
            )}
          </>
        )}


        {step === 1 && (
          <div className="grid gap-5">
            <div className="rounded-card border border-line bg-white p-4">
              <p className="text-[13px] font-semibold text-petrol">Marca y multimedia</p>
              <p className="mt-0.5 text-[12px] text-muted">Presenta tu empresa y tu proyecto con logo, banner, vídeo y redes. Mejora cómo te ven los inversores; puedes completarlo ahora o después.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-card border border-line bg-white p-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Logo de la empresa</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-inset">
                    {previews.logo ? <img src={previews.logo} alt="Logo" className="h-full w-full object-cover" /> : <span className="text-[11px] text-muted">Logo</span>}
                  </div>
                  <div>
                    <label className="cursor-pointer rounded-lg border border-line-strong px-3 py-1.5 text-[12px] font-semibold text-petrol hover:border-petrol">
                      {mediaBusy === 'logo' ? 'Subiendo…' : form.media.logo ? 'Reemplazar' : 'Subir logo'}
                      <input type="file" className="sr-only" accept="image/png,image/jpeg,image/webp" onChange={(e) => uploadMedia('logo', e.target.files?.[0])} />
                    </label>
                    <p className="mt-1 text-[11px] text-muted">PNG, JPG o WebP · máx. 5 MB</p>
                  </div>
                </div>
              </div>

              <div className="rounded-card border border-line bg-white p-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Banner promocional</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-inset">
                    {previews.banner ? <img src={previews.banner} alt="Banner" className="h-full w-full object-cover" /> : <span className="text-[11px] text-muted">16:9</span>}
                  </div>
                  <div>
                    <label className="cursor-pointer rounded-lg border border-line-strong px-3 py-1.5 text-[12px] font-semibold text-petrol hover:border-petrol">
                      {mediaBusy === 'banner' ? 'Subiendo…' : form.media.banner ? 'Reemplazar' : 'Subir banner'}
                      <input type="file" className="sr-only" accept="image/png,image/jpeg,image/webp" onChange={(e) => uploadMedia('banner', e.target.files?.[0])} />
                    </label>
                    <p className="mt-1 text-[11px] text-muted">Horizontal · PNG, JPG o WebP · máx. 8 MB</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-card border border-line bg-white p-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Vídeo promocional · subir archivo</p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-28 items-center justify-center overflow-hidden rounded-xl border border-line bg-inset">
                  {previews.video ? <video src={previews.video} className="h-full w-full object-cover" muted /> : <span className="text-[11px] text-muted">MP4/WebM</span>}
                </div>
                <div>
                  <label className="cursor-pointer rounded-lg border border-line-strong px-3 py-1.5 text-[12px] font-semibold text-petrol hover:border-petrol">
                    {mediaBusy === 'video' ? 'Subiendo…' : form.media.video ? 'Reemplazar vídeo' : 'Subir vídeo'}
                    <input type="file" className="sr-only" accept="video/mp4,video/webm,video/quicktime" onChange={(e) => uploadMedia('video', e.target.files?.[0])} />
                  </label>
                  <p className="mt-1 text-[11px] text-muted">MP4, WebM o MOV · máx. 60 MB · se publica en inkuby-marketing</p>
                </div>
              </div>
            </div>

            <Field id="video_url" label="o pega el enlace del vídeo (YouTube, Vimeo o directo)" hint="Si subiste un archivo, puedes dejar este campo vacío.">
              <Input id="video_url" value={form.media.video_url} onChange={setVideo} placeholder="https://youtube.com/watch?v=…" />
              {form.media.video_url && <p className="mt-1 text-[11px] font-semibold text-accent">{/youtu/.test(form.media.video_url) ? 'Vídeo de YouTube' : /vimeo/.test(form.media.video_url) ? 'Vídeo de Vimeo' : 'Enlace de vídeo'}</p>}
            </Field>

            <div>
              <p className="text-[13px] font-semibold text-petrol">Redes sociales</p>
              <p className="mt-0.5 text-[12px] text-muted">Opcional, pero ayuda a que los inversores conozcan tu empresa.</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field id="soc_website" label="Sitio web"><Input id="soc_website" value={form.social.website} onChange={setSocial('website')} placeholder="https://tuempresa.com" /></Field>
                <Field id="soc_instagram" label="Instagram"><Input id="soc_instagram" value={form.social.instagram} onChange={setSocial('instagram')} placeholder="https://instagram.com/tuempresa" /></Field>
                <Field id="soc_linkedin" label="LinkedIn"><Input id="soc_linkedin" value={form.social.linkedin} onChange={setSocial('linkedin')} placeholder="https://linkedin.com/company/…" /></Field>
                <Field id="soc_youtube" label="YouTube"><Input id="soc_youtube" value={form.social.youtube} onChange={setSocial('youtube')} placeholder="https://youtube.com/@tuempresa" /></Field>
                <Field id="soc_x" label="X / Twitter"><Input id="soc_x" value={form.social.x} onChange={setSocial('x')} placeholder="https://x.com/tuempresa" /></Field>
                <Field id="soc_tiktok" label="TikTok"><Input id="soc_tiktok" value={form.social.tiktok} onChange={setSocial('tiktok')} placeholder="https://tiktok.com/@tuempresa" /></Field>
                <Field id="soc_facebook" label="Facebook"><Input id="soc_facebook" value={form.social.facebook} onChange={setSocial('facebook')} placeholder="https://facebook.com/tuempresa" /></Field>
              </div>
            </div>

            <p className="text-[12px] text-muted">Las imágenes se guardan cifradas y solo las usa el equipo para preparar tu presentación.</p>
          </div>
        )}

        {isRE && step === 2 && (
          <div className="grid gap-5">
            <div className="rounded-card border border-line bg-white p-4">
              <p className="text-[13px] font-semibold text-petrol">Ficha del inmueble y tokenización (RWA)</p>
              <p className="mt-0.5 text-[12px] text-muted">Estos datos permiten tokenizar el activo y estructurar la propiedad fraccionada.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="re_type" label="¿Qué tipo de real estate estás construyendo o tokenizando?">
                <Select aria-invalid={fieldErrors['re_type'] ? 'true' : undefined} id="re_type" value={form.re.type} onChange={setRe('type')}>
                  <option value="">Elige el tipo</option>
                  {RE_TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </Select>
              </Field>{errLine('re_type')}
              <Field id="re_status" label="Estado del inmueble">
                <Select aria-invalid={fieldErrors['re_status'] ? 'true' : undefined} id="re_status" value={form.re.status} onChange={setRe('status')}>
                  <option value="">Elige el estado</option>
                  {RE_STATUS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </Select>
              </Field>{errLine('re_status')}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="re_address" label="Dirección completa"><Input aria-invalid={fieldErrors['re_address'] ? 'true' : undefined} id="re_address" value={form.re.address} onChange={setRe('address')} placeholder="Calle 93 # 11-27" /></Field>{errLine('re_address')}
              <Field id="re_city" label="Ciudad"><Input aria-invalid={fieldErrors['re_city'] ? 'true' : undefined} id="re_city" value={form.re.city} onChange={setRe('city')} placeholder="Bogotá" /></Field>{errLine('re_city')}
              <MoneyField id="re_units" label="Unidades" value={form.re.units} onChange={setReNum('units')} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <MoneyField id="re_bedrooms" label="Habitaciones por unidad" value={form.re.bedrooms} onChange={setReNum('bedrooms')} hint="Obligatorio en casas y residencial." />
              <MoneyField id="re_bathrooms" label="Baños por unidad" value={form.re.bathrooms} onChange={setReNum('bathrooms')} />
              <MoneyField id="re_m2_built" label="m² construidos" value={form.re.m2_built} onChange={setReNum('m2_built')} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <MoneyField id="re_m2_lot" label="m² de lote" value={form.re.m2_lot} onChange={setReNum('m2_lot')} />
              <MoneyField id="re_appraisal" label="Avalúo comercial (USD)" value={form.re.appraisal} onChange={setReNum('appraisal')} />
              <MoneyField id="re_max_investors" label="Máximo de inversionistas por propiedad" value={form.re.max_investors} onChange={setReNum('max_investors')} />
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <MoneyField id="re_monthly_rent" label="Renta mensual actual (USD)" value={form.re.monthly_rent} onChange={setReNum('monthly_rent')} />
              <MoneyField id="re_occupancy" label="Ocupación (%)" value={form.re.occupancy} onChange={setReNum('occupancy')} />
              <MoneyField id="re_monthly_expenses" label="Gastos mensuales (USD)" value={form.re.monthly_expenses} onChange={setReNum('monthly_expenses')} />
              <Field id="re_flipping" label="¿Harán flipping inmobiliario?">
                <Select aria-invalid={fieldErrors['re_flipping'] ? 'true' : undefined} id="re_flipping" value={form.re.flipping} onChange={setRe('flipping')}>
                  <option value="no">No</option>
                  <option value="si">Sí, compra–reforma–venta</option>
                </Select>
              </Field>{errLine('re_flipping')}
            </div>
            {form.re.flipping === 'si' && (
              <div className="grid gap-4 sm:grid-cols-4">
                <MoneyField id="re_flip_buy" label="Precio de compra (USD)" value={form.re.flip_buy_price} onChange={setReNum('flip_buy_price')} />
                <MoneyField id="re_flip_renovation" label="Presupuesto de reforma (USD)" value={form.re.flip_renovation} onChange={setReNum('flip_renovation')} />
                <MoneyField id="re_flip_months" label="Horizonte (meses)" value={form.re.flip_months} onChange={setReNum('flip_months')} />
                <MoneyField id="re_flip_sale" label="Venta objetivo (USD)" value={form.re.flip_target_sale} onChange={setReNum('flip_target_sale')} />
              </div>
            )}
            <div className="rounded-card border border-line bg-white p-4">
              <p className="text-[13px] font-semibold text-petrol">Diseño del token</p>
              <p className="mt-0.5 text-[12px] text-muted">Así distribuimos la propiedad y los ingresos entre inversionistas.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="re_token_type" label="Tipo de token">
                <Select aria-invalid={fieldErrors['re_token_type'] ? 'true' : undefined} id="re_token_type" value={form.re.token_type} onChange={setRe('token_type')}>
                  <option value="">Elige el tipo</option>
                  {TOKEN_TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </Select>
              </Field>{errLine('re_token_type')}
              <Field id="re_chain" label="Red">
                <Select aria-invalid={fieldErrors['re_chain'] ? 'true' : undefined} id="re_chain" value={form.re.chain} onChange={setRe('chain')}>
                  <option value="">Elige la red</option>
                  {CHAINS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Select>
              </Field>{errLine('re_chain')}
              <Field id="re_distribution" label="Distribución de renta">
                <Select aria-invalid={fieldErrors['re_distribution'] ? 'true' : undefined} id="re_distribution" value={form.re.distribution} onChange={setRe('distribution')}>
                  <option value="">Elige la frecuencia</option>
                  {DISTRIBUTIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </Select>
              </Field>{errLine('re_distribution')}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <MoneyField id="re_num_tokens" label="Número de tokens" value={form.re.num_tokens} onChange={setReNum('num_tokens')} />
              <MoneyField id="re_token_price" label="Precio por token (USD)" value={form.re.token_price} onChange={setReNum('token_price')} />
              <MoneyField id="re_min_investment" label="Inversión mínima (USD)" value={form.re.min_investment} onChange={setReNum('min_investment')} />
            </div>
            {!reCheck.ok && <Notice tone="warning">{reCheck.message}</Notice>}
          </div>
        )}

        {!isRE && step === 2 && (
          <div className="grid gap-5">
            <div className="rounded-card border border-line bg-white p-4">
              <p className="text-[13px] font-semibold text-petrol">Modelo financiero del negocio</p>
              <p className="mt-0.5 text-[12px] text-muted">Datos verificables para analizar el negocio como lo haría un fondo: métricas, runway y uso de fondos.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="fin_stage" label="Etapa del negocio">
                <Select aria-invalid={fieldErrors['fin_stage'] ? 'true' : undefined} id="fin_stage" value={form.fin.stage} onChange={setFin('stage')}>
                  <option value="">Elige la etapa</option>
                  {STAGES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </Select>
              </Field>{errLine('fin_stage')}
              <Field id="fin_model" label="Modelo de negocio">
                <Select aria-invalid={fieldErrors['fin_model'] ? 'true' : undefined} id="fin_model" value={form.fin.business_model} onChange={setFin('business_model')}>
                  <option value="">Elige el modelo</option>
                  {BUSINESS_MODELS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </Select>
              </Field>{errLine('fin_model')}
            </div>
            <Field id="fin_plan" label="Business plan (problema, solución, cliente y monetización)" hint="Mínimo 60 caracteres. Nos interesa el razonamiento, no el pitch.">
              <textarea aria-invalid={fieldErrors['fin_plan'] ? 'true' : undefined} id="fin_plan" rows={4} value={form.fin.plan_summary} onChange={setFin('plan_summary')} maxLength={3000}
                className="w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-petrol" />
              <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[12px]">
                <span className={form.fin.plan_summary.trim().length < 60 ? 'font-semibold text-[#b3261e]' : 'text-muted'}>
                  {form.fin.plan_summary.trim().length} caracteres · mínimo 60
                </span>
                <span className="tabular-nums text-muted">máximo 3.000</span>
              </div>
            </Field>{errLine('fin_plan')}
            <div className="grid gap-4 sm:grid-cols-4">
              <MoneyField id="fin_mrr" label="MRR (USD/mes)" value={form.fin.mrr} onChange={setFinNum('mrr')} />
              <MoneyField id="fin_growth" label="Crecimiento mensual (%)" value={form.fin.growth_mom} onChange={setFinNum('growth_mom')} />
              <MoneyField id="fin_customers" label="Clientes de pago" value={form.fin.customers} onChange={setFinNum('customers')} />
              <MoneyField id="fin_churn" label="Churn mensual (%)" value={form.fin.churn} onChange={setFinNum('churn')} />
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <MoneyField id="fin_cash" label="Caja disponible (USD)" value={form.fin.cash} onChange={setFinNum('cash')} />
              <MoneyField id="fin_burn" label="Burn mensual (USD)" value={form.fin.burn} onChange={setFinNum('burn')} />
              <MoneyField id="fin_margin" label="Margen bruto (%)" value={form.fin.gross_margin} onChange={setFinNum('gross_margin')} />
              <MoneyField id="fin_cac" label="CAC (USD)" value={form.fin.cac} onChange={setFinNum('cac')} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <MoneyField id="fin_ltv" label="LTV (USD)" value={form.fin.ltv} onChange={setFinNum('ltv')} />
              <div className="rounded-card border border-line bg-white p-4 text-[13px]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">Lectura rápida</p>
                <p className="mt-1 text-petrol">ARR: <b>{usd(arr * 100)}</b></p>
                <p className="mt-0.5 text-petrol">ARPU: <b>{arpu !== null ? usd(arpu * 100) : '—'}</b></p>
                <p className={`mt-0.5 ${runway !== null && runway < 9 ? 'font-semibold text-warning' : 'text-petrol'}`}>
                  Runway: <b>{runway !== null ? `${runway} meses` : '—'}</b>
                </p>
                <p className="mt-0.5 text-petrol">LTV/CAC: <b>{ltcac !== null ? `${ltcac}x` : '—'}</b></p>
              </div>
            </div>
            {runway !== null && (
              <div className="rounded-card border border-line bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[13px] font-semibold text-petrol">Runway: {runway} meses</p>
                  <p className={`text-[12px] font-semibold ${runway >= 12 ? 'text-accent' : runway >= 9 ? 'text-warning' : 'text-[#b3261e]'}`}>
                    {runway >= 12 ? 'Suficiente para un fondo' : runway >= 9 ? 'Justo: apunta a 12–18 meses' : 'Corto para un fondo'}
                  </p>
                </div>
                <div className="relative mt-3">
                  <div className="flex h-3 overflow-hidden rounded-full">
                    <span className="block bg-[#f3c7c2]" style={{ width: '50%' }} />
                    <span className="block bg-warning/40" style={{ width: '16.6%' }} />
                    <span className="block flex-1 bg-lime" />
                  </div>
                  <span className="absolute top-[-4px] h-5 w-[3px] rounded-full bg-petrol" style={{ left: `${Math.min(100, (runway / 18) * 100)}%` }} />
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] font-medium text-muted">
                  <span>0</span><span>9 meses</span><span>12 meses</span><span>18 meses</span>
                </div>
                <p className="mt-2 text-[12px] text-soft">
                  {runway >= 12
                    ? 'Cumples la referencia de 12–18 meses de operación que suele pedir un fondo.'
                    : runway >= 9
                      ? 'Estás cerca: muchos fondos piden 12–18 meses. Muestra el hito con el que llegas a ese rango.'
                      : `La caja alcanza para ${runway} meses. Para un fondo conviene mostrar cómo llegas a 12–18 meses o el siguiente hito de ingresos.`}
                </p>
              </div>
            )}
            <Field id="fin_use" label="Uso de fondos" hint="Mínimo 40 caracteres: contratación, producto, marketing, expansión.">
              <textarea aria-invalid={fieldErrors['fin_use'] ? 'true' : undefined} id="fin_use" rows={3} value={form.fin.use_of_funds} onChange={setFin('use_of_funds')} maxLength={2000}
                className="w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-petrol" />
            </Field>{errLine('fin_use')}
            <Field id="fin_projection" label="Proyección 12–24 meses (opcional)" hint="Hitos de ingresos, clientes y contrataciones.">
              <textarea aria-invalid={fieldErrors['fin_projection'] ? 'true' : undefined} id="fin_projection" rows={3} value={form.fin.projection} onChange={setFin('projection')} maxLength={2000}
                className="w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-petrol" />
            </Field>{errLine('fin_projection')}
            {!finSkipped && !finCheck.ok && <Notice tone="warning">{finCheck.message}</Notice>}
            {finSkipped ? (
              <div className="rounded-card border border-line bg-white p-4">
                <p className="text-[13px] font-semibold text-petrol">Modelo financiero omitido</p>
                <p className="mt-1 text-[12px] text-soft">Lo revisaremos en privado con tu equipo o cuando lo tengas listo, antes de subir el proyecto manualmente.</p>
                <button type="button" onClick={() => setFinSkipped(false)}
                  className="mt-2 text-[12px] font-semibold text-accent underline">Completar el modelo ahora</button>
              </div>
            ) : (
              <button type="button" onClick={() => { setFinSkipped(true); setFieldErrors({}); }}
                className="w-full rounded-xl border-2 border-line-strong bg-white px-5 py-5 text-left transition hover:border-petrol">
                <span className="block text-[15px] font-semibold text-petrol">Omitir esta información</span>
                <span className="mt-1 block text-[12px] font-normal text-muted">
                  Si todavía no tienes claro el modelo financiero, puedes omitirlo. Parte de esta información se presenta en privado o más adelante con el equipo.
                </span>
              </button>
            )}
          </div>
        )}

        {step === 3 && (
          <div id="documents" className="grid gap-4">
            <div>
              <h2 className="text-[15px] font-semibold text-petrol">Documentación profesional</h2>
              <p className="mt-1 text-[13px] text-muted">
                {isRE
                  ? 'Sube la documentación que respalda el inmueble y su tokenización. Se guarda cifrada.'
                  : 'Adjunta el business plan y las proyecciones (recomendado). Un analista también puede solicitarlos después.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-white px-3 py-2 text-[12px]">
              <span className="font-semibold text-petrol">{uploadedCount} de {docList.length} documentos adjuntos</span>
              <span className={missingDocs.length ? 'text-warning' : 'text-accent'}>
                {missingDocs.length ? 'KYC/KYB obligatorio' : 'Ya puedes continuar'}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-inset">
              <span className="block h-full rounded-full bg-lime transition-all" style={{ width: `${docList.length ? (uploadedCount / docList.length) * 100 : 0}%` }} />
            </div>
            {['Legal', 'Técnico', 'Financiero', 'Tokenización', 'Business plan'].filter((g) => docList.some((d) => d.group === g)).map((group) => (
              <div key={group}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{group}</p>
                <div className="mt-2 grid gap-2">
                  {docList.filter((d) => d.group === group).map((doc) => (
                    <div key={doc.id} id={`doc_${doc.id}`} className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 ${missingDocs.some((m) => m.id === doc.id) ? 'border-warning bg-warning-soft' : 'border-line bg-white'}`}>
                      <div>
                        <p className="text-[13px] font-medium text-petrol">
                          {doc.name} {doc.required && <span className="ml-1 rounded bg-warning-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase text-warning">Obligatorio</span>}
                        </p>
                        <p className="text-[11px] text-muted">PDF, JPG, PNG o WebP · máx. 10 MB</p>
                        {missingDocs.some((m) => m.id === doc.id) && <p className="text-[11px] font-semibold text-warning">Falta adjuntar este documento.</p>}
                      </div>
                      {docs[doc.id] ? (
                        <span className="rounded-full bg-inset px-3 py-1 text-[12px] font-semibold text-accent">Subido ✓</span>
                      ) : skippedDocs[doc.id] ? (
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-inset px-3 py-1 text-[12px] font-semibold text-muted">Omitido</span>
                          <label className="cursor-pointer text-[12px] font-semibold text-accent underline">
                            Adjuntar
                            <input type="file" className="sr-only" accept={DOC_TYPES} onChange={(e) => uploadDoc(doc.id, e.target.files?.[0])} />
                          </label>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <label className="cursor-pointer rounded-lg border border-line-strong px-3 py-1.5 text-[12px] font-semibold text-petrol hover:border-petrol">
                            {uploading === doc.id ? 'Subiendo…' : 'Adjuntar'}
                            <input type="file" className="sr-only" accept={DOC_TYPES} onChange={(e) => uploadDoc(doc.id, e.target.files?.[0])} />
                          </label>
                          {!doc.required && (
                            <button type="button" onClick={() => setSkippedDocs((d) => ({ ...d, [doc.id]: true }))}
                              className="text-[12px] font-medium text-muted underline hover:text-petrol">Omitir</button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {missingDocs.length > 0 && <Notice tone="warning">Solo necesitamos el documento KYC/KYB. Los demás se pueden subir después o presentarse en privado.</Notice>}
            {pendingOptional.length > 0 && (
              <button type="button"
                onClick={() => setSkippedDocs((d) => {
                  const next = { ...d };
                  pendingOptional.forEach((x) => { next[x.id] = true; });
                  return next;
                })}
                className="w-full rounded-xl border-2 border-line-strong bg-white px-5 py-4 text-left transition hover:border-petrol">
                <span className="block text-[14px] font-semibold text-petrol">Omitir el resto de documentos</span>
                <span className="mt-0.5 block text-[12px] font-normal text-muted">
                  Sube el KYC/KYB ahora y el resto cuando lo tengas. Un analista los solicitará en privado.
                </span>
              </button>
            )}
          </div>
        )}

        {step === 4 && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label={<>Nombre y apellido <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['name'] ? 'true' : undefined} id="name" value={form.name} onChange={set('name')} autoComplete="name" /></Field>{errLine('name')}
              <Field id="email" label={<>Email <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['email'] ? 'true' : undefined} id="email" type="email" value={form.email} onChange={set('email')} placeholder="tu@empresa.com" autoComplete="email" /></Field>{errLine('email')}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label={<>Teléfono / WhatsApp <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['phone'] ? 'true' : undefined} id="phone" value={form.phone} onChange={set('phone')} placeholder="+57 300 123 4567" autoComplete="tel" /></Field>{errLine('phone')}
              <Field id="company" label={<>Empresa <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['company'] ? 'true' : undefined} id="company" value={form.company} onChange={set('company')} /></Field>{errLine('company')}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="taxid" label={<>Identificación fiscal <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['taxid'] ? 'true' : undefined} id="taxid" value={form.taxid} onChange={set('taxid')} placeholder="NIT / RUT / VAT" /></Field>{errLine('taxid')}
              <Field id="city" label={<>Ciudad <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['city'] ? 'true' : undefined} id="city" value={form.city} onChange={set('city')} autoComplete="address-level2" /></Field>{errLine('city')}
            </div>
            <Field id="legal" label={<>Representante legal <span className="text-warning">*</span></>}><Input aria-invalid={fieldErrors['legal'] ? 'true' : undefined} id="legal" value={form.legal} onChange={set('legal')} placeholder="Nombre completo" /></Field>{errLine('legal')}
            <div className="rounded-card border border-line bg-white p-4">
              <p className="text-[13px] font-semibold text-petrol">Representante legal</p>
              <p className="mt-0.5 text-[12px] text-muted">Datos de la persona que firma en nombre de la empresa.</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field id="rep_document" label="Documento del representante *"><Input aria-invalid={fieldErrors['rep_document'] ? 'true' : undefined} id="rep_document" value={form.representative.document} onChange={setRep('document')} placeholder="Cédula / pasaporte" /></Field>{errLine('rep_document')}
                <Field id="rep_nationality" label="Nacionalidad *"><Input aria-invalid={fieldErrors['rep_nationality'] ? 'true' : undefined} id="rep_nationality" value={form.representative.nationality} onChange={setRep('nationality')} placeholder="Colombiana" /></Field>{errLine('rep_nationality')}
                <Field id="rep_role" label="Cargo"><Input id="rep_role" value={form.representative.role} onChange={setRep('role')} placeholder="Representante legal" /></Field>
                <Field id="rep_email" label="Email del representante (opcional)"><Input id="rep_email" type="email" value={form.representative.email} onChange={setRep('email')} placeholder="representante@empresa.com" /></Field>
              </div>
            </div>

            <div className="rounded-card border border-[#cfdcd9] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[13px] font-semibold text-petrol">UBOs · beneficiarios finales</p>
                  <p className="mt-0.5 text-[12px] text-muted">Personas con participación o control. Deben sumar 100 %.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={setUboSoleOwner} className="rounded-full border border-line-strong px-3 py-1.5 text-[12px] font-semibold text-petrol hover:border-petrol">Soy el propietario único (100 %)</button>
                  <button type="button" onClick={addUbo} className="rounded-full bg-petrol px-3 py-1.5 text-[12px] font-semibold text-white">+ Añadir UBO</button>
                </div>
              </div>
              {form.ubos.length === 0 ? (
                <p className="mt-3 rounded-lg bg-inset p-3 text-[12px] text-muted">Aún no hay UBOs. Usa “Añadir UBO” o el botón de propietario único.</p>
              ) : (
                <div className="mt-3 grid gap-3">
                  {form.ubos.map((u, i) => (
                    <div key={i} className="rounded-lg border border-line p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[12px] font-semibold text-petrol">UBO {i + 1}</p>
                        <button type="button" onClick={() => removeUbo(i)} className="text-[12px] font-semibold text-danger underline">Quitar</button>
                      </div>
                      <div className="mt-2 grid gap-3 sm:grid-cols-2">
                        <Input value={u.name} onChange={(e) => updateUbo(i, 'name', e.target.value)} placeholder="Nombre completo" aria-label="Nombre del UBO" />
                        <Input value={u.document} onChange={(e) => updateUbo(i, 'document', e.target.value)} placeholder="Documento" aria-label="Documento del UBO" />
                        <Input value={u.nationality} onChange={(e) => updateUbo(i, 'nationality', e.target.value)} placeholder="Nacionalidad" aria-label="Nacionalidad del UBO" />
                        <Input value={u.ownership} onChange={(e) => updateUbo(i, 'ownership', e.target.value.replace(/[^\d.]/g, ''))} placeholder="Participación %" inputMode="decimal" aria-label="Participación del UBO" />
                      </div>
                      <label className="mt-2 flex items-center gap-2 text-[12px] text-soft">
                        <input type="checkbox" checked={u.pep} onChange={(e) => updateUbo(i, 'pep', e.target.checked)} /> Persona expuesta políticamente (PEP)
                      </label>
                    </div>
                  ))}
                  <p className={`text-[12px] font-semibold ${Math.abs(uboSum - 100) <= 1 ? 'text-accent' : 'text-warning'}`}>Participación total: {uboSum} %</p>
                </div>
              )}
              {errLine('ubos')}
            </div>

            <label id="consent" className={`flex items-start gap-3 rounded-lg border p-3 text-[13px] text-soft ${fieldErrors.consent ? 'border-warning bg-warning-soft' : 'border-line'}`}>
              <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-4 w-4 accent-[#103d40]" />
              <span>Acepto que inkuby me contacte por email o WhatsApp sobre esta solicitud y los siguientes pasos.</span>
            </label>
          </>
        )}

        {step === steps.length - 1 && (
          <div>
            <h2 className="text-[16px] font-semibold text-petrol">Plan y pago</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-card border border-line bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">Capital objetivo (hard cap)</p>
                <p className="mt-1 text-[22px] font-semibold tabular-nums text-petrol">${Number(digits(form.hardcap) || 0).toLocaleString('en-US')}</p>
              </div>
              <div className="rounded-card border border-petrol bg-petrol p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a9c1bd]">Valor a pagar</p>
                <p className="mt-1 text-[22px] font-semibold tabular-nums text-white">{feeInfo ? usd(feeInfo.fee_cents) : 'A medida'}</p>
                <p className="text-[12px] text-[#c6d5d2]">{feeInfo ? `Plan ${feeInfo.tier.name} · pago único neto` : 'Elige o calcula tu plan'}</p>
              </div>
            </div>
            {chosenPlan && (
              <div className="mt-3 rounded-card border border-line bg-white p-4 text-[13px] text-soft">
                <p><b className="text-petrol">Plan seleccionado:</b> {chosenPlan.name} · {usd(chosenPlan.fee_cents)} netos · capital objetivo {usdBand(chosenPlan)}</p>
                <p className="mt-1">Cobramos este fee neto. Los fees de éxito y comisiones se descuentan después, del desembolso efectivo.</p>
                <a href="#costos" className="mt-2 inline-block text-[12px] font-semibold text-accent underline">Cambiar plan</a>
              </div>
            )}
            {planMismatch && (
              <div className="mt-3">
                <Notice tone="warning">
                  Tu hard cap está en el rango de <b>{autoTier?.name}</b>, pero elegiste <b>{chosenPlan?.name}</b>.
                  Ajusta el hard cap o elige el plan sugerido para que el fee corresponda a tu capital.
                </Notice>
              </div>
            )}
            {isRE ? (
              <div className="mt-3 rounded-card border border-line bg-white p-4 text-[13px] text-soft">
                <p><b className="text-petrol">Token:</b> {TOKEN_TYPES.find((t) => t.id === form.re.token_type)?.name || '—'} · {CHAINS.find((c) => c.id === form.re.chain)?.name || '—'}</p>
                <p className="mt-1"><b className="text-petrol">Documentos adjuntos:</b> {Object.keys(docs).length}</p>
              </div>
            ) : (
              <div className="mt-3 rounded-card border border-line bg-white p-4 text-[13px] text-soft">
                <p><b className="text-petrol">Modelo financiero:</b> {finSkipped ? 'se compartirá en privado con el equipo' : 'completado en el formulario'}</p>
                <p className="mt-1"><b className="text-petrol">Documentos adjuntos:</b> {Object.keys(docs).length}</p>
              </div>
            )}
            <div className="mt-3 rounded-card border border-line bg-white p-4 text-[12px] text-soft">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">Datos de facturación</p>
              <p className="mt-1"><b className="text-petrol">{BILLING.company}</b> · NIT {BILLING.nit}-{BILLING.dv}</p>
              <p>{BILLING.address} · {BILLING.city}, {BILLING.department}, {BILLING.country}</p>
              <p className="mt-1 text-muted">Al confirmarse el pago enviamos el comprobante profesional a tu email.</p>
            </div>
            {!feeInfo && <div className="mt-3"><Notice tone="warning">Tu hard cap está fuera de $1M–$20M. Escríbenos y evaluamos tu caso a medida.</Notice></div>}
            {feeInfo && (
              <div className="mt-4 rounded-card border border-line bg-white p-4 text-[13px] text-soft">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">Concepto del pago</p>
                <p className="mt-1 font-semibold text-petrol">Fee de ingreso · Plan {feeInfo.tier.name}</p>
                <p className="mt-0.5">Evaluación del proyecto, informe de validación, tokenización en {isRE ? 'la red elegida' : 'Ethereum o Bitcoin Lightning'}, campañas de difusión y 60 días de visibilidad destacada.</p>
                <dl className="mt-3 divide-y divide-line">
                  <div className="flex items-center justify-between py-1.5"><dt>Plan {feeInfo.tier.name} (fee neto)</dt><dd className="font-semibold text-petrol">{usd(feeInfo.fee_cents)}</dd></div>
                  <div className="flex items-center justify-between py-1.5"><dt>Fee de éxito / comisiones</dt><dd className="text-petrol">$0 hoy · se descuentan del desembolso</dd></div>
                  <div className="flex items-center justify-between py-1.5"><dt>Comisión de NOWPayments</dt><dd className="text-petrol">La asume inkuby; no se suma a tu plan</dd></div>
                  <div className="flex items-center justify-between py-1.5"><dt>Comisión de red (gas/Lightning)</dt><dd className="text-petrol">La muestra la pasarela al elegir la criptomoneda</dd></div>
                  <div className="flex items-center justify-between py-2"><dt className="font-semibold text-petrol">Total a pagar ahora</dt><dd className="font-sans text-[18px] font-semibold text-petrol">{usd(feeInfo.fee_cents)}</dd></div>
                </dl>
              </div>
            )}
            <label id="pay-ack" className={`mt-3 flex items-start gap-3 rounded-lg border p-3 text-[13px] text-soft ${fieldErrors.payack ? 'border-warning bg-warning-soft' : 'border-line'}`}>
              <input type="checkbox" checked={payAck} onChange={(e) => setPayAck(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#103d40]" />
              <span>Entiendo que pago el fee neto de {feeInfo ? usd(feeInfo.fee_cents) : 'mi plan'} y que la pasarela puede mostrar comisiones de red al elegir la criptomoneda.</span>
            </label>
            <p className="mt-3 text-[12px] text-muted">Al continuar abrimos la factura de NOWPayments con ese concepto e importe exacto.</p>
          </div>
        )}

        {error && <p className="rounded-lg bg-warning-soft p-3 text-[13px] font-medium text-warning" role="alert">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="button" variant="ghost" onClick={() => { setFieldErrors({}); setStep((s) => Math.max(0, s - 1)); }} disabled={step === 0 || busy}>Atrás</Button>
          {step < steps.length - 1 ? (
            <Button type="button" onClick={next}>Continuar</Button>
          ) : (
            <Button type="button" variant="accent" onClick={pay} disabled={busy || !feeInfo || !payAck}>{busy ? 'Abriendo pago…' : `Pagar ${feeInfo ? usd(feeInfo.fee_cents) : ''}`}</Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function PaymentStatus({ id, onReset }) {
  const [status, setStatus] = useState('pending');
  const [tries, setTries] = useState(0);

  useEffect(() => {
    let alive = true;
    async function poll() {
      try {
        const res = await fetch(`/api/listing/status?id=${id}`);
        const data = await res.json().catch(() => null);
        if (alive && data?.ok) setStatus(data.status);
      } catch {}
      if (alive) setTries((t) => t + 1);
    }
    poll();
    const timer = setInterval(() => { if (tries < 60) poll(); }, 6000);
    return () => { alive = false; clearInterval(timer); };
  }, [id, tries]);

  const copy = {
    paid: ['Pago confirmado', 'Tu solicitud quedó registrada. El equipo revisará el proyecto y te escribirá con los siguientes pasos.'],
    confirming: ['Confirmando en la red', 'La transacción está en la blockchain. Esto puede tardar unos minutos.'],
    partially_paid: ['Pago parcial', 'Recibimos menos del importe. Escríbenos para completar el pago.'],
    failed: ['Pago no completado', 'La factura expiró o no se completó. Puedes iniciar una nueva solicitud.'],
    pending: ['Esperando tu pago', 'Abrimos la factura de NOWPayments. Cuando el pago se confirme, esta página se actualiza sola.'],
  }[status] || ['Esperando confirmación', 'Estamos revisando el estado de tu pago.'];

  return (
    <Card className="p-6 sm:p-8">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Solicitud <span className="font-mono text-[11px]">{id.slice(0, 8)}</span></p>
      <h2 className="mt-2 font-sans text-2xl font-semibold text-petrol">{copy[0]}</h2>
      <p className="mt-2 text-sm text-muted">{copy[1]}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button variant="ghost" onClick={onReset}>Nueva solicitud</Button>
      </div>
      {status === 'paid' && <Notice tone="success">Pago recibido. Te contactamos en 24–48 h.</Notice>}
    </Card>
  );
}
