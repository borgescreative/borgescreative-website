import React from 'react';
import { Project } from '../types';
import { Reveal } from './ui/Reveal';
import { ArrowUpRight } from 'lucide-react';

const projects: Project[] = [
  { id: 1, title: 'Neon Horizon', category: 'Fintech Identity', imageUrl: 'https://picsum.photos/id/10/800/1000' },
  { id: 2, title: 'Velocity Labs', category: 'Web Experience', imageUrl: 'https://picsum.photos/id/16/800/1000' },
  { id: 3, title: 'Apex Architects', category: 'Digital Product', imageUrl: 'https://picsum.photos/id/48/800/1000' },
  { id: 4, title: 'Cipher Systems', category: 'Brand Strategy', imageUrl: 'https://picsum.photos/id/56/800/1000' },
];

const WorkGrid: React.FC = () => {
  return (
    <section id="work" className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 mb-section-mobile md:mb-section-desktop">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <Reveal>
          <h2 className="text-[48px] md:text-[64px] font-bold leading-none text-borges-text">
            SELECTED<br/>WORK
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <a href="#" className="text-borges-text hover:text-borges-accent transition-colors text-sm uppercase font-bold tracking-widest border-b border-borges-text/30 pb-1">
            View All Projects
          </a>
        </Reveal>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
        {projects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.1}>
            <div className="group cursor-pointer block">
              {/* Image Container */}
              <div className="relative w-full aspect-[4/5] rounded-4xl overflow-hidden mb-8">
                <div className="absolute inset-0 bg-borges-accent/20 opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
                />
                
                {/* Floating Action */}
                <div className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <ArrowUpRight className="text-white w-5 h-5" />
                </div>
              </div>

              {/* Content */}
              <div className="flex justify-between items-start">
                <div>
                   <h3 className="text-3xl font-bold uppercase mb-2 group-hover:text-borges-accent transition-colors duration-300">{project.title}</h3>
                   <span className="text-sm uppercase tracking-widest text-borges-text/60">{project.category}</span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

    </section>
  );
};

export default WorkGrid;