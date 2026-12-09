export const metadata = {
  title: 'Panel de proyectos · inkuby',
  description: 'Sube tu proyecto, sus documentos y vídeos, y paga el listing fee con cripto.',
  robots: { index: false, follow: false },
};

export default function PanelLayout({ children }) {
  return (
    <main className="min-h-[70vh] bg-paper">
      <div className="mx-auto w-full max-w-5xl px-6 py-12" id="panel">
        {children}
      </div>
    </main>
  );
}
