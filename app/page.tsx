import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import KnowledgeGraph from "./components/KnowledgeGraph";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import SymptomDetector from "./components/SymptomDetector";
import InteractiveDemo from "./components/InteractiveDemo";
import Workflows from "./components/Workflows";
import DashboardPreview from "./components/DashboardPreview";
import Analytics from "./components/Analytics";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="home-background relative font-sans text-slate-900 selection:bg-teal-200">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <KnowledgeGraph />
        <Features />
        <HowItWorks />
        <SymptomDetector />
        <InteractiveDemo />
        <Workflows />
        <DashboardPreview />
        <Analytics />
        <Pricing />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
