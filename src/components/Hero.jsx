import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="eyebrow">
          <Sparkles size={15} /> ORTODONCIA ESPECIALIZADA
        </span>

        <h1>
          Tu sonrisa merece
          <span> sentirse única.</span>
        </h1>

        <p>
          Diseñamos sonrisas saludables y armoniosas con tratamientos
          personalizados, tecnología y atención cercana.
        </p>

        <div className="hero-actions">
          <a href="#contacto" className="button button-dark">
            Agenda tu cita
          </a>
          <a href="#tratamientos" className="text-link">
            Conoce nuestros tratamientos
          </a>
        </div>

        <div className="hero-note">
          <span className="note-line" />
          Cuidamos cada detalle de tu sonrisa.
        </div>
      </div>

      <div className="hero-visual">
        <img
          src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85"
          alt="Espacio de atención odontológica"
        />
        <div className="hero-stamp">
          <span>SONRÍE</span>
          <strong>con confianza</strong>
          <small>SONRISA DENTAL</small>
        </div>
        <div className="hero-caption">
          <span>01 / 01</span>
          <span>Una nueva forma de sonreír</span>
        </div>
      </div>

      <a href="#nosotros" className="scroll-indicator">
        DESCUBRE MÁS <span />
      </a>
    </section>
  );
}
