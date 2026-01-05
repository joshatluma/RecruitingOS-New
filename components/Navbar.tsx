import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Transition effect after scrolling 20px
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToJobs = () => {
    const jobBoard = document.getElementById('job-board');
    if (jobBoard) {
      jobBoard.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-[#F3F3F3]/80 backdrop-blur-md border-b border-black/5 py-3' 
          : 'bg-transparent border-transparent py-4'
      }`}
    >
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center select-none cursor-pointer group">
          <img 
            src="https://storage.googleapis.com/luma-careers-assets/02_Luma%20AI/PNG/05_Luma%20AI_Primary%20Lockup_Black_Transparent.png" 
            alt="Luma AI" 
            className="h-5 md:h-7 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Right Section: Links + CTA */}
        <div className="flex items-center gap-5">
            {/* Desktop Navigation Links - Security: target="_blank" combined with rel="noopener noreferrer" */}
            <div className="hidden lg:flex items-center gap-6 text-[11px] font-bold tracking-widest text-black uppercase">
              <a href="https://jobs.gem.com/lumalabs-ai" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">Careers</a>
              <a href="https://lumalabs.ai/dream-machine" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">Dream Machine</a>
              <a href="https://lumalabs.ai/blog/news" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">News</a>
              <a href="https://lumalabs.ai/#research" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">Research</a>
              <a href="https://lumalabs.ai/#team" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">Community</a>
            </div>

            {/* CTA Button */}
            <button 
                onClick={scrollToJobs}
                className={`text-[11px] font-bold tracking-widest px-4 py-2 rounded-full transition-all uppercase shadow-sm ${
                    isScrolled 
                        ? 'bg-black text-white hover:bg-gray-800'
                        : 'bg-black text-white hover:bg-gray-800 shadow-md'
                }`}
            >
                See Open Roles
            </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;