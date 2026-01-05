import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationFrame, useMotionValue, useSpring, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { CAROUSEL_IMAGES } from '../constants';
import { ArrowDown } from 'lucide-react';
import { useCursor } from '../contexts/CursorContext';

// Animated counter digit component
const AnimatedDigit: React.FC<{ digit: string; delay: number }> = ({ digit, delay }) => (
  <motion.span
    key={digit}
    initial={{ opacity: 0, y: 20, rotateX: -90 }}
    animate={{ opacity: 1, y: 0, rotateX: 0 }}
    exit={{ opacity: 0, y: -20, rotateX: 90 }}
    transition={{
      type: 'spring',
      stiffness: 100,
      damping: 15,
      delay
    }}
    className="inline-block"
  >
    {digit}
  </motion.span>
);

// Animated word component for split-text reveal
const AnimatedWord: React.FC<{
  word: string;
  index: number;
  isLuma?: boolean;
}> = ({ word, index, isLuma }) => {
  const direction = index % 2 === 0 ? -1 : 1;

  return (
    <motion.span
      initial={{ opacity: 0, x: 40 * direction, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay: 0.1 + index * 0.08
      }}
      className={`inline-block ${isLuma ? 'relative group' : ''}`}
    >
      {word}
      {isLuma && (
        <motion.span
          className="absolute inset-0 bg-[#FF3300] mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg"
          initial={false}
        />
      )}
      &nbsp;
    </motion.span>
  );
};

// Role counter with flip animation
const RoleCounter: React.FC<{ count: number }> = ({ count }) => {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    // Animate count up on mount
    const duration = 1500;
    const steps = 30;
    const increment = count / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [count]);

  const digits = displayCount.toString().split('');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="inline-flex items-center gap-3 bg-[#111111] text-white px-5 py-2.5 rounded-full text-sm font-medium"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3300] opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3300]" />
      </span>
      <span className="font-mono tracking-tight">
        {digits.map((digit, i) => (
          <AnimatedDigit key={`${digit}-${i}`} digit={digit} delay={i * 0.05} />
        ))}
      </span>
      <span className="text-white/70">open roles</span>
    </motion.div>
  );
};

const Hero: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());
  const [roleCount, setRoleCount] = useState(24); // Will be updated from JobBoard
  const sectionRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursor();

  // Scroll-linked animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Parallax and fade effects based on scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const textScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  const carouselY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const carouselScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  // Mouse position for magnetic effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    mouseX.set((e.clientX - rect.left - centerX) / centerX);
    mouseY.set((e.clientY - rect.top - centerY) / centerY);
  };

  const scrollToJobs = () => {
    const jobBoard = document.getElementById('job-board');
    if (jobBoard) {
      jobBoard.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleImageError = (index: number) => {
    setFailedImages(prev => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  };

  // Marquee Configuration
  const baseVelocity = -1;
  const hoverFactor = 0.2;
  const containerRef = useRef<HTMLDivElement>(null);

  // Motion Values
  const x = useMotionValue(0);
  const isHovered = useRef(false);
  const isDragging = useRef(false);

  const smoothX = useSpring(x, { damping: 50, stiffness: 400 });

  useAnimationFrame((t, delta) => {
    if (!containerRef.current) return;

    let moveBy = baseVelocity * (delta / 16);

    if (isHovered.current && !isDragging.current) {
      moveBy *= hoverFactor;
    }

    if (isDragging.current) {
      moveBy = 0;
    }

    const currentX = x.get();
    let newX = currentX + moveBy;

    const containerWidth = containerRef.current.scrollWidth;
    const singleSetWidth = containerWidth / 3;

    if (newX <= -singleSetWidth) {
      newX += singleSetWidth;
    } else if (newX > 0) {
      newX -= singleSetWidth;
    }

    x.set(newX);
  });

  // Split title into words for animation
  const titleWords = ['Careers', 'at', 'Luma', 'AI'];

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 md:pt-40 pb-12 md:pb-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Subtle background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #111111 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <motion.div
        style={{ opacity: textOpacity, y: textY, scale: textScale }}
        className="max-w-4xl mx-auto px-6 text-center mb-16 md:mb-28 relative z-10"
      >
        {/* Role Counter Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
        >
          <RoleCounter count={roleCount} />
        </motion.div>

        {/* Split-text animated headline */}
        <h1 className="font-sans font-semibold tracking-tighter text-4xl md:text-7xl text-black leading-[0.95] mb-6 md:mb-8">
          {titleWords.map((word, index) => (
            <AnimatedWord
              key={word}
              word={word}
              index={index}
              isLuma={word === 'Luma'}
            />
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-12 font-normal"
        >
          Join us in building multimodal general intelligence that can generate, understand, and operate in the physical world.
        </motion.p>

        <motion.button
          onClick={scrollToJobs}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onMouseEnter={() => setCursor({ type: 'explore', text: 'View' })}
          onMouseLeave={resetCursor}
          className="bg-black text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all inline-flex items-center gap-2 group shadow-lg shadow-black/5"
        >
          View Open Roles
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ArrowDown size={14} />
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Interactive Draggable Marquee Carousel with Depth Effect */}
      <motion.div
        style={{ y: carouselY, scale: carouselScale }}
        className="w-full overflow-hidden flex relative"
        onMouseEnter={() => {
          isHovered.current = true;
          setCursor({ type: 'grab' });
        }}
        onMouseLeave={() => {
          isHovered.current = false;
          resetCursor();
        }}
      >
        <motion.div
          ref={containerRef}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -10000, right: 10000 }}
          onDragStart={() => {
            isDragging.current = true;
            setCursor({ type: 'grabbing' });
          }}
          onDragEnd={() => {
            isDragging.current = false;
            setCursor({ type: 'grab' });
          }}
          className="flex gap-4 md:gap-8 whitespace-nowrap pl-4 md:pl-8"
        >
          {[...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES].map((src, idx) => {
            if (failedImages.has(idx)) return null;

            const isEven = idx % 2 === 0;
            const depth = idx % 3; // 0, 1, 2 for layering effect

            return (
              <motion.div
                key={idx}
                className={`relative overflow-hidden rounded-2xl shadow-sm flex-shrink-0 bg-gray-200 select-none ${
                  isEven
                    ? 'w-[200px] h-[140px] md:w-[350px] md:h-[250px]'
                    : 'w-[160px] h-[200px] md:w-[280px] md:h-[350px]'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (idx % 5) * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  rotateY: mouseX.get() * 2,
                  rotateX: mouseY.get() * -2,
                  transition: { duration: 0.3 }
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: 1000,
                  zIndex: 3 - depth,
                }}
              >
                <img
                  src={src}
                  onError={() => handleImageError(idx)}
                  alt="Life at Luma AI"
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  draggable={false}
                />
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Enhanced gradient overlays */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#F3F3F3] via-[#F3F3F3]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#F3F3F3] via-[#F3F3F3]/80 to-transparent z-10 pointer-events-none" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-black/20 rounded-full flex justify-center pt-1"
        >
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-1 h-2 bg-black/30 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
