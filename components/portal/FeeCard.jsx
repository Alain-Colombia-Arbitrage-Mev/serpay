import { Card, Button } from './ui';

export default function FeeCard({ fee, hasBrochure, disabled, onPay, notice, error }) {
  return (
    <Card className="mt-8 p-6">
      <h2 className="text-lg font-semibold text-petrol">Listing fee</h2>
      <p className="mt-1 text-sm text-muted">
        US${fee.toLocaleString('de-DE')} en cripto con NOWPayments. Al confirmarse, el proyecto pasa a revisión para publicarse en el catálogo.
      </p>
      <Button variant="accent" size="lg" className="mt-4" onClick={onPay} disabled={!hasBrochure || disabled}>
        Pagar con NOWPayments
      </Button>
      {!hasBrochure && <p className="mt-2 text-[13px] text-muted">Sube primero el brochure en PDF: es lo que revisa el equipo antes de publicar.</p>}
      {notice && <p className="mt-3 text-sm text-accent">{notice}</p>}
      {error && <p className="mt-3 text-sm text-danger">{error}</p>}
    </Card>
  );
}
