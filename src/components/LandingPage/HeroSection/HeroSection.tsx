import { AppointmentCard, HeroActions } from '../AppointmentCard/AppointmentCard';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

export function HeroSection() {
  const copyReveal = useScrollReveal<HTMLDivElement>();
  const visualReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div
        ref={copyReveal.ref}
        className={`hero-copy reveal reveal--left ${copyReveal.isVisible ? 'is-visible' : ''}`}
      >
        <p className="eyebrow eyebrow--mint">Citas médicas · A tu tiempo</p>
        <h1 id="hero-title">Tu cita médica, sin filas ni llamadas</h1>
        <p className="hero-copy__description">
          Encuentra médicos verificados en República Dominicana según tu seguro ARS,
          cercanía y menor tiempo de espera. Agenda en menos de 3 minutos desde tu celular.
        </p>
        <HeroActions />
      </div>

      <div
        ref={visualReveal.ref}
        className={`hero-visual-reveal reveal reveal--right ${visualReveal.isVisible ? 'is-visible' : ''}`}
      >
        <AppointmentCard />
      </div>
    </section>
  );
}
