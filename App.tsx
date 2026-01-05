import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import JobBoard from './components/JobBoard';
import Benefits from './components/Benefits';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import SoundToggle from './components/SoundToggle';
import { CursorProvider } from './contexts/CursorContext';
import { SoundProvider } from './contexts/SoundContext';

const App: React.FC = () => {
  return (
    <CursorProvider>
      <SoundProvider>
        <div className="min-h-screen bg-[#F3F3F3] text-[#111111] font-sans selection:bg-black selection:text-white">
          <CustomCursor />
          <SoundToggle />
          <Navbar />
          <main>
            <Hero />
            <Benefits />
            <Mission />
            <JobBoard />
          </main>
          <Footer />
        </div>
      </SoundProvider>
    </CursorProvider>
  );
};

export default App;