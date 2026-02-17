import React from 'react';
import Button from './ui/Button';
import { Reveal, RevealText } from './ui/Reveal';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-[180px] pb-hero-bottom w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-8 z-10">
          <RevealText 
            text="ENGINEERING BOLD DIGITAL BRANDS." 
            className="text-[48px] md:text-[72px] lg:text-[110px] font-extrabold uppercase leading-[0.95] tracking-tight text-borges-text"
          />
          
          <Reveal delay={0.4}>
            <p className="text-lg md:text-xl text-borges-text/80 max-w-lg leading-relaxed">
              We build immersive digital experiences that define categories and drive measurable growth for forward-thinking companies.
            </p>
          </Reveal>

          <Reveal delay={0.6} className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
            <Button>
              Start Project
            </Button>
            <a href="#work" className="group flex items-center gap-2 text-borges-text hover:text-borges-secondary transition-colors text-sm uppercase font-bold tracking-widest">
              View Case Studies
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Reveal>
        </div>

        {/* Right Video Mockup */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
           <Reveal delay={0.2} width="100%">
            <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-video overflow-hidden shadow-2xl bg-borges-bg border border-borges-text/10 group">
              {/* Fallback abstract animation if video fails or acts as placeholder */}
              <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,rgba(180,247,61,0.15),transparent_50%)] animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/800/1400?grayscale')] bg-cover bg-center opacity-40 mix-blend-overlay hover:scale-105 transition-transform duration-[2s]"></div>
                 {/* Simulate fluid motion with CSS */}
                 <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-borges-secondary/20 blur-[80px] rounded-full"></div>
                 <div className="absolute -top-20 -left-20 w-64 h-64 bg-borges-accent/10 blur-[80px] rounded-full"></div>
              </div>

              {/* Mockup UI overlay to look like an app */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none z-20">
                <div className="flex justify-between items-center">
                  <div className="w-8 h-8 rounded-full border border-borges-text/30"></div>
                  <div className="h-1 w-12 bg-borges-text/30 rounded-full"></div>
                </div>
                <div>
                   <h3 className="text-3xl font-bold text-white uppercase leading-none mb-2">Future<br/>Vision</h3>
                   <div className="flex gap-2">
                     <span className="w-2 h-2 rounded-full bg-borges-accent"></span>
                     <span className="text-xs uppercase tracking-widest text-borges-accent">Live Now</span>
                   </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};

export default Hero;