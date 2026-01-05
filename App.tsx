import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import JobBoard from './components/JobBoard';
import Benefits from './components/Benefits';
import Footer from './components/Footer';

const App: React.FC = () => {
  
  // Custom cursor effect for a "lab" feel (optional, simplistic version)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
        // We could implement a custom cursor here, 
        // but for now we stick to native for performance and cleanliness
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F3F3] text-[#111111] font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Mission />
        <JobBoard />
      </main>
      <Footer />
    </div>
  );
};

export default App;