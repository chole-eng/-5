import React from 'react';

const Overlay: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 md:p-12 z-10 pb-8 md:pb-12">
      
      {/* Top Section - Keep Clear for Tree Tip */}
      <div className="w-full h-1/4 md:h-1/3"></div>

      {/* Center Interaction Hint */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30 text-xs md:text-sm tracking-widest uppercase font-serif pointer-events-none mix-blend-overlay">
        Drag to Explore
      </div>

      {/* Bottom Section - Contains Title (Left) and Footer/CTA (Right) */}
      <div className="flex flex-col md:flex-row justify-end md:justify-between items-start md:items-end w-full mt-auto gap-6 md:gap-0">
        
        {/* Title Group */}
        <div className="flex flex-col items-start space-y-1 md:space-y-2 animate-fade-in-up text-left">
          <h3 className="text-arix-goldLight text-[10px] md:text-xs tracking-[0.3em] uppercase font-serif opacity-80">
            Seasonal Collection 2024
          </h3>
          <h1 className="text-4xl md:text-6xl text-white font-display font-bold tracking-wider drop-shadow-lg leading-tight">
            Chole <br/>
            <span className="text-arix-gold italic font-serif font-light">Christmas Tree</span>
          </h1>
          <div className="h-[1px] w-16 md:w-24 bg-gradient-to-r from-arix-gold to-transparent mt-2 md:mt-4"></div>
        </div>

        {/* Footer / Credits / Button */}
        <div className="flex flex-col items-start md:items-end text-left md:text-right w-full md:w-auto">
          <div className="text-white/60 font-serif text-xs md:text-sm mb-3 md:mb-4">
            <p>Designed for the Extraordinary.</p>
            <p className="text-[10px] md:text-xs text-arix-goldLight/50 mt-1">Interactive 3D Experience</p>
          </div>
          
          <button className="pointer-events-auto w-full md:w-auto text-center px-6 md:px-8 py-3 border border-arix-gold/30 text-arix-gold hover:bg-arix-gold hover:text-arix-black transition-all duration-500 font-serif tracking-widest text-[10px] md:text-xs uppercase backdrop-blur-sm bg-black/20">
            View Collection
          </button>
        </div>

      </div>
    </div>
  );
};

export default Overlay;