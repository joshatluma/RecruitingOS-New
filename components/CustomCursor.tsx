import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useCursor } from '../contexts/CursorContext';

const CustomCursor: React.FC = () => {
  const { cursorState, mousePosition } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Smooth spring animation for cursor position
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(useMotionValue(0), springConfig);
  const cursorY = useSpring(useMotionValue(0), springConfig);

  // Trail cursor with more lag
  const trailConfig = { damping: 35, stiffness: 200, mass: 0.8 };
  const trailX = useSpring(useMotionValue(0), trailConfig);
  const trailY = useSpring(useMotionValue(0), trailConfig);

  useEffect(() => {
    // Check for touch device
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    cursorX.set(mousePosition.x);
    cursorY.set(mousePosition.y);
    trailX.set(mousePosition.x);
    trailY.set(mousePosition.y);

    if (mousePosition.x !== 0 || mousePosition.y !== 0) {
      setIsVisible(true);
    }
  }, [mousePosition, cursorX, cursorY, trailX, trailY]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  const getCursorSize = () => {
    switch (cursorState.type) {
      case 'pointer':
      case 'view':
      case 'apply':
      case 'explore':
        return 64;
      case 'grab':
      case 'grabbing':
        return 48;
      case 'hidden':
        return 0;
      default:
        return 12;
    }
  };

  const getCursorLabel = () => {
    if (cursorState.text) return cursorState.text;
    switch (cursorState.type) {
      case 'view':
        return 'View';
      case 'apply':
        return 'Apply';
      case 'explore':
        return 'Explore';
      default:
        return null;
    }
  };

  const size = getCursorSize();
  const label = getCursorLabel();
  const isExpanded = cursorState.type !== 'default' && cursorState.type !== 'hidden';
  const isGrabbing = cursorState.type === 'grabbing';

  return (
    <>
      {/* Hide default cursor globally */}
      <style>{`
        * {
          cursor: none !important;
        }
        a, button, [role="button"], input, textarea, select {
          cursor: none !important;
        }
      `}</style>

      {/* Trail/Ring cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: trailX,
          y: trailY,
        }}
        animate={{
          width: isExpanded ? size + 8 : 32,
          height: isExpanded ? size + 8 : 32,
          opacity: isVisible && cursorState.type !== 'hidden' ? (isExpanded ? 0.3 : 0.15) : 0,
          scale: isGrabbing ? 0.9 : 1,
        }}
        transition={{
          width: { type: 'spring', stiffness: 300, damping: 25 },
          height: { type: 'spring', stiffness: 300, damping: 25 },
          opacity: { duration: 0.2 },
          scale: { type: 'spring', stiffness: 400, damping: 25 },
        }}
      >
        <div
          className="w-full h-full rounded-full border border-white -translate-x-1/2 -translate-y-1/2"
          style={{
            borderWidth: isExpanded ? 1 : 1,
          }}
        />
      </motion.div>

      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          width: size,
          height: size,
          opacity: isVisible && cursorState.type !== 'hidden' ? 1 : 0,
          scale: (cursorState.scale || 1) * (isGrabbing ? 0.85 : 1),
        }}
        transition={{
          width: { type: 'spring', stiffness: 400, damping: 30 },
          height: { type: 'spring', stiffness: 400, damping: 30 },
          opacity: { duration: 0.15 },
          scale: { type: 'spring', stiffness: 400, damping: 25 },
        }}
      >
        <div
          className={`
            w-full h-full rounded-full -translate-x-1/2 -translate-y-1/2
            flex items-center justify-center
            transition-colors duration-200
            ${isExpanded
              ? 'bg-[#111111] border border-[#111111]/10'
              : 'bg-[#111111]'
            }
          `}
        >
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-white text-[10px] font-medium tracking-wider uppercase whitespace-nowrap"
            >
              {label}
            </motion.span>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
