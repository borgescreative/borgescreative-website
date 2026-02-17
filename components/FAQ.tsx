import React, { useState } from 'react';
import { Reveal } from './ui/Reveal';
import { FAQItem } from '../types';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs: FAQItem[] = [
  { question: "What is your typical project timeline?", answer: "Most branding and web projects take between 8-12 weeks from kickoff to launch. Complex platforms may take longer." },
  { question: "Do you work with startups?", answer: "Yes, we love working with ambitious founders. We have specific packages designed for Series A and B startups." },
  { question: "What is your pricing structure?", answer: "Engagements typically start at $25k. We work on a project basis or retainer for ongoing growth partnerships." },
  { question: "Do you handle backend development?", answer: "We specialize in frontend creative engineering, but partner with robust backend teams for full-stack needs." },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 mb-section-mobile md:mb-section-desktop grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <Reveal>
          <h2 className="text-[48px] font-bold text-borges-text mb-6">COMMON<br/>QUESTIONS</h2>
          <p className="text-borges-text/60">Everything you need to know about how we work.</p>
        </Reveal>
      </div>

      <div className="lg:col-span-7 flex flex-col gap-4">
        {faqs.map((faq, idx) => (
          <Reveal key={idx} delay={idx * 0.1} width="100%">
            <div 
              className={`rounded-2xl transition-all duration-400 border ${
                openIndex === idx 
                  ? 'bg-[#222] border-borges-accent/30' 
                  : 'bg-[#1e1e1e] border-transparent hover:bg-[#252525]'
              }`}
            >
              <button 
                onClick={() => toggle(idx)}
                className="w-full p-8 flex justify-between items-center text-left"
              >
                <span className={`text-xl font-bold ${openIndex === idx ? 'text-white' : 'text-borges-text'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`transition-transform duration-400 ${openIndex === idx ? 'rotate-180 text-borges-accent' : 'text-borges-text/50'}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-8 pb-8 text-borges-text/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default FAQ;