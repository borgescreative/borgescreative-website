import React from 'react';
import { Reveal } from './ui/Reveal';

const stats = [
  { value: '10+', label: 'Years Active' },
  { value: '150+', label: 'Projects Shipped' },
  { value: '$500M', label: 'Client Valuation' },
];

const TrustStrip: React.FC = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 mb-section-mobile md:mb-section-desktop">
      
      {/* Logos */}
      <div className="w-full border-y border-borges-text/10 py-12 mb-20">
        <Reveal>
          <div className="flex flex-wrap justify-between items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {['NVIDIA', 'Spotify', 'Linear', 'Vercel', 'Raycast'].map((brand, i) => (
               <span key={i} className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-borges-text">{brand}</span>
             ))}
          </div>
        </Reveal>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {stats.map((stat, idx) => (
          <Reveal key={idx} delay={idx * 0.1}>
            <div className="bg-[#222] rounded-[20px] p-8 hover:bg-[#252525] transition-colors border border-white/5 group">
              <h3 className="text-5xl md:text-6xl font-bold text-white mb-2 group-hover:text-borges-accent transition-colors">{stat.value}</h3>
              <p className="text-sm uppercase tracking-widest text-borges-text/60">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

    </section>
  );
};

export default TrustStrip;