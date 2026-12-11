import { Card } from './ui';

export default function UploadZone({ kind, label, accept, hint, busy, progress, onFile }) {
  return (
    <Card as="label" className={`flex cursor-pointer flex-wrap items-center justify-between gap-3 p-4 transition hover:border-line-strong ${busy ? 'opacity-70' : ''}`}>
      <div>
        <p className="text-[15px] font-semibold text-petrol">{label}</p>
        <p className="text-[13px] text-muted">{hint}</p>
      </div>
      <span className="rounded-full bg-inset px-4 py-2 text-[13px] font-semibold text-petrol">
        {busy ? `Subiendo ${progress}%` : 'Elegir archivo'}
      </span>
      <input
        type="file"
        accept={accept}
        className="hidden"
        disabled={busy}
        onChange={(e) => {
          const file = e.target.files && e.target.files[0];
          e.target.value = '';
          if (file) onFile(kind, file);
        }}
      />
    </Card>
  );
}
