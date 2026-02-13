
import React from 'react';
import { motion } from 'framer-motion';

interface AboutProps {
  onLearnMore?: () => void;
}

const About: React.FC<AboutProps> = ({ onLearnMore }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="about" className="py-32 md:py-56 bg-transparent relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Content Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-gold/50"></div>
              <span className="text-xs uppercase tracking-[0.5em] text-gold font-medium">The Aurelia Philosophy</span>
            </motion.div>

            <motion.h2 variants={itemVariants} className="text-4xl md:text-7xl font-serif leading-[1.1] text-white mb-10 tracking-tight">
              Crafting Legacies Through <br />
              <span className="italic text-slate-400 font-light">Ethereal</span> Precision.
            </motion.h2>

            <motion.p variants={itemVariants} className="text-slate-400 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-xl opacity-80">
              We don't just build; we orchestrate symphonies of stone and glass. Each project is a testament to our commitment to timeless elegance and structural innovation.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-10 py-10 border-t border-white/5">
              <div className="group transition-transform duration-500 hover:-translate-y-2">
                <h4 className="text-white font-serif text-xl mb-3 tracking-wide">Heritage</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed">Twenty-five years of redefined excellence across global skylines, from London to Dubai.</p>
              </div>
              <div className="group transition-transform duration-500 hover:-translate-y-2">
                <h4 className="text-white font-serif text-xl mb-3 tracking-wide">Future-Proof</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed">Integrating quantum architecture principles with carbon-neutral structural delivery.</p>
              </div>
            </motion.div>

            <motion.button
              variants={itemVariants}
              onClick={onLearnMore}
              className="group relative inline-flex items-center gap-6 py-4 px-2 text-gold uppercase tracking-[0.3em] font-bold text-xs"
            >
              <span>Our Evolutionary Journey</span>
              <div className="w-16 h-px bg-gold/30 group-hover:w-24 group-hover:bg-gold transition-all duration-500"></div>
              <motion.div
                className="absolute inset-0 border border-gold/0 group-hover:border-gold/20 transition-all duration-500 scale-110 group-hover:scale-100"
              />
            </motion.button>
          </motion.div>

          {/* Image Side with Reveal Mask */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
            className="relative"
          >
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 1.8, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
              className="aspect-[4/5] overflow-hidden rounded-sm relative group cursor-none"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000"
                alt="Luxury Interior"
                className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-[2s]"
                whileHover={{ scale: 1.05 }}
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            </motion.div>

            {/* Float Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="absolute -bottom-12 -left-12 hidden xl:block w-72 p-10 bg-slate-900/90 backdrop-blur-xl border-l-[1px] border-t-[1px] border-gold/30 shadow-[40px_40px_80px_rgba(0,0,0,0.5)]"
            >
              <div className="w-8 h-8 mb-6 border border-gold/50 flex items-center justify-center">
                <div className="w-1 h-1 bg-gold"></div>
              </div>
              <p className="text-white text-lg font-serif italic mb-4 leading-relaxed tracking-wide">"True luxury is found in the details that most never notice."</p>
              <div className="h-px w-10 bg-gold/50 mb-4"></div>
              <p className="text-gold text-[9px] uppercase tracking-[0.4em] font-medium">— Aurelia Design Principle</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
