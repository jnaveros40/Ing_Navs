import './App.css';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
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
          <About />
          <Education />
          <Skills />
          <Contact />
        </main>
        <WhatsAppFloat />
        <PWAInstallPrompt />
      </div>
    </LanguageProvider>
  );
}

export default App;
