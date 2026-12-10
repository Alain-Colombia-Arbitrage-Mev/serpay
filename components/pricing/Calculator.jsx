'use client';

import { usd, usdCompact, MIN_CAPITAL_CENTS, MAX_CAPITAL_CENTS } from '@/lib/pricing-math';

const fmtInput = (cents) => Math.round(Number(cents) / 100).toLocaleString('en-US');
const parseInput = (value) => Math.round(Number(String(value).replace(/[^\d]/g, '') || 0) * 100);

const fmtPct = (bps) => `${(Number(bps) / 100).toFixed(2)} %`;

function Row({ label, value, hint, strong, pending }) {
  return (
    <div className={`flex items-baseline justify-between gap-3 py-2 ${strong ? 'border-t border-line pt-3' : ''}`}>
      <span className="text-[13px] text-muted" title={hint}>{label}</span>
      <span className={`text-right text-[15px] tabular-nums ${strong ? 'font-sans text-[19px] font-semibold text-petrol' : 'font-medium text-petrol'}`}>
        {pending ? <span className="text-[13px] font-medium text-warning">Por determinar</span> : value}
      </span>
    </div>
  );
}

// El cuerpo real del simulador vive en el componente de la página para compartir estado.
export function Simulator({ pricing, result, categoryId, setCategoryId, targetCents, setTargetCents, expectedCents, setExpectedCents, feeFromCapital, setFeeFromCapital }) {
  const tier = result.tier;
  const selectedTier = tier ? pricing.tiers.find((t) => t.id === tier.id) || null : null;
  const pct = result.commission_bps;
  const pending = result.pending;

  const commissionPct = pct === null || pct === undefined ? 'Por determinar' : fmtPct(pct);
  const targetPct = ((targetCents - MIN_CAPITAL_CENTS) / (MAX_CAPITAL_CENTS - MIN_CAPITAL_CENTS)) * 100;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-card border border-line bg-white p-6">
        <h3 className="text-[15px] font-semibold text-petrol">Project Economics Simulator</h3>

        <div className="mt-5">
          <label htmlFor="target" className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Capital objetivo</label>
          <div className="mt-2 flex items-center gap-3">
            <input
              id="target"
              type="text"
              inputMode="numeric"
              value={fmtInput(targetCents)}
              onChange={(e) => {
                const next = Math.max(MIN_CAPITAL_CENTS, Math.min(MAX_CAPITAL_CENTS, parseInput(e.target.value) || MIN_CAPITAL_CENTS));
                setTargetCents(next);
                if (expectedCents > next) setExpectedCents(next);
              }}
              className="h-12 w-full rounded-lg border border-line px-4 font-sans text-[17px] font-semibold tabular-nums text-petrol outline-none focus:border-petrol"
            />
            <span className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">USD</span>
          </div>
          <input
            type="range"
            aria-label="Capital objetivo"
            min={MIN_CAPITAL_CENTS}
            max={MAX_CAPITAL_CENTS}
            step={10_000_000}
            value={targetCents}
            onChange={(e) => {
              const next = Number(e.target.value);
              setTargetCents(next);
              if (expectedCents > next) setExpectedCents(next);
            }}
            className="mt-4 w-full accent-[#103d40]"
            style={{ accentColor: '#103d40' }}
          />
          <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted">
            <span>{usdCompact(MIN_CAPITAL_CENTS)}</span>
            <span>{usdCompact(MAX_CAPITAL_CENTS)}</span>
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="expected" className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Capital estimado a levantar</label>
          <input
            id="expected"
            type="text"
            inputMode="numeric"
            value={fmtInput(expectedCents)}
            onChange={(e) => setExpectedCents(Math.max(0, Math.min(targetCents, parseInput(e.target.value))))}
            className="mt-2 h-12 w-full rounded-lg border border-line px-4 font-sans text-[17px] font-semibold tabular-nums text-petrol outline-none focus:border-petrol"
          />
        </div>

        <div className="mt-5">
          <label htmlFor="sim-category" className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Tipo de proyecto</label>
          <select
            id="sim-category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 text-[14px] font-medium text-petrol outline-none focus:border-petrol"
          >
            {pricing.categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {pricing.tiers.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTargetCents(Math.max(Number(t.min_cents), Math.min(Number(t.max_cents || MAX_CAPITAL_CENTS) - 1, targetCents)))}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition ${
                tier && tier.id === t.id ? 'border-petrol bg-petrol text-white' : 'border-line bg-white text-muted hover:border-petrol'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <label className="mt-6 flex items-start gap-3 rounded-lg border border-line p-3 text-[13px] text-soft">
          <input
            type="checkbox"
            checked={feeFromCapital}
            onChange={(e) => setFeeFromCapital(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#103d40]"
          />
          <span>Descontar el fee de ingreso del capital levantado (si no, se paga por anticipado).</span>
        </label>

        <p className="mt-4 text-[12px] leading-relaxed text-muted">
          La comisión se calcula sobre el capital efectivamente levantado. La infraestructura operativa está incluida en el modelo.
        </p>
      </div>

      <div className="rounded-card border border-line bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-petrol">Resumen estimado</h3>
          <span className="rounded-full bg-inset px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
            {selectedTier ? selectedTier.name : 'Sin tramo'}
          </span>
        </div>

        <div className="mt-4">
          <Row label="Capital objetivo" value={usd(result.target_cents)} />
          <Row label="Capital estimado a levantar" value={usd(result.expected_cents)} />
          <Row
            label="Fee de ingreso"
            value={result.fee_cents === null ? '—' : `${usd(result.fee_cents)}${result.fee_from_capital ? ' (descontado)' : ' (anticipado)'}`}
            pending={pending.fee}
          />
          <Row label="Porcentaje de Inkuby" value={commissionPct} pending={pending.commission} hint="Configurable por categoría desde administración." />
          <Row label="Comisión estimada" value={result.commission_cents === null ? '—' : usd(result.commission_cents)} pending={pending.commission} />
          <Row label="Costos operativos incluidos" value="Incluidos" />
          <Row label="Costo total estimado" value={result.total_cost_cents === null ? '—' : usd(result.total_cost_cents)} pending={pending.commission} strong />
          <Row
            label="Capital neto estimado para el proyecto"
            value={result.net_capital_cents === null ? '—' : usd(result.net_capital_cents)}
            pending={pending.commission}
            strong
          />
        </div>

        {pending.commission && (
          <p className="mt-3 rounded-lg bg-warning-soft p-3 text-[12px] font-medium text-warning">
            La comisión de esta categoría está pendiente de aprobación: se mostrará como tarifa personalizada.
          </p>
        )}
        {pending.fee_timing && (
          <p className="mt-2 text-[12px] text-muted">
            El momento de pago del fee de ingreso aún no está definido; la simulación asume la opción marcada arriba.
          </p>
        )}
      </div>
    </div>
  );
}

export function BreakdownBar({ result }) {
  const net = result.net_capital_cents;
  const commission = result.commission_cents || 0;
  const fee = result.fee_from_capital ? result.fee_cents || 0 : 0;
  const base = net === null ? 0 : net + commission + fee;
  const parts = base > 0 ? [
    { id: 'net', label: 'Capital neto para el proyecto', value: net, color: '#103d40' },
    { id: 'commission', label: 'Comisión de Inkuby', value: commission, color: '#ccf36b' },
    ...(fee > 0 ? [{ id: 'fee', label: 'Fee de ingreso descontado', value: fee, color: '#90aaa4' }] : []),
  ] : [];

  return (
    <div className="rounded-card border border-line bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-petrol">Distribución del capital levantado</h3>
        <span className="rounded-full bg-inset px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
          Infraestructura operativa incluida
        </span>
      </div>

      {result.pending && result.pending.commission ? (
        <p className="mt-4 rounded-lg bg-warning-soft p-3 text-[12px] font-medium text-warning">
          La comisión de la categoría seleccionada está pendiente de aprobación. El desglose se mostrará cuando exista una tarifa configurada.
        </p>
      ) : base === 0 ? (
        <p className="mt-4 text-[13px] text-muted">Introduce un capital y una categoría para ver la distribución.</p>
      ) : (
        <>
          <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full" role="img" aria-label="Distribución del capital">
            {parts.map((p) => (
              <span
                key={p.id}
                title={`${p.label}: ${usd(p.value)}`}
                style={{ width: `${(p.value / base) * 100}%`, backgroundColor: p.color }}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>
          <ul className="mt-4 grid list-none gap-2 pl-0 sm:grid-cols-3">
            {parts.map((p) => (
              <li key={p.id} className="flex items-center gap-2 text-[12px] text-soft">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="flex-1">{p.label}</span>
                <b className="tabular-nums text-petrol">{usd(p.value)}</b>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-4 text-[12px] leading-relaxed text-muted">
        Los costos operativos no se descuentan aparte: están incluidos en el modelo. Solo se descuenta el fee de ingreso cuando se elige pagarlo desde el capital.
      </p>
    </div>
  );
}
