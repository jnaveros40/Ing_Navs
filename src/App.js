import './App.css';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProcessAndPlans from './components/ProcessAndPlans';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import WhatsAppFloat from './components/WhatsAppFloat';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <Header />
        <main>
          <Experience />
          <Projects />
          <ProcessAndPlans />
          <About />
          <Education />
          <Contact />
          <Skills />
        </main>
        <WhatsAppFloat />
        <PWAInstallPrompt />
      </div>
    </LanguageProvider>
  );
}

export default App;
