import React from 'react';
import { Reveal } from './ui/Reveal';
import Button from './ui/Button';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 mb-hero-bottom">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Info */}
        <div className="flex flex-col justify-between">
          <Reveal>
            <h2 className="text-[48px] md:text-[80px] font-bold text-borges-text uppercase leading-[0.9] mb-12">
              Have questions?<br/><span className="text-borges-text/40">Let's Talk.</span>
            </h2>
          </Reveal>
          
          <div className="space-y-8">
            <Reveal delay={0.2}>
              <div>
                <h4 className="text-sm uppercase tracking-widest text-borges-accent mb-2">Email</h4>
                <a href="mailto:hello@borges.creative" className="text-2xl font-bold hover:text-white transition-colors">hello@borges.creative</a>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div>
                <h4 className="text-sm uppercase tracking-widest text-borges-accent mb-2">Office</h4>
                <p className="text-xl text-borges-text/80">142 W 57th St,<br/>New York, NY 10019</p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-[#222] p-8 md:p-12 rounded-[32px] border border-white/5">
           <form className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-borges-text/60">Name</label>
                  <input type="text" className="w-full bg-[#1C1C1C] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-borges-accent transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-borges-text/60">Email</label>
                  <input type="email" className="w-full bg-[#1C1C1C] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-borges-accent transition-colors" placeholder="john@company.com" />
                </div>
             </div>
             
             <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-borges-text/60">Budget Range</label>
                <select className="w-full bg-[#1C1C1C] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-borges-accent transition-colors appearance-none">
                  <option>$25k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k+</option>
                </select>
             </div>

             <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-borges-text/60">Message</label>
                <textarea rows={4} className="w-full bg-[#1C1C1C] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-borges-accent transition-colors" placeholder="Tell us about your project..."></textarea>
             </div>

             <div className="pt-4">
               <Button className="w-full justify-center">Send Inquiry</Button>
             </div>
           </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;