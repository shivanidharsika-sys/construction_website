
import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <motion.h1 
          className="text-4xl md:text-6xl font-serif font-bold tracking-widest text-gold mb-4"
          animate={{ letterSpacing: ["0.2em", "0.5em", "0.2em"] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          AURELIA
        </motion.h1>
        <motion.div 
          className="w-48 h-[1px] bg-slate-800 relative overflow-hidden"
        >
          <motion.div 
            className="absolute inset-0 bg-gold"
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
        <p className="mt-4 text-xs tracking-[0.3em] uppercase text-slate-500">Excellence in Craft</p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
