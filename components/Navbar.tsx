import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useCursor } from '../contexts/CursorContext';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, isActive }) => {
  const { setCursor, resetCursor } = useCursor();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setCursor({ type: 'pointer' })}
      onMouseLeave={resetCursor}
      className="relative group py-1"
    >
      <span className={`transition-all duration-200 ${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>
        {children}
      </span>
      {/* Animated underline */}
      <span className={`absolute bottom-0 left-1/2 h-[1px] bg-black transition-all duration-300 ease-out ${
        isActive
          ? 'w-full -translate-x-1/2'
          : 'w-0 group-hover:w-full -translate-x-1/2'
      }`} />
    </a>
  );
};

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const lastScrollY = useRef(0);
  const { setCursor, resetCursor } = useCursor();

  // Scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Track scroll direction for hide/show
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Scrolled state for background
      setIsScrolled(currentScrollY > 20);

      // Hide/show based on scroll direction
      if (currentScrollY < 100) {
        // Always show near top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 200) {
        // Scrolling down - hide
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up - show
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    // Track which section is currently in view
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id || 'hero');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.3,
      rootMargin: '-100px 0px -50% 0px'
    });

    // Observe sections (we'll use the IDs when they exist)
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToJobs = () => {
    const jobBoard = document.getElementById('job-board');
    if (jobBoard) {
      jobBoard.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { href: 'https://jobs.gem.com/lumalabs-ai', label: 'Careers' },
    { href: 'https://lumalabs.ai/dream-machine', label: 'Dream Machine' },
    { href: 'https://lumalabs.ai/blog/news', label: 'News' },
    { href: 'https://lumalabs.ai/#research', label: 'Research' },
    { href: 'https://lumalabs.ai/#team', label: 'Community' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF3300] origin-left z-[60]"
        style={{ scaleX }}
      />

      <motion.nav
        initial={{ y: 0 }}
        animate={{
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-[#F3F3F3]/90 backdrop-blur-lg border-b border-black/5 py-3'
            : 'bg-transparent border-transparent py-4'
        }`}
      >
        <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center select-none cursor-pointer group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => setCursor({ type: 'pointer' })}
            onMouseLeave={resetCursor}
          >
            <img
              src="https://storage.googleapis.com/luma-careers-assets/02_Luma%20AI/PNG/05_Luma%20AI_Primary%20Lockup_Black_Transparent.png"
              alt="Luma AI"
              className="h-5 md:h-7 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </motion.div>

          {/* Right Section: Links + CTA */}
          <div className="flex items-center gap-5">
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 text-[11px] font-bold tracking-widest text-black uppercase">
              {navLinks.map((link) => (
                <NavLink key={link.href} href={link.href}>
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              onClick={scrollToJobs}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onMouseEnter={() => setCursor({ type: 'pointer' })}
              onMouseLeave={resetCursor}
              className={`relative text-[11px] font-bold tracking-widest px-4 py-2 rounded-full transition-all uppercase overflow-hidden ${
                isScrolled
                  ? 'bg-black text-white hover:bg-gray-800'
                  : 'bg-black text-white hover:bg-gray-800 shadow-md'
              }`}
            >
              <span className="relative z-10">See Open Roles</span>
              {/* Shine effect on hover */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                whileHover={{ translateX: '200%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
          </div>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
