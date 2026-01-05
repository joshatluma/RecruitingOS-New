import React from 'react';
import { motion } from 'framer-motion';
import VideoSlideshow from './VideoSlideshow';
import { MISSION_VIDEOS } from '../constants';

const Mission: React.FC = () => {
  return (
    <section className="py-16 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left: Video Slideshow */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-video lg:aspect-square bg-gray-100 rounded-2xl border border-black/5 overflow-hidden flex items-center justify-center shadow-2xl shadow-black/5"
        >
            <VideoSlideshow videos={MISSION_VIDEOS} />
        </motion.div>

        {/* Right: Text Content */}
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans font-semibold tracking-tighter text-3xl md:text-5xl mb-6 md:mb-10 leading-[1.05] text-black"
          >
            We are building a new kind of mind.
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 md:space-y-8 text-gray-600 text-lg md:text-xl font-normal leading-relaxed"
          >
            <p>
              We are replicating the incredible visual capabilities of the human imagination through AI. We believe that to build truly general intelligence, we must first master the physics of the real world.
            </p>
            <p>
              We are a full-stack intelligence company. We integrate a fundamental research lab, deep product engineering, and go-to-market into a single unified engine. We move fast, ship products that millions use, and publish research that pushes the field forward.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Mission;