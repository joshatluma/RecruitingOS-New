import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '../contexts/SoundContext';
import { useCursor } from '../contexts/CursorContext';

const SoundToggle: React.FC = () => {
  const { isSoundEnabled, toggleSound, playClick } = useSound();
  const { setCursor, resetCursor } = useCursor();

  const handleClick = () => {
    toggleSound();
    // Play a test sound when enabling
    if (!isSoundEnabled) {
      setTimeout(() => {
        // Need to create a fresh audio context on user interaction
        try {
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);

          oscillator.frequency.value = 523.25; // C5
          oscillator.type = 'sine';

          gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.15);
        } catch (e) {
          // Audio not supported
        }
      }, 50);
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      onMouseEnter={() => setCursor({ type: 'pointer' })}
      onMouseLeave={resetCursor}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`
        fixed bottom-6 right-6 z-50
        w-12 h-12 rounded-full
        flex items-center justify-center
        transition-colors duration-300
        shadow-lg shadow-black/10
        ${isSoundEnabled
          ? 'bg-[#111111] text-white'
          : 'bg-white text-gray-400 border border-gray-200'
        }
      `}
      title={isSoundEnabled ? 'Mute sounds' : 'Enable sounds'}
    >
      <AnimatePresence mode="wait">
        {isSoundEnabled ? (
          <motion.div
            key="on"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <Volume2 size={20} />
          </motion.div>
        ) : (
          <motion.div
            key="off"
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -180 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <VolumeX size={20} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple effect when enabled */}
      {isSoundEnabled && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-[#FF3300]"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
};

export default SoundToggle;
