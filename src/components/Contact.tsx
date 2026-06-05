import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import "./Contact.css";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-info">
            <span className="section-label">Contacto</span>
            <h2 className="section-title">¿Listo para automatizar tu logística?</h2>
            <p className="section-subtitle">
              Cuéntanos sobre tu operación y te mostramos cómo los agentes de
              automatización pueden transformar tu flujo de trabajo.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <Mail size={18} />
                <div>
                  <span>Email</span>
                  <a href="mailto:jsalinas@masappec.com">jsalinas@masappec.com</a>
                </div>
              </div>
              <div className="contact-detail">
                <Phone size={18} />
                <div>
                  <span>Teléfono</span>
                  <a href="tel:+593963107183">+593 96 310 7183</a>
                </div>
              </div>
              <div className="contact-detail">
                <MapPin size={18} />
                <div>
                  <span>Ubicación</span>
                  <p>Guayaquil, Ecuador</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="form-success">
                <h3>¡Mensaje enviado!</h3>
                <p>Nos pondremos en contacto contigo en las próximas 24 horas.</p>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label>
                    Nombre
                    <input type="text" name="name" required placeholder="Tu nombre" />
                  </label>
                  <label>
                    Empresa
                    <input type="text" name="company" required placeholder="Nombre de la empresa" />
                  </label>
                </div>
                <label>
                  Email
                  <input type="email" name="email" required placeholder="tu@empresa.com" />
                </label>
                <label>
                  ¿Qué necesitas automatizar?
                  <select name="interest" required defaultValue="">
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    <option value="agentes">Agentes de automatización</option>
                    <option value="software">Desarrollo de software</option>
                    <option value="integracion">Integración de sistemas</option>
                    <option value="consultoria">Consultoría logística</option>
                  </select>
                </label>
                <label>
                  Mensaje
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Describe brevemente tu operación y los desafíos actuales..."
                  />
                </label>
                <button type="submit" className="btn btn-primary form-submit">
                  Enviar mensaje
                  <Send size={18} />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
