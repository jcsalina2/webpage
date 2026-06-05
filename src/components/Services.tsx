import { Bot, Code2, Database, Truck } from "lucide-react";
import "./Services.css";

const services = [
  {
    icon: Bot,
    title: "Agentes de automatización",
    description:
      "Agentes de IA que ejecutan tareas repetitivas: validación documental, asignación de rutas, seguimiento de órdenes y notificaciones multicanal.",
    tags: ["LLM", "RPA", "Workflows"],
  },
  {
    icon: Code2,
    title: "Desarrollo de software",
    description:
      "Plataformas web y móviles a medida: TMS, WMS, portales de clientes, dashboards operativos y APIs de integración con tu ecosistema.",
    tags: ["React", "Node", ".NET"],
  },
  {
    icon: Truck,
    title: "Soluciones logísticas",
    description:
      "Módulos especializados para transporte de carga, gestión de flotas, órdenes de trabajo, guías electrónicas y control de patios.",
    tags: ["TMS", "OT", "SRI"],
  },
  {
    icon: Database,
    title: "Integración de sistemas",
    description:
      "Conectamos ERPs, facturación electrónica, GPS, aduanas y pasarelas de pago en un flujo de datos unificado y en tiempo real.",
    tags: ["APIs", "ETL", "Webhooks"],
  },
];

export function Services() {
  return (
    <section id="servicios" className="section services">
      <div className="container">
        <span className="section-label">Servicios</span>
        <h2 className="section-title">Todo lo que tu operación logística necesita</h2>
        <p className="section-subtitle">
          Combinamos ingeniería de software con agentes inteligentes para
          digitalizar procesos de punta a punta.
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div className="service-icon">
                <service.icon size={24} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
