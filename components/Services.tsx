import React from 'react';
import { Reveal } from './ui/Reveal';
import { ArrowRight } from 'lucide-react';

const services = [
  { id: 1, title: 'Brand Identity', desc: 'Strategy, Visual Systems, Guidelines' },
  { id: 2, title: 'Digital Design', desc: 'UI/UX, Art Direction, Motion' },
  { id: 3, title: 'Development', desc: 'React, Next.js, WebGL, Creative Coding' },
  { id: 4, title: 'Content Production', desc: '3D, Video, Copywriting' },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 mb-section-mobile md:mb-section-desktop">
      <Reveal className="mb-16">
        <h2 className="text-[48px] md:text-[64px] font-bold leading-none text-borges-text">
          OUR<br/>EXPERTISE
        </h2>
      </Reveal>

      <div className="flex flex-col">
        {services.map((service, idx) => (
          <Reveal key={service.id} delay={idx * 0.1} width="100%">
            <div className="group border-t border-borges-text/10 py-12 flex flex-col md:flex-row justify-between items-start md:items-center transition-all duration-300 hover:pl-4 cursor-default">
              <div className="flex items-baseline gap-6 md:gap-12">
                <span className="text-xs font-mono text-borges-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">0{service.id}</span>
                <h3 className="text-3xl md:text-5xl font-bold uppercase text-borges-text group-hover:text-white transition-colors">
                  {service.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-8 mt-4 md:mt-0">
                <p className="text-borges-text/60 text-sm md:text-base max-w-[200px] md:text-right hidden sm:block">
                  {service.desc}
                </p>
                <ArrowRight className="text-borges-secondary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </div>
          </Reveal>
        ))}
         <div className="border-t border-borges-text/10 w-full"></div>
      </div>
    </section>
  );
};

export default Services;