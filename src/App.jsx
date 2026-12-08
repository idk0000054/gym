import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustIndicators from './components/TrustIndicators';
import MembershipPlans from './components/MembershipPlans';
import Facilities from './components/Facilities';
import Transformations from './components/Transformations';
import About from './components/About';
import Trainers from './components/Trainers';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BottomActionBar from './components/BottomActionBar';
import MembershipModal from './components/MembershipModal';
import LegalModal from './components/LegalModal';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [legalType, setLegalType] = useState(null);

  const handleJoinClick = () => {
    const plansEl = document.getElementById('plans');
    if (plansEl) {
      plansEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onCloseMenu={() => setIsMenuOpen(false)}
        onJoinClick={handleJoinClick}
      />

      <main>
        <Hero />
        <TrustIndicators />
        <MembershipPlans onSelectPlan={(plan) => setSelectedPlan(plan)} />
        <Facilities />
        <Transformations />
        <About />
        <Trainers />
        <Reviews />
        <BookingForm />
        <Contact />
      </main>

      <Footer onOpenLegal={(type) => setLegalType(type)} />

      <BottomActionBar />

      <MembershipModal
        key={selectedPlan?.id || 'none'}
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
      />

      <LegalModal
        type={legalType}
        onClose={() => setLegalType(null)}
      />
    </>
  );
}
