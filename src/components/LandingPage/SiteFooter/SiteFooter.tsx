import React from 'react';
import brandMark from '../../../assets/Logo.png';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo-box">
            <img src={brandMark} alt="LinkCare" className="footer-logo-img" />
          </div>
          <span className="footer-brand-text">
            LinkCare · Citas médicas a tu tiempo
          </span>
        </div>

        <p className="footer-meta">República Dominicana · Grupo 2 INTEC</p>
      </div>
    </footer>
  );
};