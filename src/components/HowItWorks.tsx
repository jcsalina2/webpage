import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Diagnóstico operativo",
    description:
      "Mapeamos tus procesos actuales, cuellos de botella y sistemas existentes para identificar oportunidades de automatización.",
  },
  {
    number: "02",
    title: "Diseño de agentes y arquitectura",
    description:
      "Definimos qué tareas automatizar, qué software construir y cómo integrar con tu ERP, TMS o plataforma de facturación.",
  },
  {
    number: "03",
    title: "Desarrollo e integración",
    description:
      "Construimos en sprints cortos con entregas incrementales. Cada módulo se prueba con datos reales de tu operación.",
  },
  {
    number: "04",
    title: "Despliegue y mejora continua",
    description:
      "Lanzamos en producción con monitoreo, capacitación y ajuste de agentes según el feedback del equipo operativo.",
  },
];

export function HowItWorks() {
  return (
    <section id="proceso" className="section how-it-works">
      <div className="container">
        <span className="section-label">Proceso</span>
        <h2 className="section-title">De la idea al agente en producción</h2>
        <p className="section-subtitle">
          Un método claro para digitalizar sin interrumpir tu operación diaria.
        </p>

        <div className="steps">
          {steps.map((step, index) => (
            <div key={step.number} className="step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="step-connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
