
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '../constants';

const StatCounter: React.FC<{ value: number; suffix: string; label: string; index: number }> = ({ value, suffix, label, index }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2500;
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 1 }}
      className="text-center p-12 bg-slate-900/40 backdrop-blur-md border border-white/5 relative group hover:border-gold/20 transition-all duration-700"
    >
      <div className="text-5xl md:text-7xl font-serif text-white mb-6 tracking-tighter transition-colors group-hover:text-gold">
        {count}{suffix}
      </div>
      <div className="h-px w-8 bg-gold/30 mx-auto mb-6 group-hover:w-16 transition-all duration-700"></div>
      <p className="text-slate-500 uppercase tracking-[0.4em] text-[10px] font-bold">{label}</p>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-4 h-4 border-r border-t border-white/0 group-hover:border-gold/20 transition-all duration-700"></div>
    </motion.div>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="py-32 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <StatCounter key={stat.id} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
