import { ArrowRight, Package, Route, Zap } from "lucide-react";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero">
      <div className="grid-bg" />
      <div className="hero-glow" />

      <div className="container hero-content">
        <div className="hero-text animate-fade-up">
          <div className="hero-badge">
            <Zap size={14} />
            Agentes de IA para logística
          </div>

          <h1 className="hero-title">
            Automatizamos tu cadena de suministro con{" "}
            <span className="text-gradient">software inteligente</span>
          </h1>

          <p className="hero-description">
            Desarrollamos agentes de automatización y plataformas a medida para
            transporte, almacenes, aduanas y gestión de flotas. Menos tareas
            manuales, más visibilidad operativa.
          </p>

          <div className="hero-actions">
            <a href="#contacto" className="btn btn-primary">
              Solicitar consultoría
              <ArrowRight size={18} />
            </a>
            <a href="#soluciones" className="btn btn-secondary">
              Ver soluciones
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>40+</strong>
              <span>Integraciones ERP/TMS</span>
            </div>
            <div className="hero-stat">
              <strong>99.9%</strong>
              <span>Uptime en producción</span>
            </div>
            <div className="hero-stat">
              <strong>3x</strong>
              <span>Menos tiempo en despacho</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="hero-card hero-card-main">
            <div className="hero-card-header">
              <Package size={18} />
              <span>Agente de despacho activo</span>
              <span className="status-dot" />
            </div>
            <div className="hero-card-body">
              <div className="agent-task done">
                <span className="task-icon">✓</span>
                <div>
                  <p>Validar guía de remisión #GR-2847</p>
                  <small>SRI · Completado en 1.2s</small>
                </div>
              </div>
              <div className="agent-task active">
                <span className="task-icon">⟳</span>
                <div>
                  <p>Asignar ruta óptima — Guayaquil → Quito</p>
                  <small>Optimización · En progreso</small>
                </div>
              </div>
              <div className="agent-task pending">
                <span className="task-icon">○</span>
                <div>
                  <p>Notificar transportista y cliente</p>
                  <small>WhatsApp + Email · Pendiente</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-card hero-card-float">
            <Route size={16} />
            <div>
              <p className="float-label">Rutas optimizadas hoy</p>
              <p className="float-value">127</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
