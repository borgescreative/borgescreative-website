import React from 'react';
import { NavItem } from '../types';

const links: NavItem[] = [
  { label: 'Work', href: '#' },
  { label: 'Services', href: '#' },
  { label: 'Agency', href: '#' },
  { label: 'Careers', href: '#' },
];

const socials = ['Instagram', 'Twitter', 'LinkedIn', 'Behance'];

const Footer: React.FC = () => {
  return (
    <footer className="bg-borges-bg pt-20 pb-10 border-t border-white/10">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-6">
            <h2 className="text-[12vw] md:text-[140px] font-extrabold uppercase leading-[0.8] tracking-tighter text-borges-text opacity-10 select-none">
              BORGES
            </h2>
          </div>
          
          <div className="md:col-span-3 pt-4">
             <h4 className="text-sm uppercase tracking-widest text-white mb-6 font-bold">Sitemap</h4>
             <ul className="space-y-4">
               {links.map(link => (
                 <li key={link.label}>
                   <a href={link.href} className="text-borges-text/60 hover:text-borges-secondary transition-colors">{link.label}</a>
                 </li>
               ))}
             </ul>
          </div>

          <div className="md:col-span-3 pt-4">
             <h4 className="text-sm uppercase tracking-widest text-white mb-6 font-bold">Socials</h4>
             <ul className="space-y-4">
               {socials.map(social => (
                 <li key={social}>
                   <a href="#" className="text-borges-text/60 hover:text-borges-secondary transition-colors">{social}</a>
                 </li>
               ))}
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs text-borges-text/40 uppercase tracking-widest">
          <p>© 2024 Borges Creative. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;