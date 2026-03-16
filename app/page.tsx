import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import DashboardPreview from "./components/DashboardPreview";
import Analytics from "./components/Analytics";
import Workflows from "./components/Workflows";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="home-background">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <DashboardPreview />
        <Analytics />
        <Workflows />
      </main>
      <Footer />
    </div>
  );
}
