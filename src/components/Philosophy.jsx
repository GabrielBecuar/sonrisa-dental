
import { HeartHandshake, Microscope, UserRoundCheck } from 'lucide-react';

const values = [
  {
    icon: HeartHandshake,
    title: 'Atención cercana',
    description:
      'Te acompañamos y resolvemos tus dudas durante el proceso.',
  },
  {
    icon: Microscope,
    title: 'Enfoque personalizado',
    description:
      'Cada plan de tratamiento parte de una valoración individual.',
  },
  {
    icon: UserRoundCheck,
    title: 'Seguimiento continuo',
    description:
      'Damos importancia a cada etapa de tu tratamiento.',
  },
];

export default function Philosophy() {
  return (
    <section className="philosophy">
      <div className="philosophy-inner">
        <span className="eyebrow">03 — NUESTRA FILOSOFÍA</span>
        <h2>
          Tu bienestar es parte de
          <em> cada decisión.</em>
        </h2>
        <p className="philosophy-intro">
          Una buena experiencia comienza desde tu primera visita.
        </p>

        <div className="values-grid">
          {values.map(({ icon: Icon, title, description }) => (
            <article className="value-card" key={title}>
              <Icon size={30} strokeWidth={1.4} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
