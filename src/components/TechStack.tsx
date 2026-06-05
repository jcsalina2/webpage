import "./TechStack.css";

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Lenguaje" },
  { name: "Node.js", category: "Backend" },
  { name: ".NET", category: "Backend" },
  { name: "PostgreSQL", category: "Base de datos" },
  { name: "Docker", category: "Infraestructura" },
  { name: "OpenAI / Claude", category: "Agentes IA" },
  { name: "n8n", category: "Automatización" },
  { name: "AWS / Azure", category: "Cloud" },
];

const industries = [
  "Transporte de carga",
  "Operadores logísticos",
  "Agencias aduaneras",
  "Almacenes y patios",
  "Exportadores",
  "Flotas propias",
];

export function TechStack() {
  return (
    <section id="tecnologia" className="section tech-stack">
      <div className="container">
        <div className="tech-layout">
          <div className="tech-info">
            <span className="section-label">Tecnología</span>
            <h2 className="section-title">Stack moderno, resultados medibles</h2>
            <p className="section-subtitle">
              Usamos tecnologías probadas en producción para garantizar
              escalabilidad, seguridad y mantenibilidad a largo plazo.
            </p>

            <h4 className="industries-title">Sectores que atendemos</h4>
            <ul className="industries-list">
              {industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </div>

          <div className="tech-grid">
            {technologies.map((tech) => (
              <div key={tech.name} className="tech-item">
                <span className="tech-name">{tech.name}</span>
                <span className="tech-category">{tech.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
