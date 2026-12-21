import RegistrationForm from '@/components/portal/RegistrationForm';

export const metadata = {
  title: 'Registro de personas y empresas · inkuby',
  description: 'Regístrate como persona, empresa, colegio, clínica u ONG con tus datos internacionales y tu contacto de WhatsApp y Telegram.',
};

export default function Registro() {
  return (
    <main className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Empieza en 3 pasos</p>
            <h1 className="mt-3 font-sans text-4xl font-semibold leading-[1.08] tracking-tight text-petrol">
              Tu cuenta, con los datos que importan.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-soft">
              Registrar personas, empresas, colegios, clínicas y ONG con datos internacionales nos permite verificar identidad, cumplir con KYC/KYB y contactarte por el canal que prefieras.
            </p>
            <ul className="mt-6 grid list-none gap-3 pl-0">
              {[
                ['Datos de persona o institución', 'Documento de identidad o identificación fiscal, dirección y ciudad.'],
                ['Contacto directo', 'Correo, WhatsApp y Telegram para responderte rápido.'],
                ['Sin compromiso', 'Registrarte no te obliga a invertir ni a presentar un proyecto.'],
              ].map(([title, desc]) => (
                <li key={title} className="rounded-card border border-line bg-white p-4">
                  <p className="text-[14px] font-semibold text-petrol">{title}</p>
                  <p className="mt-1 text-[13px] text-muted">{desc}</p>
                </li>
              ))}
            </ul>
          </div>
          <RegistrationForm />
        </div>
      </div>
    </main>
  );
}
