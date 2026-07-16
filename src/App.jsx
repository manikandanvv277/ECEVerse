import AnimatedBackground from "./components/AnimatedBackground/AnimatedBackground";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import TrustedCompanies from "./components/TrustedCompanies/TrustedCompanies";
import Features from "./components/Features/Features";
import Stats from "./components/Stats/Stats";
import Roadmaps from "./components/Roadmaps/Roadmaps";
import VirtualLab from "./components/VirtualLab/VirtualLab";
import AIAssistant from "./components/AIAssistant/AIAssistant";
import Projects from "./components/Projects/Projects";

function App() {
  return (
    <>
      <AnimatedBackground />

      <Navbar />

      <Hero />

      <TrustedCompanies />

      <Features />

      <Stats />

      <Roadmaps />

      <VirtualLab />

      <AIAssistant />

      <Projects />
    </>
  );
}

export default App;