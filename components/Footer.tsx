import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Twitter, Instagram, Youtube, Linkedin, ArrowUp, Sparkles } from 'lucide-react';
import { useCursor } from '../contexts/CursorContext';

const TikTokIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
  </svg>
);

// Social link with unique hover animation
interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  hoverAnimation?: 'bounce' | 'pulse' | 'shake' | 'spin' | 'wave';
  index: number;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, icon, label, hoverAnimation = 'bounce', index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const getHoverVariant = () => {
    switch (hoverAnimation) {
      case 'bounce':
        return { y: [0, -6, 0], transition: { duration: 0.4 } };
      case 'pulse':
        return { scale: [1, 1.2, 1], transition: { duration: 0.4 } };
      case 'shake':
        return { x: [0, -3, 3, -3, 3, 0], transition: { duration: 0.4 } };
      case 'spin':
        return { rotate: 360, transition: { duration: 0.5 } };
      case 'wave':
        return { rotate: [0, -15, 15, -15, 0], transition: { duration: 0.5 } };
      default:
        return {};
    }
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.1 }}
      onMouseEnter={() => {
        setIsHovered(true);
        setCursor({ type: 'pointer' });
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        resetCursor();
      }}
      className="relative group text-gray-400 hover:text-black transition-colors duration-300"
    >
      <motion.div animate={isHovered ? getHoverVariant() : {}}>
        {icon}
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-medium bg-black text-white px-2 py-1 rounded whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
};

// Back to top button
const BackToTop: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      onClick={scrollToTop}
      onMouseEnter={() => {
        setIsHovered(true);
        setCursor({ type: 'pointer' });
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        resetCursor();
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 text-sm text-gray-400 hover:text-black transition-colors group"
    >
      <span className="group-hover:underline">Back to top</span>
      <motion.div
        animate={isHovered ? { y: [0, -4, 0] } : {}}
        transition={{ repeat: Infinity, duration: 0.6 }}
      >
        <ArrowUp size={14} />
      </motion.div>
    </motion.button>
  );
};

// Konami code: up up down down left right left right b a
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

const Footer: React.FC = () => {
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [konamiIndex, setKonamiIndex] = useState(0);
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: '-100px' });

  // Konami code listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === KONAMI_CODE[konamiIndex]) {
        const newIndex = konamiIndex + 1;
        setKonamiIndex(newIndex);

        if (newIndex === KONAMI_CODE.length) {
          setEasterEggActive(true);
          setKonamiIndex(0);
        }
      } else {
        setKonamiIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIndex]);

  // Also activate with logo click sequence (5 rapid clicks)
  const [clickCount, setClickCount] = useState(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout>();

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);

    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    clickTimeoutRef.current = setTimeout(() => {
      setClickCount(0);
    }, 1000);

    if (clickCount >= 4) {
      setEasterEggActive(true);
      setClickCount(0);
    }
  };

  const socialLinks = [
    { href: 'https://x.com/LumaLabsAI', icon: <Twitter size={20} />, label: 'Twitter', animation: 'wave' as const },
    { href: 'https://www.instagram.com/lumalabsai/#', icon: <Instagram size={20} />, label: 'Instagram', animation: 'pulse' as const },
    { href: 'https://www.tiktok.com/@lumalabsai', icon: <TikTokIcon size={20} />, label: 'TikTok', animation: 'shake' as const },
    { href: 'https://www.youtube.com/@lumalabsai', icon: <Youtube size={20} />, label: 'YouTube', animation: 'bounce' as const },
    { href: 'https://www.linkedin.com/company/lumalabsai/posts/?feedView=all', icon: <Linkedin size={20} />, label: 'LinkedIn', animation: 'spin' as const },
  ];

  return (
    <footer ref={footerRef} className="relative py-12 px-6 bg-[#F3F3F3] border-t border-black/5 overflow-hidden">
      {/* Easter egg overlay */}
      <AnimatePresence>
        {easterEggActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 bg-[#111111] z-50 flex flex-col items-center justify-center text-white p-8"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mb-4"
              >
                <Sparkles size={48} className="text-[#FF3300] mx-auto" />
              </motion.div>
              <h3 className="text-2xl md:text-4xl font-bold mb-4 tracking-tight">
                You found the secret!
              </h3>
              <p className="text-gray-400 mb-8 max-w-md">
                We love people who explore and discover. You'd fit right in here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://jobs.gem.com/lumalabs-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FF3300] text-white px-6 py-3 rounded-full font-medium hover:bg-[#FF3300]/90 transition-colors"
                >
                  Apply Now (Priority Review)
                </a>
                <button
                  onClick={() => setEasterEggActive(false)}
                  className="text-gray-400 hover:text-white transition-colors px-6 py-3"
                >
                  Close
                </button>
              </div>
            </motion.div>

            {/* Floating particles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#FF3300] rounded-full"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * 400,
                  opacity: 0.3,
                }}
                animate={{
                  y: [null, -100],
                  opacity: [0.3, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center gap-8"
        >
          {/* Brand Logo - with easter egg trigger */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 }}
            onClick={handleLogoClick}
            className="flex items-center select-none opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            title={clickCount > 0 ? `${5 - clickCount} more...` : undefined}
          >
            <img
              src="https://storage.googleapis.com/luma-careers-assets/02_Luma%20AI/PNG/05_Luma%20AI_Primary%20Lockup_Black_Transparent.png"
              alt="Luma AI"
              className="h-8 w-auto"
            />
          </motion.div>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-center gap-8">
            {socialLinks.map((link, index) => (
              <SocialLink
                key={link.href}
                href={link.href}
                icon={link.icon}
                label={link.label}
                hoverAnimation={link.animation}
                index={index}
              />
            ))}
          </div>

          {/* Right section: Back to top + Copyright */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <BackToTop />
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="text-xs text-gray-400 font-medium"
            >
              © {new Date().getFullYear()} Luma AI, Inc.
            </motion.div>
          </div>
        </motion.div>

        {/* Hint text for easter egg (subtle) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.3 } : {}}
          transition={{ delay: 1 }}
          className="text-center text-[10px] text-gray-400 mt-8 font-mono"
        >
          ↑↑↓↓←→←→BA
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
