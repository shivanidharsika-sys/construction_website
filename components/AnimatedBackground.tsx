
import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Randomized Stardust Dots
  const stardust = useMemo(() =>
    [...Array(60)].map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 0.5,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * -20,
      // Random movement deltas
      xMove: (Math.random() - 0.5) * 100,
      yMove: (Math.random() - 0.5) * 100,
      glow: Math.random() > 0.8 ? 'gold' : 'white',
    })), []);

  return (
    <div className="fixed inset-0 -z-20 bg-[#020617] overflow-hidden pointer-events-none">
      {/* Liquid Flowing Shapes */}
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        <motion.div
          animate={{
            x: [-150, 150, -80, -150],
            y: [-80, 80, 150, -80],
            scale: [1, 1.3, 0.9, 1],
            rotate: [0, 90, 180, 360],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[30%] -left-[20%] w-[120%] h-[120%] bg-blue-900/10 rounded-[50%_50%_50%_50%_/_50%_50%_50%_50%] blur-[200px] opacity-30"
        />
        <motion.div
          animate={{
            x: [150, -150, 80, 150],
            y: [80, -150, 80, 80],
            scale: [1, 0.8, 1.2, 1],
            rotate: [0, -120, -240, -360],
          }}
          transition={{
            duration: 70,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-[40%] -right-[20%] w-[130%] h-[130%] bg-indigo-900/10 rounded-[50%_50%_50%_50%_/_50%_50%_50%_50%] blur-[220px] opacity-25"
        />
      </motion.div>

      {/* Randomized Stardust System */}
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        {stardust.map((dot) => (
          <motion.div
            key={dot.id}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 0.6, 0],
              x: [0, dot.xMove],
              y: [0, dot.yMove],
            }}
            transition={{
              duration: dot.duration,
              delay: dot.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: 'absolute',
              top: dot.top,
              left: dot.left,
              width: dot.size,
              height: dot.size,
              background: dot.glow === 'gold'
                ? 'radial-gradient(circle, rgba(212,175,55,1) 0%, transparent 80%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 80%)',
              borderRadius: '50%',
              boxShadow: dot.glow === 'gold'
                ? '0 0 10px rgba(212, 175, 55, 0.4)'
                : '0 0 8px rgba(255, 255, 255, 0.2)',
            }}
          />
        ))}
      </motion.div>

      {/* Cinematic Light streaks */}
      <motion.div style={{ y: y3 }} className="absolute inset-0">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: "-150%", opacity: 0 }}
            animate={{
              x: "250%",
              opacity: [0, 0.15, 0]
            }}
            transition={{
              duration: 20 + i * 8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 10,
            }}
            className="absolute h-[1px] w-[80%] bg-gradient-to-r from-transparent via-white/10 to-transparent"
            style={{ top: `${15 + i * 25}%`, transform: `rotate(${i * 5 - 10}deg)` }}
          />
        ))}
      </motion.div>

      {/* Performance Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

export default AnimatedBackground;
