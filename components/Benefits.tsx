import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { BENEFITS } from '../constants';
import { Heart, Sun, Monitor, Book, Plus, Minus } from 'lucide-react';
import { useCursor } from '../contexts/CursorContext';

const IconMap: Record<string, React.ReactNode> = {
  'Heart': <Heart size={24} strokeWidth={1.5} />,
  'Sun': <Sun size={24} strokeWidth={1.5} />,
  'Monitor': <Monitor size={24} strokeWidth={1.5} />,
  'Book': <Book size={24} strokeWidth={1.5} />,
};

// Extended benefit details for the expanded state
const BenefitDetails: Record<string, string> = {
  'Healthcare': 'Full medical, dental, and vision coverage for you and your dependents. Mental health support, wellness programs, and ergonomic workspace allowances.',
  'Time Off': 'Generous PTO policy, company-wide wellness days, and flexible scheduling. We believe rest is essential for creativity and sustained performance.',
  'Remote Flexibility': 'Work from anywhere that inspires you. Our distributed team spans the globe, connected by shared purpose and cutting-edge collaboration tools.',
  'Learning': 'Annual learning stipend, access to conferences, and dedicated time for skill development. Grow with us as we push the boundaries of AI.',
};

interface BenefitCardProps {
  benefit: {
    id: string;
    title: string;
    iconName: string;
    highlight: string;
    description: string;
  };
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  activeIndex: number | null;
}

const BenefitCard: React.FC<BenefitCardProps> = ({
  benefit,
  index,
  isExpanded,
  onToggle,
  activeIndex
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const isOtherExpanded = activeIndex !== null && activeIndex !== index;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -2 + index }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay: index * 0.1
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        setCursor({ type: 'pointer' });
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        resetCursor();
      }}
      onClick={onToggle}
      className={`
        relative group cursor-pointer
        ${isOtherExpanded ? 'opacity-50 scale-[0.98]' : 'opacity-100 scale-100'}
        transition-all duration-500
      `}
    >
      {/* Card */}
      <motion.div
        className={`
          relative bg-white rounded-2xl p-6 md:p-8
          border transition-all duration-300
          ${isExpanded
            ? 'border-[#FF3300] shadow-xl shadow-black/10'
            : isHovered
              ? 'border-black/20 shadow-lg shadow-black/5'
              : 'border-gray-100 shadow-sm'
          }
        `}
        animate={{
          y: isHovered && !isExpanded ? -8 : 0,
          scale: isHovered && !isExpanded ? 1.02 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Icon */}
        <motion.div
          className={`
            mb-6 transition-colors duration-500
            ${isExpanded
              ? 'text-[#FF3300]'
              : isHovered
                ? 'text-black'
                : 'text-gray-400'
            }
          `}
          animate={{
            rotate: isHovered ? [0, -10, 10, 0] : 0,
            scale: isExpanded ? 1.1 : 1,
          }}
          transition={{ duration: 0.5 }}
        >
          {IconMap[benefit.iconName]}
        </motion.div>

        {/* Title with expand/collapse indicator */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <motion.h4
            className="font-semibold text-black text-lg tracking-tight leading-tight"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {benefit.title}
          </motion.h4>
          <motion.div
            className={`
              flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center
              transition-colors duration-300
              ${isExpanded ? 'bg-[#FF3300] text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-black group-hover:text-white'}
            `}
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isExpanded ? <Minus size={12} /> : <Plus size={12} />}
          </motion.div>
        </div>

        {/* Short description */}
        <p className="text-sm text-gray-500 leading-relaxed font-normal">
          <span className="font-semibold text-black">{benefit.highlight}</span> {benefit.description}
        </p>

        {/* Expanded content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {BenefitDetails[benefit.title] || 'More details coming soon.'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Accent line at bottom when expanded */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF3300] rounded-b-2xl"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ originX: 0 }}
        />
      </motion.div>
    </motion.div>
  );
};

const Benefits: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  // Parallax for background dots
  const dotsY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const toggleExpand = (index: number) => {
    setExpandedIndex(prev => prev === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="benefits"
      className="relative py-16 md:py-32 px-6 bg-white border-t border-black/5 overflow-hidden"
    >
      {/* Parallax dot pattern background */}
      <motion.div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          y: dotsY,
          backgroundImage: `radial-gradient(circle, #111111 1.5px, transparent 1.5px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
            Working at Luma
          </h3>
          <p className="text-2xl md:text-3xl font-semibold tracking-tight text-black max-w-xl">
            We take care of our team so they can focus on building the future
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((benefit, index) => (
            <BenefitCard
              key={benefit.id}
              benefit={benefit}
              index={index}
              isExpanded={expandedIndex === index}
              onToggle={() => toggleExpand(index)}
              activeIndex={expandedIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
