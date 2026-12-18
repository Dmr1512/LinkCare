import React from 'react';
import { useInView } from '../../../hooks/useInView';

interface FeatureItem {
  id: string;
  colorClass: string;
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "search",
    colorClass: "feature-icon--blue",
    title: "Búsqueda inteligente",
    description:
      "Filtra por especialidad, provincia, nombre o seguro ARS y recibe recomendaciones ordenadas por cobertura y cercanía.",
    href: "#pwa",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    ),
  },
  {
    id: "emergency",
    colorClass: "feature-icon--red",
    title: "Botón de emergencia",
    description:
      "Prioridad automática para pacientes con historial en ventana de revisión y aviso directo al 911 en casos críticos.",
    href: "#seguros-urgencias",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v18" />
        <path d="M4.2 7.5 19.8 16.5" />
        <path d="M19.8 7.5 4.2 16.5" />
      </svg>
    ),
  },
  {
    id: "records",
    colorClass: "feature-icon--teal",
    title: "Historial y recetas",
    description:
      "Consulta tus citas pasadas, diagnósticos preliminares, recetas médicas y califica la atención de cada consulta.",
    href: "#testimonios",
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
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9h4" />
        <path d="M7 13h4" />
        <path d="M7 17h2" />
        <circle cx="16" cy="10" r="2" />
        <path d="M13.5 16c.4-1.5 1.4-2.3 2.5-2.3s2.1.8 2.5 2.3" />
      </svg>
    ),
  },
];

export const FeaturesSection: React.FC = () => {
  const { ref, isVisible } = useInView<HTMLElement>(0.15);

  return (
    <section ref={ref} className="features-section" id="functionalities">
      <div className="container">
        <div
          className={`features-header reveal ${isVisible ? "is-visible" : ""}`}
        >
          <span className="section-eyebrow">FUNCIONALIDADES</span>
          <h2 className="features-title">
            Atención pensada para cada usuario
          </h2>
          <p className="features-subtitle">
            Pacientes, médicos y centros de salud conectados en una aplicación
            web progresiva ligera y sin instalaciones complejas.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.id}
              className={`feature-card reveal ${isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: `${140 + index * 110}ms` }}
            >
              <div className={`feature-icon ${feature.colorClass}`}>
                {feature.icon}
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-desc">{feature.description}</p>
              <a href={feature.href} className="feature-card-link">
                Explorar
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};