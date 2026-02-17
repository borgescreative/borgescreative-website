import React from 'react';
import Button from './ui/Button';
import { Reveal } from './ui/Reveal';

const FeatureCTA: React.FC = () => {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 mb-section-mobile md:mb-section-desktop">
      <div className="w-full max-w-[1440px] mx-auto rounded-[48px] bg-gradient-to-br from-[#222] to-[#111] border border-white/5 p-12 md:p-24 relative overflow-hidden">
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-borges-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-start gap-8 max-w-2xl">
          <Reveal>
             <span className="text-borges-accent text-sm font-bold uppercase tracking-widest">Ready to scale?</span>
          </Reveal>
          
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1]">
              LET’S BUILD SOMETHING <span className="text-transparent bg-clip-text bg-gradient-to-r from-borges-accent to-borges-secondary">LEGENDARY.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-borges-text/70 mb-8">
              We only take on 4 new partners per year to ensure maximum attention and quality. Secure your spot in our production queue.
            </p>
            <Button>
              Start Your Project
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default FeatureCTA;