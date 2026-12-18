import { LuzSection } from './components/LandingPage/LuzSection/LuzSection';
import { SiteHeader } from './components/LandingPage/SiteHeader/SiteHeader';
import { HeroSection } from './components/LandingPage/HeroSection/HeroSection';
import { TestimonialsSection } from './components/LandingPage/TestimonialsSection/TestimonialsSection';
import { InsuranceUrgencySection } from './components/LandingPage/InsuranceSection/InsuranceUrgencySection';
import { FeaturesSection } from './components/LandingPage/FeaturesSection/FeaturesSection';
import { PwaExperienceSection } from './components/LandingPage/PwaExperienceSection/PwaSection';
import { SiteFooter } from "./components/LandingPage/SiteFooter/SiteFooter";
import { GoalsSection } from './components/LandingPage/goals/goalsSection';

import "./styles/global.css";
export default function App() {
  return (
    <main>
      <div className="hero-shell" id="inicio">
        <SiteHeader />
        <HeroSection />
      </div>
      <LuzSection />
      <FeaturesSection />
      <InsuranceUrgencySection />
      <PwaExperienceSection />
      <GoalsSection />
      <TestimonialsSection />
      <SiteFooter />
    </main>
  );
}
