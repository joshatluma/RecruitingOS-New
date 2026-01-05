import React, { useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useSpring } from 'framer-motion';
import { CAROUSEL_IMAGES } from '../constants';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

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
  const baseVelocity = -1; // Negative for left direction, Higher abs value = faster
  const hoverFactor = 0.2; // Speed multiplier when hovering (0.2 = 20% speed)
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion Values
  const x = useMotionValue(0);
  const isHovered = useRef(false);
  const isDragging = useRef(false);
  
  // Use a spring for smoother drag release
  const smoothX = useSpring(x, { damping: 50, stiffness: 400 });

  useAnimationFrame((t, delta) => {
    if (!containerRef.current) return;
    
    // Calculate movement
    let moveBy = baseVelocity * (delta / 16); // Normalize for frame rate

    // Apply hover slowdown
    if (isHovered.current && !isDragging.current) {
      moveBy *= hoverFactor;
    }

    // Stop auto-movement while dragging
    if (isDragging.current) {
        moveBy = 0;
    }

    // Update X
    const currentX = x.get();
    let newX = currentX + moveBy;

    // Logic for infinite loop
    const containerWidth = containerRef.current.scrollWidth;
    const viewWidth = containerRef.current.offsetWidth;
    const singleSetWidth = containerWidth / 2; // Assuming content is doubled

    // Wrap around
    if (newX <= -singleSetWidth) {
      newX += singleSetWidth;
    } else if (newX > 0) {
      newX -= singleSetWidth;
    }

    x.set(newX);
  });

  return (
    <section className="relative pt-32 md:pt-40 pb-12 md:pb-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center mb-16 md:mb-28">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-sans font-semibold tracking-tighter text-4xl md:text-7xl text-black leading-[0.95] mb-6 md:mb-8"
        >
          Careers at Luma AI
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-12 font-normal"
        >
          Join us in building multimodal general intelligence that can generate, understand, and operate in the physical world.
        </motion.p>
        
        <motion.button 
          onClick={scrollToJobs}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-black text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all inline-flex items-center gap-2 group shadow-lg shadow-black/5"
        >
          View Open Roles
          <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
        </motion.button>
      </div>

      {/* Interactive Draggable Marquee Carousel */}
      <div 
        className="w-full overflow-hidden flex relative cursor-grab active:cursor-grabbing"
        onMouseEnter={() => { isHovered.current = true; }}
        onMouseLeave={() => { isHovered.current = false; }}
      >
        <motion.div 
          ref={containerRef}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -10000, right: 10000 }} // Effectively infinite drag range, we handle wrap in animation frame
          onDragStart={() => { isDragging.current = true; }}
          onDragEnd={() => { isDragging.current = false; }}
          className="flex gap-4 md:gap-8 whitespace-nowrap pl-4 md:pl-8"
        >
          {/* We triple the array to ensure plenty of buffer for dragging/looping on large screens */}
          {[...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES].map((src, idx) => {
             // Skip rendering if image failed
             if (failedImages.has(idx)) return null;

             return (
                <motion.div 
                key={idx} 
                className={`relative overflow-hidden rounded-lg shadow-sm flex-shrink-0 bg-gray-200 select-none ${
                    idx % 2 === 0 
                    ? 'w-[200px] h-[140px] md:w-[350px] md:h-[250px]' 
                    : 'w-[160px] h-[200px] md:w-[280px] md:h-[350px]'
                }`}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                <img 
                    src={src} 
                    onError={() => handleImageError(idx)}
                    alt="Office culture" 
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />
                </motion.div>
            );
          })}
        </motion.div>
         {/* Gradient overlay for fade effect at edges */}
         <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#F3F3F3] to-transparent z-10 pointer-events-none" />
         <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#F3F3F3] to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
};

export default Hero;