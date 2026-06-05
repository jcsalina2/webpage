import type { CSSProperties } from "react";
import { ArrowUpRight, Container, Receipt } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    icon: Container,
    name: "iCargy",
    url: "https://icargy.com/",
    tagline: "Plataforma logística para contenedores",
    description:
      "Marketplace y ecosistema digital para transporte de carga: publicación de requerimientos, ofertas de transportistas, seguimiento de rutas, billetera y gestión operativa de punta a punta.",
    highlights: ["Transporte de contenedores", "Ofertas en tiempo real", "App multi-perfil"],
    accent: "#0ea5e9",
  },
  {
    icon: Receipt,
    name: "FactuGlobal",
    url: "https://app.factuglobal.com/",
    tagline: "Facturación electrónica empresarial",
    description:
      "Aplicación modular enterprise para emisión de comprobantes, gestión de establecimientos, retenciones, facturas de compra y cumplimiento normativo con el SRI.",
    highlights: ["Facturación SRI", "Módulos empresariales", "Integración contable"],
    accent: "#a78bfa",
  },
];

export function Projects() {
  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <span className="section-label">Proyectos</span>
        <h2 className="section-title">Plataformas que desarrollamos</h2>
        <p className="section-subtitle">
          Inventory Pro ha construido soluciones en producción para operadores
          logísticos y empresas que requieren facturación electrónica a escala.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              style={{ "--project-accent": project.accent } as CSSProperties}
            >
              <div className="project-card-top">
                <div className="project-icon">
                  <project.icon size={26} />
                </div>
                <span className="project-link-icon">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <h3>{project.name}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-description">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <span className="project-visit">
                Visitar {project.name}
                <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
