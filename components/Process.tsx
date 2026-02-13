
import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    no: "01",
    title: "Ethereal Insight",
    desc: "A deep immersion into the architectural soul, where raw vision meets strategic discovery."
  },
  {
    no: "02",
    title: "Master Drafting",
    desc: "Visionary blueprints that choreograph light, space, and structural audacity."
  },
  {
    no: "03",
    title: "Obsessive Craft",
    desc: "Surgical execution by master artisans, utilizing quantum precision in every beam."
  },
  {
    no: "04",
    title: "The Unveiling",
    desc: "A final cinematic revelation of a landmark built to outlast the generations."
  }
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-32 md:py-60 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-28">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-8"
          />
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.6em" }}
            viewport={{ once: true }}
            className="text-gold uppercase text-[10px] block mb-6 font-bold"
          >
            The Aurelia Method
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-serif text-white tracking-tight"
          >
            Symmetry in <span className="italic text-slate-500 font-light">Execution</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          <div className="hidden lg:block absolute top-20 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 group"
            >
              <div className="w-24 h-24 bg-slate-900/50 backdrop-blur-xl border border-white/5 flex items-center justify-center mb-10 group-hover:border-gold/50 transition-all duration-700 relative overflow-hidden">
                <span className="text-4xl font-serif text-white/20 group-hover:text-gold transition-colors duration-700 z-10">{step.no}</span>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-dashed border-white/5 opacity-0 group-hover:opacity-40 transition-opacity"
                />
              </div>
              <h3 className="text-2xl font-serif text-white mb-6 tracking-wide group-hover:text-gold transition-colors duration-500">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-[1.8] font-light opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
