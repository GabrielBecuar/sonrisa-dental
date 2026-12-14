import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

// IMPORTANTE: Sustituir por el número real antes de publicar.
const WHATSAPP_NUMBER = '5210000000000';
const CONTACT_EMAIL = 'correo@sonrisadental.com';

export default function Contact() {
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    correo: '',
    tratamiento: 'Quiero agendar una cita',
    mensaje: '',
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      'Hola, me gustaría solicitar información.',
      '',
      `Nombre: ${form.nombre}`,
      `Teléfono: ${form.telefono}`,
      `Correo: ${form.correo || 'No proporcionado'}`,
      `Interés: ${form.tratamiento}`,
      `Mensaje: ${form.mensaje || 'Sin comentarios adicionales'}`,
    ].join('\\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact" id="contacto">
      <div className="contact-inner">
        <div className="contact-info">
          <span className="eyebrow">06 — ESTAMOS PARA TI</span>
          <h2>
            El primer paso hacia
            <em> tu nueva sonrisa.</em>
          </h2>
          <p>
            Cuéntanos qué necesitas. Nos encantará orientarte y ayudarte
            a dar el siguiente paso.
          </p>

          <div className="contact-details">
            <div>
              <MapPin />
              <span>
                <strong>Ubicación</strong>
                <small>Dirección de la clínica</small>
              </span>
            </div>
            <div>
              <Phone />
              <span>
                <strong>Teléfono</strong>
                <small>+52 000 000 0000</small>
              </span>
            </div>
            <div>
              <Mail />
              <span>
                <strong>Correo electrónico</strong>
                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-detail-link">
                  {CONTACT_EMAIL}
                </a>
              </span>
            </div>
            <div>
              <Clock />
              <span>
                <strong>Horario</strong>
                <small>Lunes a viernes · 9:00 a 18:00</small>
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="form-kicker">SOLICITA INFORMACIÓN</span>
          <h3>Hablemos de tu sonrisa.</h3>

          <label htmlFor="nombre">Nombre completo</label>
          <input
            id="nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Escribe tu nombre"
            required
          />

          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            value={form.telefono}
            onChange={handleChange}
            placeholder="Tu número de contacto"
            required
          />

          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            name="correo"
            type="email"
            value={form.correo}
            onChange={handleChange}
            placeholder="tu@correo.com"
          />

          <label htmlFor="tratamiento">¿Qué te interesa?</label>
          <select
            id="tratamiento"
            name="tratamiento"
            value={form.tratamiento}
            onChange={handleChange}
          >
            <option>Quiero agendar una cita</option>
            <option>Brackets convencionales</option>
            <option>Brackets estéticos</option>
            <option>Alineadores dentales</option>
            <option>Ortodoncia infantil</option>
            <option>Otra consulta</option>
          </select>

          <label htmlFor="mensaje">Mensaje (opcional)</label>
          <textarea
            id="mensaje"
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Cuéntanos un poco más..."
            rows="3"
          />

          <button type="submit" className="button button-dark submit-button">
            Enviar por WhatsApp
          </button>
          <small className="form-note">
            Al enviar, se abrirá WhatsApp con los datos de tu solicitud.
          </small>
        </form>
      </div>
    </section>
  );
}
