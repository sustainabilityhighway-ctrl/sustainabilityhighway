import React from 'react';
import { Leaf } from 'lucide-react';
import { ICONS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="hero-section min-h-screen flex items-center pt-28 md:pt-48 pb-20 relative overflow-hidden">
      <div className="hero-video-wrapper pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&auto=format&fit=crop&q=70"
          alt=""
          fetchPriority="high"
          className="w-full h-full object-cover brightness-75"
        />
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto px-1 md:px-6">
          <div className="text-left space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight drop-shadow-xl">
              BUILDING A <br />
              <span className="text-[#4CAF50]">GREENER FUTURE</span>
            </h1>
            <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-lg font-light drop-shadow-md">
              Independent guides to LEED, Mostadam and sustainable construction in Saudi Arabia, with sources you can check.
            </p>
          </div>

          <div className="hidden md:flex justify-center items-center" aria-hidden="true">
            <Leaf className="w-64 h-64 text-[#C5A059]/80 drop-shadow-2xl" strokeWidth={1} />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 animate-bounce z-[2]">
        {ICONS.ChevronDown}
      </div>
    </section>
  );
};

export default Hero;
