import { useEffect, useState } from 'react';
import { X, Smile, Sparkles, Baby, Heart } from 'lucide-react';

const treatments = [
  {
    number: '01',
    icon: Smile,
    title: 'Brackets convencionales',
    description:
      'Una alternativa para corregir la posición dental y mejorar la mordida.',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=85',
    detail:
      'Los brackets convencionales utilizan pequeños aditamentos adheridos a los dientes y un arco que permite realizar movimientos dentales de manera gradual.',
    features: [
      'Sistema fijo para el tratamiento de ortodoncia.',
      'Permite abordar distintos tipos de maloclusión.',
      'Requiere revisiones periódicas y cuidados de higiene.',
    ],
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Brackets estéticos',
    description:
      'Tratamientos de ortodoncia con alternativas visualmente más discretas.',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1100&q=85',
    detail:
      'Los brackets estéticos buscan ofrecer una apariencia más discreta durante el tratamiento. Su indicación depende de las necesidades y características de cada paciente.',
    features: [
      'Alternativa estética a los brackets metálicos.',
      'Se integran visualmente con mayor discreción.',
      'Necesitan cuidados y seguimiento profesional.',
    ],
  },
  {
    number: '03',
    icon: Heart,
    title: 'Alineadores dentales',
    description:
      'Una opción removible y discreta para determinados casos de ortodoncia.',
    image:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85',
    detail:
      'Los alineadores son férulas transparentes y removibles diseñadas para mover los dientes progresivamente. No son adecuados para todos los casos, por lo que requieren una valoración.',
    features: [
      'Apariencia discreta y diseño removible.',
      'Se retiran para comer y realizar la higiene dental.',
      'El resultado depende del uso indicado por el especialista.',
    ],
  },
  {
    number: '04',
    icon: Baby,
    title: 'Ortodoncia infantil',
    description:
      'Evaluación y seguimiento del desarrollo dental desde edades tempranas.',
    image:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85',
    detail:
      'La valoración ortodóntica durante la infancia permite observar el desarrollo de los dientes y de la mordida, e identificar si conviene realizar seguimiento o algún tratamiento.',
    features: [
      'Seguimiento del crecimiento dental y maxilar.',
      'Detección temprana de posibles alteraciones.',
      'Plan de atención de acuerdo con la etapa de desarrollo.',
    ],
  },
];

export default function Treatments() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section className="section treatments" id="tratamientos">
      <div className="section-heading">
        <div>
          <span className="eyebrow">02 — LO QUE HACEMOS</span>
          <h2>
            Tratamientos pensados
            <em> para ti.</em>
          </h2>
        </div>
        <p>
          Cada sonrisa es diferente. Descubre algunas de las alternativas
          que podemos ofrecerte.
        </p>
      </div>

      <div className="treatment-grid">
        {treatments.map(({ number, icon: Icon, title, description }, index) => (
          <button
            type="button"
            className="treatment-card"
            key={number}
            onClick={() => setSelected(treatments[index])}
            aria-label={`Ver información sobre ${title}`}
          >
            <div className="treatment-top">
              <span>{number}</span>
              <Icon size={28} strokeWidth={1.4} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            {/* <span className="treatment-hint">Conocer tratamiento</span> */}
          </button>
        ))}
      </div>
      <p className="disclaimer">
        Los tratamientos y su indicación dependen de una valoración
        profesional individual.
      </p>

      {selected && (
        <div
          className="treatment-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="treatment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-modal-title"
          >
            <button
              type="button"
              className="treatment-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Cerrar información del tratamiento"
            >
              <X size={22} />
            </button>

            <div className="treatment-modal-image">
              <img src={selected.image} alt={selected.title} />
            </div>

            <div className="treatment-modal-content">
              <span className="eyebrow">TRATAMIENTO · {selected.number}</span>
              <h2 id="treatment-modal-title">{selected.title}</h2>
              <p>{selected.detail}</p>

              <h3>Lo que debes saber</h3>
              <ul>
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a
                href="#contacto"
                className="button button-dark"
                onClick={() => setSelected(null)}
              >
                Solicitar información
              </a>
              <small>
                La alternativa adecuada se determina mediante una valoración
                profesional.
              </small>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
