import React from "react";
import { useInView } from "../../../hooks/useInView";
import doctorImg from "../../../assets/doctor.jpeg";
import doctorAvatar from "../../../assets/doctor-avatar.png";

interface BenefitItem {
  id: string;
  colorClass: string;
  text: string;
}

const BENEFITS: BenefitItem[] = [
  {
    id: "ars",
    colorClass: "check-badge--blue",
    text: "Indicador verde o rojo de cobertura ARS al instante",
  },
  {
    id: "reminders",
    colorClass: "check-badge--mint",
    text: "Recordatorios en tu celular y correo 24 h y 2 h antes",
  },
  {
    id: "priority",
    colorClass: "check-badge--red",
    text: "Prioridad alta para pacientes dentro de su ventana de seguimiento",
  },
];

const METRIC_BARS = [
  { height: "38%", color: "#0284c7", delay: "0.05s" },
  { height: "62%", color: "#006b5e", delay: "0.15s" },
  { height: "32%", color: "#0284c7", delay: "0.25s" },
  { height: "86%", color: "#0b1f3a", delay: "0.35s" },
  { height: "52%", color: "#006b5e", delay: "0.45s" },
  { height: "28%", color: "#b52117", delay: "0.55s" },
];

export const InsuranceUrgencySection: React.FC = () => {
  const { ref, isVisible } = useInView<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      className="insurance-section"
      id="insurance-emergencies"
    >
      <div className="container insurance-grid">
        {/* Columna izquierda: Información */}
        <div
          className={`insurance-content reveal-left ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <span className="section-eyebrow">SEGUROS Y URGENCIAS</span>
          <h2 className="insurance-title">
            Cobertura ARS clara y prioridad en emergencias
          </h2>
          <p className="insurance-description">
            LinkCare ordena a cada médico por aceptación de seguro, cercanía,
            disponibilidad y tiempo de espera, con un botón de emergencia
            siempre visible.
          </p>

          <ul className="insurance-list">
            {BENEFITS.map((item, index) => (
              <li
                key={item.id}
                className={`insurance-list-item reveal ${
                  isVisible ? "is-visible" : ""
                }`}
                style={{ transitionDelay: `${180 + index * 90}ms` }}
              >
                <span className={`check-badge ${item.colorClass}`}>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          <a href="#funcionalidades" className="btn-primary-red">
            Ver funciones
          </a>
        </div>

        {/* Columna derecha: Composición visual animada */}
        <div
          className={`insurance-visual reveal-right ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <div className="insurance-blob" aria-hidden="true" />
          <div className="insurance-dots" aria-hidden="true" />

          {/* Tarjeta superior: Dra. Peralta */}
          <div className="wait-card float-animation">
            <div className="wait-card-header">
              <img
                src={doctorImg}
                alt="Dra. Peralta"
                className="wait-card-avatar"
              />
              <div>
                <div className="wait-card-name">Dra. Peralta</div>
                <div className="wait-card-sub">Espera: 10 min</div>
              </div>
            </div>

            <div className="mini-chart" aria-hidden="true">
              {METRIC_BARS.map((bar, idx) => (
                <span
                  key={idx}
                  className={`mini-chart-bar ${
                    isVisible ? "is-growing" : ""
                  }`}
                  style={{
                    height: bar.height,
                    backgroundColor: bar.color,
                    transitionDelay: bar.delay,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Tarjeta inferior: Dr. Rosario */}
          <div className="urgent-card float-animation-delayed">
            <div className="urgent-card-header">
              <img
                src={doctorAvatar}
                alt="Dr. Rosario"
                className="urgent-card-avatar"
              />
              <div className="urgent-card-meta">
                <div className="urgent-card-name">Dr. Rosario</div>
                <div className="urgent-card-status">En seguimiento</div>
              </div>
              <span className="urgent-badge-icon" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v18" />
                  <path d="M4.2 7.5 19.8 16.5" />
                  <path d="M19.8 7.5 4.2 16.5" />
                </svg>
              </span>
            </div>
            <p className="urgent-card-text">
              Solicitud urgente atendida antes que turnos regulares.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};