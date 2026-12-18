import React from "react";
import { useInView } from "../../../hooks/useInView";

interface GoalItem {
  id: string;
  colorClass: string;
  metric: string;
  description: string;
  icon: React.ReactNode;
}

const GOALS: GoalItem[] = [
  {
    id: "absences",
    colorClass: "goal-icon--blue",
    metric: "-30%",
    description:
      "Menos ausencias a consultas médicas mediante recordatorios automáticos 24 h y 2 h antes.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        <path d="M2 8c0-2.2.7-4.3 2-6" />
        <path d="M22 8a10 10 0 0 0-2-6" />
      </svg>
    ),
  },
  {
    id: "booking-time",
    colorClass: "goal-icon--red",
    metric: "< 3 min",
    description:
      "Reserva completa en 5 pasos o menos desde cualquier teléfono o navegador moderno.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="10" x2="14" y1="2" y2="2" />
        <line x1="12" x2="15" y1="14" y2="11" />
        <circle cx="12" cy="14" r="8" />
      </svg>
    ),
  },
  {
    id: "reliability",
    colorClass: "goal-icon--teal",
    metric: "99%",
    description:
      "Disponibilidad y confiabilidad sin dobles reservas en la agenda de cada especialista.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export const GoalsSection: React.FC = () => {
  const { ref, isVisible } = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} className="goals-section" id="metas">
      <div className="container">
        <div
          className={`goals-header reveal ${isVisible ? "is-visible" : ""}`}
        >
          <span className="section-eyebrow">METAS DEL PROYECTO</span>
          <h2 className="goals-title">Resultados diseñados para el paciente</h2>
        </div>

        <div className="goals-grid">
          {GOALS.map((goal, index) => (
            <article
              key={goal.id}
              className={`goal-card reveal ${isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: `${150 + index * 120}ms` }}
            >
              <div className={`goal-icon ${goal.colorClass}`}>{goal.icon}</div>
              <div className="goal-metric">{goal.metric}</div>
              <p className="goal-description">{goal.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};