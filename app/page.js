import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import IndustriesSection from './components/IndustriesSection';
import VerticalsSection from './components/VerticalsSection';
import ChallengesSection from './components/ChallengesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
  
      <ServicesSection />
      <AboutSection />
      <IndustriesSection />
      <VerticalsSection />
      <ChallengesSection />
      <WhyChooseUsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
