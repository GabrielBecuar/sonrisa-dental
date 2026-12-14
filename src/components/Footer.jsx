export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a href="#inicio" className="brand footer-brand">
          <span className="brand-icon">S</span>
          <span>
            <strong>sonrisa dental</strong>
            <small>ORTODONCIA ESPECIALIZADA</small>
          </span>
        </a>

        <p>
          Cada sonrisa cuenta una historia.
          <br />
          Hagamos que la tuya sea extraordinaria.
        </p>

        <a href="#inicio" className="footer-top">
          Volver arriba
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Sonrisa Dental. Sitio demostrativo.</span>
        <span>Diseño web por <strong>Digital Creativo</strong></span>
      </div>
    </footer>
  );
}
