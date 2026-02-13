
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 md:py-60 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-gold/50"></div>
              <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold">Project Intake</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-10 leading-tight">
              Initiate Your <br /> <span className="italic text-slate-500 font-light">Architectural Legacy</span>
            </h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed mb-16 max-w-md opacity-80">
              Our private concierge is ready to discuss your vision. Secure a consultation for your next landmark development.
            </p>

            <div className="space-y-12">
              {[
                { Icon: MapPin, title: "Global Headquarters", detail: "700 Avenue of the Americas, Suite 100, NY" },
                { Icon: Phone, title: "High-Discretion Line", detail: "+1 (212) 555-8000" },
                { Icon: Mail, title: "Inquiry Desk", detail: "concierge@aurelia.com" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-8 group"
                >
                  <div className="w-14 h-14 bg-slate-900 border border-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-slate-950 transition-all duration-500">
                    <item.Icon size={22} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-lg mb-2 tracking-wide group-hover:text-gold transition-colors">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-light tracking-wider">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="bg-slate-900/40 backdrop-blur-2xl p-12 lg:p-20 border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.4)] relative"
          >
            {/* Ambient Light Effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-[80px]"></div>

            <form className="space-y-10 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-gold transition-all duration-500 placeholder:text-slate-700 placeholder:uppercase placeholder:text-[9px] placeholder:tracking-[0.4em]"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-700 group-hover:w-full"></div>
                </div>
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-gold transition-all duration-500 placeholder:text-slate-700 placeholder:uppercase placeholder:text-[9px] placeholder:tracking-[0.4em]"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-700 group-hover:w-full"></div>
                </div>
              </div>

              <div className="relative group">
                <select className="w-full bg-transparent border-b border-white/10 py-4 text-slate-500 focus:outline-none focus:border-gold transition-all duration-500 appearance-none uppercase text-[9px] tracking-[0.4em]">
                  <option className="bg-slate-950">Select Interest</option>
                  <option className="bg-slate-950">Global Landmarks</option>
                  <option className="bg-slate-950">Bespoke Residential</option>
                  <option className="bg-slate-950">Strategic Advisory</option>
                </select>
                <div className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-700 group-hover:w-full"></div>
              </div>

              <div className="relative group">
                <textarea
                  rows={4}
                  placeholder="Project Vision"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-gold transition-all duration-500 resize-none placeholder:text-slate-700 placeholder:uppercase placeholder:text-[9px] placeholder:tracking-[0.4em]"
                ></textarea>
                <div className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-700 group-hover:w-full"></div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gold text-slate-950 font-bold py-6 uppercase tracking-[0.5em] text-[10px] hover:bg-white transition-all duration-500"
              >
                Initiate Dialogue
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Cinematic Map Reveal */}
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          whileInView={{ clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true }}
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mt-32 h-[500px] w-full grayscale contrast-125 opacity-40 hover:grayscale-0 hover:opacity-80 transition-all duration-[2s] overflow-hidden border border-white/5"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1651842000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
