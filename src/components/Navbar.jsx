import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['Inicio', '#inicio'],
  ['Nosotros', '#nosotros'],
  ['Tratamientos', '#tratamientos'],
  ['Galería', '#galeria'],
  ['Contacto', '#contacto'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon">S</span>
        <span>
          <strong>sonrisa dental</strong>
          <small>ORTODONCIA ESPECIALIZADA</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="navigation-menu"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav id="navigation-menu" className={`nav-links ${open ? 'active' : ''}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href="#contacto"
          className="nav-cta"
          onClick={() => setOpen(false)}
        >
          Agendar cita
        </a>
      </nav>
    </header>
  );
}
