
import React from 'react';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-transparent">
      {/* Header Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.6em] text-xs block mb-8"
          >
            About Aurelia
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-serif font-bold text-white mb-16 leading-none"
          >
            The Art of <br /> <span className="text-gold italic">Endurance.</span>
          </motion.h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="aspect-[16/9] overflow-hidden">
              <motion.img 
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2 }}
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=1200" 
                alt="Architecture Detail" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-2xl font-serif text-slate-300 mb-8 italic">
                "We don't just build skyscrapers; we craft monuments to human achievement."
              </p>
              <p className="text-slate-500 font-light leading-relaxed">
                Founded in 1999, Aurelia has grown from a boutique architectural studio in Milan to a global powerhouse in luxury construction. Our journey has been defined by a relentless pursuit of perfection and a refusal to compromise on structural integrity or aesthetic vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-900/50 py-32 mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Precision", desc: "Every millimeter matters. We use aerospace-grade surveying and artisanal crafting techniques." },
              { title: "Innovation", desc: "From self-healing concrete to smart-glass facades, we integrate the future into every foundation." },
              { title: "Legacy", desc: "We design structures to last centuries, ensuring your investment becomes a landmark for future generations." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="border-l border-gold/30 pl-8"
              >
                <h3 className="text-2xl font-serif text-white mb-4">{value.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <h2 className="text-4xl font-serif text-white mb-16">The Visionaries</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Julian Aurel", role: "Chief Architect", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
            { name: "Sarah Vance", role: "Director of Engineering", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
            { name: "Marco Rossi", role: "Head of Design", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
            { name: "Elena Cho", role: "Sustainability Lead", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
          ].map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-500">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-1">{member.name}</h4>
              <p className="text-gold text-xs uppercase tracking-widest">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
