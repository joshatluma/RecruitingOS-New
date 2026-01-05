import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoSlideshowProps {
  videos: string[];
}

const VideoSlideshow: React.FC<VideoSlideshowProps> = ({ videos }) => {
  const [index, setIndex] = useState(0);

  const handleEnded = () => {
    setIndex((prev) => (prev + 1) % videos.length);
  };

  return (
    <div className="w-full h-full relative bg-gray-900 overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.video
          key={videos[index]}
          src={videos[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          playsInline
          onEnded={handleEnded}
          onError={handleEnded} // Skip to next video if current fails
        />
      </AnimatePresence>
      
      {/* Optional: subtle scanline or texture overlay for that 'lab' feel */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />
    </div>
  );
};

export default VideoSlideshow;