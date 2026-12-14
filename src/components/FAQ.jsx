
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const questions = [
  {
    question: '¿Cuándo debo acudir a una valoración de ortodoncia?',
    answer:
      'Una valoración permite revisar la posición de los dientes, la mordida y las necesidades de cada paciente. El momento adecuado depende de cada caso.',
  },
  {
    question: '¿Qué tipo de brackets puedo utilizar?',
    answer:
      'Existen distintas alternativas, como brackets convencionales y estéticos. La opción adecuada se determina según la valoración profesional.',
  },
  {
    question: '¿Los alineadores son adecuados para todos?',
    answer:
      'No todos los casos son candidatos a alineadores. Es necesario realizar una evaluación para determinar si son una opción apropiada.',
  },
  {
    question: '¿Cuánto dura un tratamiento de ortodoncia?',
    answer:
      'La duración depende de la complejidad del caso, el tipo de tratamiento y la evolución de cada paciente.',
  },
  {
    question: '¿Cómo puedo agendar una cita?',
    answer:
      'Puedes enviarnos una solicitud desde nuestro formulario de contacto o comunicarte directamente por WhatsApp.',
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="section faq">
      <div className="faq-intro">
        <span className="eyebrow">05 — PREGUNTAS FRECUENTES</span>
        <h2>
          Resolvemos tus
          <em> dudas.</em>
        </h2>
        <p>
          Queremos que llegues a tu primera cita con toda la
          información que necesitas.
        </p>
      </div>

      <div className="faq-list">
        {questions.map((item, index) => (
          <article className={`faq-item ${active === index ? 'expanded' : ''}`} key={item.question}>
            <button
              className="faq-question"
              onClick={() => setActive(active === index ? -1 : index)}
              aria-expanded={active === index}
            >
              <span>{item.question}</span>
              {active === index ? <Minus size={19} /> : <Plus size={19} />}
            </button>
            {active === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
