/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MethodSection } from './components/MethodSection';
import { Navbar } from './components/Navbar';
import { OnlineCareSection } from './components/OnlineCareSection';
import { PlansSection } from './components/PlansSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { PlanId } from './data/siteData';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPlan = (planId: PlanId) => {
    setSelectedPlan(planId);
    scrollToSection('agendamento');
  };

  return (
    <div className="min-h-screen bg-[#FBF7EC] text-[#3B281E]">
      <Navbar onNavigateBooking={() => scrollToSection('agendamento')} />
      <main>
        <HeroSection
          onExplorePlans={() => scrollToSection('planos')}
          onExploreMethod={() => scrollToSection('metodo')}
        />
        <AboutSection onScheduleClick={() => scrollToSection('agendamento')} />
        <MethodSection />
        <OnlineCareSection />
        <TestimonialsSection />
        <PlansSection selectedPlan={selectedPlan} onSelectPlan={handleSelectPlan} />
        <FaqSection />
        <BookingSection selectedPlan={selectedPlan} onChangePlan={setSelectedPlan} />
      </main>
      <Footer />
    </div>
  );
}
