
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax effects
  const yImage = useTransform(scrollY, [0, 800], [0, 250]);
  const yText = useTransform(scrollY, [0, 800], [0, -100]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);
  const scaleImage = useTransform(scrollY, [0, 800], [1.1, 1.2]);

  // Mouse Tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden perspective-1000"
    >
      {/* Background with Cinematic Reveal & Floating Motion */}
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          style={{ y: yImage, scale: scaleImage }}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="h-[120%] w-full"
        >
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Architecture"
            className="h-full w-full object-cover filter brightness-[0.4]"
          />
        </motion.div>
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/60"></div>
      </motion.div>

      {/* Hero Content with 3D Tilt */}
      <motion.div
        style={{
          opacity: opacityText,
          y: yText,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative z-10 text-center px-6 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-gold overflow-hidden"
        >
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-white"
          />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="block text-gold text-[10px] md:text-xs uppercase mb-8 tracking-[0.8em] font-medium"
        >
          Distinctive Architectural Legacy
        </motion.span>

        <div className="relative mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1 }}
            className="text-6xl md:text-[8rem] font-serif font-bold text-white leading-[0.85] tracking-tight"
          >
            AURELIA <br /> <span className="text-gold italic font-light tracking-tighter">Est. 1999</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mb-14 font-light tracking-[0.2em] leading-relaxed uppercase opacity-80"
        >
          Sculpting high-performance structures that define the modern standard of luxury.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-10"
        >
          <a
            href="#services"
            className="group relative px-14 py-6 text-slate-950 font-bold uppercase tracking-[0.4em] text-[10px] transition-all duration-700"
          >
            <div className="absolute inset-0 bg-gold translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></div>
            <div className="absolute inset-0 bg-white group-hover:bg-gold transition-colors duration-300"></div>
            <span className="relative z-10">Discover Services</span>
          </a>
          <a
            href="#contact"
            className="group px-14 py-6 border border-white/20 text-white font-bold uppercase tracking-[0.4em] text-[10px] hover:border-gold hover:text-gold transition-all duration-500 bg-white/5 backdrop-blur-md overflow-hidden relative"
          >
            <span className="relative z-10">Consultation</span>
            <motion.div
              className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
            />
          </a>
        </motion.div>
      </motion.div>

      {/* Interactive Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 group cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[8px] uppercase tracking-[0.6em] text-slate-500 group-hover:text-gold transition-colors">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold/50 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
