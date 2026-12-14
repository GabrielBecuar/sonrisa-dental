
const photos = [
  {
    src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85',
    alt: 'Área de atención dental',
    label: 'Espacios de atención',
  },
  {
    src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85',
    alt: 'Instalaciones de clínica',
    label: 'Instalaciones',
  },
  {
    src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85',
    alt: 'Atención odontológica',
    label: 'Atención profesional',
  },
];

export default function Gallery() {
  return (
    <section className="section gallery" id="galeria">
      <div className="section-heading">
        <div>
          <span className="eyebrow">04 — NUESTRO ESPACIO</span>
          <h2>
            Un espacio para
            <em> sentirte bien.</em>
          </h2>
        </div>
        <p>
          Cada detalle está pensado para ofrecerte una experiencia cómoda
          y agradable.
        </p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <figure className={`gallery-item gallery-item-${index + 1}`} key={photo.label}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>{photo.label}</figcaption>
          </figure>
        ))}
      </div>
      <p className="disclaimer">
        Fotografías ilustrativas. Se sustituirán por imágenes reales de la clínica.
      </p>
    </section>
  );
}
