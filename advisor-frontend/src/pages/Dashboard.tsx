import '../components/dashboard/App.css';
import { Toaster } from 'sonner';
import Header from '../components/dashboard/Header';
import HeroSection from '../components/dashboard/HeroSection';
import Stats from '../components/dashboard/Stats';
import Buttons from '../components/dashboard/Buttons';
import Forms from '../components/dashboard/Forms';
import Atoms from '../components/dashboard/Atoms';
import Features from '../components/dashboard/Features';
import Feedback from '../components/dashboard/Feedback';
import Cards from '../components/dashboard/Cards';
import Section8 from '../components/dashboard/Section8';
import Footer from '../components/dashboard/Footer';

export default function Dashboard() {
  return (
    <div className="min-h-dvh relative bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Toaster position="bottom-right" />
      <Header />
      <HeroSection />
      <Stats />
      <Buttons />
      <Forms />
      <Atoms />
      <Features />
      <Feedback />
      <Cards />
      <Section8 />
      <Footer />
    </div>
  );
}
