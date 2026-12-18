import { HeartPulse } from 'lucide-react';
import brandMark from '../../../assets/Logo.png';

export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="LinkCare, ir al inicio">
      <span className="brand__mark" aria-hidden="true">
        <img src={brandMark} alt="" />
        <HeartPulse className="brand__fallback-icon" size={24} strokeWidth={2.2} />
      </span>
      <span className="brand__name">LinkCare</span>
    </a>
  );
}
