import { useState } from "react";
import { Bot, Menu, X } from "lucide-react";
import "./Navbar.css";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#proceso", label: "Proceso" },
  { href: "#tecnologia", label: "Tecnología" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="navbar-brand">
          <span className="navbar-logo">
            <Bot size={22} />
          </span>
          <span>
            Inventory <span className="brand-accent">Pro</span>
          </span>
        </a>

        <nav className={`navbar-nav ${open ? "open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contacto" className="btn btn-primary navbar-cta" onClick={() => setOpen(false)}>
            Agendar demo
          </a>
        </nav>

        <button
          className="navbar-toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
