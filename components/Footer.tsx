
import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { View } from '../App';

interface FooterProps {
  setView: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-transparent border-t border-white/5 py-32 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="flex flex-col">
            <button onClick={() => setView('home')} className="flex flex-col mb-8 text-left group">
              <span className="text-4xl font-serif font-bold text-white group-hover:text-gold transition-colors duration-500">AURELIA</span>
              <span className="text-[10px] tracking-[0.6em] uppercase text-slate-600 mt-2 font-medium">Est. MCMXCIX</span>
            </button>
            <p className="text-slate-500 text-sm font-light leading-relaxed max-w-xs opacity-70">
              Choreographing structural symphonies since 1999. Licensed globally for the delivery of iconic luxury structures.
            </p>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-[0.5em] text-[9px] mb-10">The Firm</h4>
            <ul className="space-y-6">
              <li><button onClick={() => setView('about')} className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">Our Heritage</button></li>
              <li><a href="#services" className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">Bespoke Services</a></li>
              <li><a href="#process" className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">The Method</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">Contact Concierge</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-[0.5em] text-[9px] mb-10">Governance</h4>
            <ul className="space-y-6">
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">Privacy Protocol</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">Terms of Excellence</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-all duration-300 font-light hover:translate-x-2 inline-block">Safety Compliance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-[0.5em] text-[9px] mb-10">Connected</h4>
            <div className="flex gap-6 mb-12">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 flex items-center justify-center bg-transparent border border-white/5 text-slate-500 hover:text-gold hover:border-gold/30 hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] transition-all duration-500 rounded-full"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <div>
              <p className="text-[9px] text-slate-600 uppercase tracking-[0.4em] mb-4">Elite Communiqué</p>
              <div className="flex border-b border-white/10 py-3 group">
                <input type="email" placeholder="Email" className="bg-transparent text-sm w-full focus:outline-none text-white placeholder:text-slate-800" />
                <button className="text-gold text-lg font-light group-hover:translate-x-2 transition-transform duration-500">→</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-[9px] text-slate-700 font-bold tracking-[0.5em] uppercase">
            © 2024 AURELIA ARCHITECTURAL CONSTRUCTION.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-10 h-px bg-gold/30"></div>
            <p className="text-[9px] text-gold/60 tracking-[0.3em] font-serif uppercase italic">
              Gold-Standard Precision
            </p>
            <div className="w-10 h-px bg-gold/30"></div>
          </div>
        </div>
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-gold/5 blur-[120px] pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
