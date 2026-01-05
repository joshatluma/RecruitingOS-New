import React from 'react';
import { Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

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

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 bg-[#F3F3F3] border-t border-black/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand Logo - Matching Navbar Style */}
        <div className="flex items-center select-none opacity-80 hover:opacity-100 transition-opacity">
          <img 
            src="https://storage.googleapis.com/luma-careers-assets/02_Luma%20AI/PNG/05_Luma%20AI_Primary%20Lockup_Black_Transparent.png" 
            alt="Luma AI" 
            className="h-8 w-auto" 
          />
        </div>
        
        {/* Social Icons */}
        <div className="flex flex-wrap justify-center gap-8">
            <a href="https://x.com/LumaLabsAI" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors duration-300">
                <Twitter size={20} />
            </a>
            <a href="https://www.instagram.com/lumalabsai/#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors duration-300">
                <Instagram size={20} />
            </a>
            <a href="https://www.tiktok.com/@lumalabsai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors duration-300">
                <TikTokIcon size={20} />
            </a>
            <a href="https://www.youtube.com/@lumalabsai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors duration-300">
                <Youtube size={20} />
            </a>
            <a href="https://www.linkedin.com/company/lumalabsai/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors duration-300">
                <Linkedin size={20} />
            </a>
        </div>

        <div className="text-xs text-gray-400 font-medium">
            © {new Date().getFullYear()} Luma AI, Inc.
        </div>
      </div>
    </footer>
  );
};

export default Footer;