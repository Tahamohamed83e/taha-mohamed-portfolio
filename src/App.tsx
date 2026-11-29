import { About } from './components/About';
import { BeyondScreen } from './components/BeyondScreen';
import { CoffeeCorner } from './components/CoffeeCorner';
import { Contact, Footer } from './components/Contact';
import { CurrentlyExploring } from './components/CurrentlyExploring';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Photography } from './components/Photography';
import { Projects } from './components/Projects';
import { TechnicalUniverse } from './components/TechnicalUniverse';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-forest focus:px-4 focus:py-3 focus:text-paper-light"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <TechnicalUniverse />
        <Projects />
        <Photography />
        <BeyondScreen />
        <CurrentlyExploring />
        <CoffeeCorner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
