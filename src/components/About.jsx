export default function About() {
  return (
    <section className="section about" id="nosotros">
      <div className="section-kicker">01 — CONÓCENOS</div>

      <div className="about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85"
            alt="Interior de clínica dental"
            loading="lazy"
          />
          <span className="image-label">SONRISA DENTAL · ESPACIO DE ATENCIÓN</span>
        </div>

        <div className="about-content">
          <span className="eyebrow">MÁS QUE UNA SONRISA</span>
          <h2>
            La confianza comienza con una
            <em> sonrisa saludable.</em>
          </h2>

          <p>
            En Sonrisa Dental creemos que cada sonrisa tiene su propia
            historia. Por eso, cada tratamiento comienza escuchándote,
            conociendo tus necesidades y creando un plan pensado para ti.
          </p>

          <p>
            Nuestro objetivo es acompañarte durante cada etapa de tu
            tratamiento, brindándote una experiencia cercana y profesional.
          </p>

          <a href="#contacto" className="text-link">
            Conoce nuestra atención
          </a>
        </div>
      </div>
    </section>
  );
}
