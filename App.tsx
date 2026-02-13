
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import AnimatedBackground from './components/AnimatedBackground';
import AboutPage from './pages/AboutPage';

export type View = 'home' | 'about';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50 selection:bg-gold selection:text-slate-950">
      <AnimatedBackground />
      <Navbar setView={setView} currentView={view} />

      <main className="relative z-10">
        {view === 'home' ? (
          <>
            <Hero />
            <About onLearnMore={() => setView('about')} />
            <Services />
            <Process />
            <Stats />
            <Testimonials />
            <Contact />
          </>
        ) : (
          <AboutPage />
        )}
      </main>

      <Footer setView={setView} />
    </div>
  );
};

export default App;
