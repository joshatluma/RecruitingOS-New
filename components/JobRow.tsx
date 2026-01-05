import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Job } from '../types';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import { useCursor } from '../contexts/CursorContext';

interface JobRowProps {
  job: Job;
  index?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}

const JobRow: React.FC<JobRowProps> = ({ job, index = 0, isExpanded = false, onToggleExpand }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCursor({ type: 'apply', text: 'Apply' });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    resetCursor();
  };

  return (
    <motion.a
      href={job.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay: index * 0.05
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group block py-4 md:py-5 border-b border-gray-200 hover:bg-black/[0.03] px-4 -mx-4 transition-all duration-300 cursor-pointer text-inherit no-underline relative overflow-hidden"
    >
      {/* Hover accent line */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#FF3300]"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        style={{ originY: 0.5 }}
      />

      {/* Desktop Layout: Grid to enforce column separation */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-center gap-8">

        {/* Title Column (Expanded to fill space) */}
        <div className="col-span-7">
          <motion.h3
            className="text-lg font-medium text-black transition-colors leading-tight"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {job.title}
          </motion.h3>

          {/* Peek preview on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.p
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm text-gray-500 leading-relaxed overflow-hidden"
              >
                Join our {job.team} team and help build the future of AI.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Stacked Location & Team + Arrow */}
        <div className="col-span-5 flex items-center justify-end gap-6">
          <div className="flex flex-col items-end gap-1">
            {/* Location with icon */}
            <motion.div
              className="flex items-center gap-1.5"
              animate={{ x: isHovered ? -2 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <motion.span
                animate={{ scale: isHovered ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <MapPin size={12} className="text-gray-400" />
              </motion.span>
              <span className="text-sm font-medium text-black text-right leading-tight">
                {job.location}
              </span>
            </motion.div>
            {/* Team with icon */}
            <div className="flex items-center gap-1.5">
              <Users size={12} className="text-gray-300" />
              <span className="text-sm text-gray-500 font-light text-right leading-tight">
                {job.team}
              </span>
            </div>
          </div>

          {/* Arrow Icon - Enhanced animation */}
          <motion.div
            className="w-10 h-10 flex items-center justify-center rounded-full border border-transparent flex-shrink-0 overflow-hidden"
            animate={{
              borderColor: isHovered ? 'rgba(0,0,0,0.1)' : 'transparent',
              backgroundColor: isHovered ? 'rgba(255,255,255,1)' : 'transparent',
            }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{
                x: isHovered ? 0 : -8,
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <ArrowRight size={16} className="text-black" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Layout: Stacked for better readability on small screens */}
      <div className="lg:hidden flex flex-col gap-2">
        <h3 className="text-lg font-medium text-black leading-tight">
          {job.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 font-light">
          <span className="font-medium text-black flex items-center gap-1">
            <MapPin size={12} className="text-gray-400" />
            {job.location}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
          <span className="flex items-center gap-1">
            <Users size={12} className="text-gray-300" />
            {job.team}
          </span>
        </div>
      </div>

      {/* Shimmer effect on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
        initial={{ x: '-100%' }}
        animate={{ x: isHovered ? '200%' : '-100%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
    </motion.a>
  );
};

export default JobRow;
