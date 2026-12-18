import React, { useState } from "react";
import { useInView } from "../../../hooks/useInView";
import womanPhone from "../../../assets/woman-phone.jpeg";
import doctorAvatar from "../../../assets/doctor-avatar.png";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "Antes perdía toda la mañana llamando a la clínica para saber si aceptaban mi ARS. Con Luz agendé mi cita de cardiología en menos de dos minutos.",
    author: "Carmen Valenzuela",
    role: "Paciente · Santo Domingo",
    avatar: womanPhone,
  },
  {
    id: 2,
    quote:
      "Los recordatorios automáticos evitaron que olvidara mi consulta de seguimiento. Todo el proceso desde el celular fue claro y rápido.",
    author: "Luis Martínez",
    role: "Paciente · Santo Domingo Este",
    avatar: doctorAvatar,
  },
  {
    id: 3,
    quote:
      "Ya no tengo que hacer filas para confirmar horarios. Ver la disponibilidad real del especialista me ahorró horas cada semana.",
    author: "Ana Sofía Reyes",
    role: "Paciente · Distrito Nacional",
    avatar: womanPhone,
  },
];

export const TestimonialsSection: React.FC = () => {
  const { ref, isVisible } = useInView<HTMLElement>(0.15);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const changeSlide = (nextIndex: number) => {
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex(nextIndex);
      setIsAnimating(false);
    }, 180);
  };

  const handlePrev = () => {
    const next =
      activeIndex === 0 ? TESTIMONIALS.length - 1 : activeIndex - 1;
    changeSlide(next);
  };

  const handleNext = () => {
    const next =
      activeIndex === TESTIMONIALS.length - 1 ? 0 : activeIndex + 1;
    changeSlide(next);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section ref={ref} className="testimonials-section" id="testimonials">
      <div className="container testimonials-grid">
        {/* Columna izquierda: Ilustración animada */}
        <div
          className={`testimonial-visual reveal-left ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <div className="visual-blob" aria-hidden="true" />
          <div className="visual-dots" aria-hidden="true" />

          <div className="chat-preview-card float-animation">
            <div className="chat-badge-icon" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>

            <div className="chat-row">
              <img
                src={womanPhone}
                alt="Paciente"
                className="chat-avatar"
              />
              <div className="chat-lines">
                <span className="chat-bar chat-bar--blue shimmer-bar" />
                <span className="chat-bar chat-bar--gray chat-bar--sm" />
              </div>
            </div>

            <div className="chat-row chat-row--reverse">
              <img
                src={doctorAvatar}
                alt="Especialista"
                className="chat-avatar"
              />
              <div className="chat-lines chat-lines--end">
                <span className="chat-bar chat-bar--mint shimmer-bar" />
                <span className="chat-bar chat-bar--gray chat-bar--sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: Texto y controles */}
        <div
          className={`testimonial-content reveal-right ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <span className="section-eyebrow">TESTIMONIOS</span>
          <h2 className="testimonials-title">Lo que dicen nuestros pacientes</h2>

          <div
            className={`testimonial-slide ${
              isAnimating ? "is-changing" : ""
            }`}
          >
            <blockquote className="testimonial-quote">
              "{current.quote}"
            </blockquote>

            <div className="testimonial-author">
              <img
                src={current.avatar}
                alt={current.author}
                className="author-avatar"
              />
              <div>
                <div className="author-name">{current.author}</div>
                <div className="author-role">{current.role}</div>
              </div>
            </div>
          </div>

          <div className="testimonial-controls">
            <button
              type="button"
              className="circle-nav-btn"
              onClick={handlePrev}
              aria-label="Testimonio anterior"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              className="circle-nav-btn"
              onClick={handleNext}
              aria-label="Siguiente testimonio"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};