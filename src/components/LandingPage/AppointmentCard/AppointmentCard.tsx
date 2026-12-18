import { BadgeCheck, CalendarDays, CheckCircle2, Heart, Mic, Activity } from 'lucide-react';
import doctorPhoto from '../../../assets/doctor.jpeg';

export function AppointmentCard() {
  return (
    <div className="hero-visual" aria-label="Vista previa de una cita médica">
      <span className="hero-visual__blue-orb" />
      <span className="hero-visual__teal-orb" />
      <span className="hero-visual__green-panel" />
      <span className="dot-pattern dot-pattern--hero" />

      <div className="sound-bubble" aria-hidden="true">
        <Activity size={23} strokeWidth={2.4} />
      </div>

      <div className="doctor-frame">
        <img src={doctorPhoto} alt="Doctora en un consultorio médico" />
      </div>

      <div className="favorite-bubble" aria-hidden="true">
        <Heart size={34} strokeWidth={2.8} />
      </div>

      <article className="next-appointment">
        <div className="next-appointment__topline">
          <span>Próximo turno</span>
          <i />
        </div>
        <p>Cardiología · 3:30 PM</p>
        <span className="ars-chip">
          <CheckCircle2 size={16} />
          Acepta tu ARS
        </span>
      </article>

      <div className="insurance-pill">
        <BadgeCheck size={20} />
        <span>Exequátur MISPAS</span>
      </div>
    </div>
  );
}

export function HeroActions() {
  return (
    <div className="hero-actions">
      <a className="button button--red" href="#luz">
        <CalendarDays size={19} strokeWidth={2.5} />
        Agendar cita
      </a>
      <a className="button button--outline-light button--voice" href="#luz">
        <Mic size={18} strokeWidth={2.5} />
        Hablar con Luz
      </a>
    </div>
  );
}
