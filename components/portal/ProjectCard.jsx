import { money, STATUS_LABEL } from '@/lib/portal';

export default function ProjectCard({ project }) {
  return (
    <a
      href={`/panel/proyecto/${project.id}`}
      className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-white p-5 transition hover:border-line-strong hover:shadow-card"
    >
      <div className="min-w-0">
        <p className="truncate text-[17px] font-semibold text-petrol">{project.title}</p>
        <p className="mt-1 text-sm text-muted">
          {project.sector} · {project.country} · {money(project.soft_cap)} – {money(project.hard_cap)}
        </p>
      </div>
      <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${project.status === 'draft' ? 'bg-inset text-muted' : 'bg-petrol text-white'}`}>
        {STATUS_LABEL[project.status] || project.status}
      </span>
    </a>
  );
}
