import { fileUrl } from '@/lib/portal';

export default function FileList({ files }) {
  if (!files || files.length === 0) return null;
  return (
    <ul className="mt-4 grid list-none gap-2 pl-0">
      {files.map((f) => (
        <li key={f.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white px-4 py-3 text-sm">
          <span className="truncate">
            <b className="font-semibold text-petrol">{f.kind}</b> · {f.name}
          </span>
          <a className="font-semibold text-accent" href={fileUrl(f.id)} target="_blank" rel="noopener">Abrir ↗</a>
        </li>
      ))}
    </ul>
  );
}
