import { LanguageProvider } from './contexts/LanguageContext';
import { BackgroundLayers } from './components/layout/BackgroundLayers';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/hero/Hero';
import { Services } from './components/sections/services/Services';
import { Websites } from './components/sections/websites/Websites';
import { Process } from './components/sections/process/Process';
import { Projects } from './components/sections/projects/Projects';
import { Skills } from './components/sections/Skills';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-clip">
        <BackgroundLayers />
        <Header />

        <main className="relative z-10">
          <Hero />
          <Services />
          <Websites />
          <Process />
          <Projects />
          <Skills />
          <About />
          <Experience />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
