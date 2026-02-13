
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 md:py-60 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-px bg-gold/50"></div>
              <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold">Solutions Mastery</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl font-serif text-white leading-tight"
            >
              Bespoke <br /> Architectural <span className="text-slate-500 italic font-light">Services</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-sm uppercase tracking-[0.2em] max-w-xs mb-4 opacity-60"
          >
            Delivering iconic structural solutions with a focus on high-discretion luxury.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[500px] bg-slate-900 overflow-hidden rounded-sm cursor-pointer"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-[1.5s]"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    y: [0, -15, 0],
                  }}
                  transition={{
                    duration: 5 + index,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              </div>

              {/* Glass Content Overlay */}
              <div className="absolute inset-0 z-10 p-10 flex flex-col justify-end">
                <div className="relative translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block opacity-0 group-hover:opacity-100 transition-opacity duration-700">Service 0{index + 1}</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-6 tracking-wide group-hover:text-gold transition-colors duration-500">{service.title}</h3>
                  <div className="h-px w-0 bg-gold group-hover:w-full transition-all duration-700 mb-6"></div>
                  <p className="text-slate-300 font-light text-sm leading-relaxed mb-10 opacity-0 group-hover:opacity-80 transition-opacity duration-500 delay-100 line-clamp-3">
                    {service.description}
                  </p>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-white text-[10px] uppercase tracking-[0.3em] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"
                  >
                    <span>View Detail</span>
                    <div className="w-10 h-px bg-white/30 group-hover:w-16 group-hover:bg-gold transition-all duration-500"></div>
                  </motion.div>
                </div>
              </div>

              {/* Edge Lighting Effect */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-all duration-700 pointer-events-none z-20 scale-105 group-hover:scale-100"></div>
            </motion.div>
          ))}

          {/* Custom Advisory Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col items-start justify-between p-12 bg-slate-950/40 border border-white/5 backdrop-blur-sm group hover:border-gold/20 transition-all duration-500 relative overflow-hidden h-[500px]"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 border border-gold/30 mb-10 flex items-center justify-center">
                <div className="w-2 h-2 bg-gold animate-pulse"></div>
              </div>
              <h3 className="text-3xl font-serif text-white mb-6 leading-tight">Master <br /> Strategic Advisory</h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed mb-8 opacity-70">Offering private council for complex development portfolios and generational architectural planning.</p>
            </div>

            <a href="#contact" className="relative z-10 group-hover:text-gold transition-colors inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold">
              Initiate Inquiry
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </a>

            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-[60px] group-hover:bg-gold/10 transition-all duration-1000"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
