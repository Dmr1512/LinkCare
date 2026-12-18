import { Mic } from 'lucide-react';
import womanPhone from '../../../assets/woman-phone.jpeg';
import doctorAvatar from '../../../assets/doctor-avatar.png';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

export function LuzSection() {
  const visualReveal = useScrollReveal<HTMLDivElement>();
  const copyReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section className="luz-section" id="luz" aria-labelledby="luz-title">
      <div className="luz-section__inner">
        <div
          ref={visualReveal.ref}
          className={`luz-visual reveal reveal--left ${visualReveal.isVisible ? 'is-visible' : ''}`}
          aria-label="Vista previa del asistente virtual Luz"
        >
          <span className="luz-visual__halo" />
          <span className="dot-pattern dot-pattern--luz" />

          <article className="voice-preview-card">
            <img
              className="voice-preview-card__photo"
              src={womanPhone}
              alt="Mujer utilizando su teléfono para consultar una cita médica"
            />
            <div className="voice-preview-card__content">
              <p className="voice-preview-card__label">Luz · Voz activa</p>
              <p className="voice-preview-card__quote">“Necesito un cardiólogo en Santiago”</p>
              <div className="voice-preview-card__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>
            <button
              className="voice-preview-card__mic"
              type="button"
              aria-label="Escuchar a Luz"
            >
              <Mic size={19} />
            </button>
          </article>

          <div className="doctor-avatar">
            <img src={doctorAvatar} alt="Avatar de la asistente Luz" />
          </div>
        </div>

        <div
          ref={copyReveal.ref}
          className={`luz-copy reveal reveal--right ${copyReveal.isVisible ? 'is-visible' : ''}`}
        >
          <p className="eyebrow eyebrow--red">Asistente virtual</p>
          <h2 id="luz-title">Conoce a Luz: tu guía por voz y texto</h2>
          <p className="luz-copy__lead">
            Pensada para personas mayores o con poca experiencia digital, Luz te acompaña
            paso a paso para agendar, reprogramar o cancelar tu cita sin menús confusos.
          </p>
          <p className="luz-copy__description">
            Solo di lo que necesitas en español —por ejemplo, tu especialidad, provincia y
            seguro ARS— y Luz encuentra las mejores opciones disponibles al instante.
          </p>
          <button className="button button--red luz-copy__button" type="button">
            Probar con Luz
          </button>
        </div>
      </div>
    </section>
  );
}