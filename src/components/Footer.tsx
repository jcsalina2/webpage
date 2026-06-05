import { Bot } from "lucide-react";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            <span className="footer-logo-icon">
              <Bot size={20} />
            </span>
            Inventory Pro
          </a>
          <p className="footer-tagline">
            Software y agentes de automatización para la industria logística.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Empresa</h4>
            <a href="#proyectos">Proyectos</a>
            <a href="#servicios">Servicios</a>
            <a href="#soluciones">Soluciones</a>
            <a href="#proceso">Proceso</a>
          </div>
          <div>
            <h4>Recursos</h4>
            <a href="https://icargy.com/" target="_blank" rel="noopener noreferrer">iCargy</a>
            <a href="https://app.factuglobal.com/" target="_blank" rel="noopener noreferrer">FactuGlobal</a>
            <a href="#tecnologia">Tecnología</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} Inventory Pro. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
