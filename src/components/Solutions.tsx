import {
  BarChart3,
  ClipboardCheck,
  FileCheck2,
  MapPinned,
  Shield,
  Warehouse,
} from "lucide-react";
import "./Solutions.css";

const solutions = [
  {
    icon: ClipboardCheck,
    title: "Órdenes de trabajo",
    description: "Creación, seguimiento y liquidación automatizada de OT con trazabilidad completa.",
  },
  {
    icon: FileCheck2,
    title: "Guías electrónicas",
    description: "Emisión y validación SRI con agentes que detectan errores antes del envío.",
  },
  {
    icon: MapPinned,
    title: "Ruteo inteligente",
    description: "Optimización de rutas con restricciones de peso, horarios y capacidad de flota.",
  },
  {
    icon: Warehouse,
    title: "Control de patios",
    description: "Gestión de contenedores, inspecciones y tiempos de permanencia en terminal.",
  },
  {
    icon: BarChart3,
    title: "Dashboards operativos",
    description: "KPIs en tiempo real: entregas, demoras, costos por ruta y productividad.",
  },
  {
    icon: Shield,
    title: "Cumplimiento normativo",
    description: "Auditoría automática de documentos, retenciones y requisitos aduaneros.",
  },
];

export function Solutions() {
  return (
    <section id="soluciones" className="section solutions">
      <div className="container">
        <div className="solutions-header">
          <div>
            <span className="section-label">Soluciones</span>
            <h2 className="section-title">Módulos listos para tu operación</h2>
            <p className="section-subtitle">
              Implementamos soluciones probadas en transporte de carga, agencias
              aduaneras y operadores logísticos.
            </p>
          </div>
          <div className="solutions-highlight">
            <p className="highlight-number">85%</p>
            <p className="highlight-text">
              reducción promedio en tareas manuales de back-office
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          {solutions.map((item) => (
            <div key={item.title} className="solution-item">
              <item.icon size={20} className="solution-icon" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
