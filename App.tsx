import { useState } from "react";
import Hero from "./components/Hero";
import StepsSection from "./components/StepsSection";
import FeaturesSection from "./components/FeaturesSection";
import CodeExamples from "./components/CodeExamples";
import ArchitectureSection from "./components/ArchitectureSection";
import TipsSection from "./components/TipsSection";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  return (
    <div className="min-h-screen bg-[#0e1621] text-white font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero />
      <StepsSection />
      <FeaturesSection />
      <CodeExamples />
      <ArchitectureSection />
      <TipsSection />
      <FAQ />
      <Footer />
    </div>
  );
}
