
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-32 md:py-60 bg-transparent overflow-hidden relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-6"
          >
            The Circle of Trust
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-serif text-white tracking-tight"
          >
            Refined Perspectives
          </motion.h2>
        </div>

        <div className="relative min-h-[500px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-4xl"
            >
              <div className="relative inline-block mb-12">
                <span className="text-8xl md:text-[12rem] font-serif text-gold/5 leading-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none">"</span>
                <p className="text-2xl md:text-4xl font-serif italic text-white leading-[1.6] relative z-10 px-4 md:px-0">
                  {TESTIMONIALS[current].content}
                </p>
              </div>

              <div className="flex flex-col items-center mt-12">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mb-6"
                >
                  <img
                    src={TESTIMONIALS[current].image}
                    alt={TESTIMONIALS[current].name}
                    className="w-20 h-20 rounded-full grayscale hover:grayscale-0 transition-all duration-700 object-cover border border-white/10"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gold flex items-center justify-center text-slate-950 font-bold text-[8px]">A</div>
                </motion.div>
                <h4 className="text-white text-lg font-serif tracking-widest mb-2">{TESTIMONIALS[current].name}</h4>
                <div className="h-px w-8 bg-gold/50 mb-2"></div>
                <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-medium">{TESTIMONIALS[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation with Magnetic Feel */}
          <div className="flex justify-center gap-12 mt-24">
            <button
              onClick={prev}
              className="group relative w-16 h-16 flex items-center justify-center text-slate-500 hover:text-gold transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 border border-white/5 group-hover:border-gold/30 transition-all duration-500 rotate-45 group-hover:rotate-0"></div>
              <ChevronLeft size={20} className="relative z-10" />
            </button>
            <button
              onClick={next}
              className="group relative w-16 h-16 flex items-center justify-center text-slate-500 hover:text-gold transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 border border-white/5 group-hover:border-gold/30 transition-all duration-500 rotate-45 group-hover:rotate-0"></div>
              <ChevronRight size={20} className="relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
