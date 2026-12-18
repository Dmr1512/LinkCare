import React from "react";
import { useInView } from "../../../hooks/useInView";
import accessibility from "../../../assets/Accesibilidad.jpeg";
import booking from "../../../assets/Reserva.jpeg";
import urgency from "../../../assets/Urgencias.jpeg";

interface PwaCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const PWA_CARDS: PwaCard[] = [
  {
    id: "booking",
    title: "Reserva en 5 pasos",
    subtitle: "App Móvil Paciente",
    image: booking,
    alt: "Paciente reservando cita desde su teléfono",
  },
  {
    id: "luz-voice",
    title: "Voz accesible con Luz",
    subtitle: "Asistente Conversacional",
    image: accessibility,
    alt: "Usuaria interactuando por voz con Luz",
  },
  {
    id: "clinic-portal",
    title: "Agenda y urgencias",
    subtitle: "Portal Médico y Clínica",
    image: urgency,
    alt: "Médica atendiendo paciente en consulta",
  },
];

export const PwaExperienceSection: React.FC = () => {
  const { ref, isVisible } = useInView<HTMLElement>(0.15);

  return (
    <section ref={ref} className="pwa-section" id="pwa">
      <div className="container">
        <div
          className={`pwa-header reveal ${isVisible ? "is-visible" : ""}`}
        >
          <div className="pwa-header-text">
            <span className="section-eyebrow">APLICACIÓN MÓVIL PWA</span>
            <h2 className="pwa-title">Conoce la experiencia LinkCare</h2>
            <p className="pwa-subtitle">
              Instálala desde Chrome o Safari en iPhone, Android o computadora
              sin ocupar espacio innecesario.
            </p>
          </div>

          <a href="#testimonios" className="btn-outline-secondary">
            Ver métricas
          </a>
        </div>

        <div className="pwa-grid">
          {PWA_CARDS.map((card, index) => (
            <article
              key={card.id}
              className={`pwa-card reveal ${isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: `${150 + index * 120}ms` }}
            >
              <img
                src={card.image}
                alt={card.alt}
                className="pwa-card-image"
              />
              <div className="pwa-card-overlay" />
              <div className="pwa-card-content">
                <h3 className="pwa-card-title">{card.title}</h3>
                <span className="pwa-card-subtitle">{card.subtitle}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};