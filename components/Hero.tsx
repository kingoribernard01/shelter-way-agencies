
import React from 'react';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">
      {/* Background with high-impact overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Real Estate Development" 
          className="w-full h-full object-cover opacity-40 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/90 to-emerald-950/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="max-w-3xl animate-[fade-in-up_0.8s_ease-out]">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-bold tracking-widest uppercase">Githurai 45 • Nairobi • Reliable</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.05] tracking-tight mb-8">
            Trusted Property <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
              Solutions You Can Rely On
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl font-medium">
            Shelter Way Agencies provides professional property management, rental services, and reliable buying & selling of land and property in Githurai 45 and surrounding areas.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5 mb-12">
            <a 
              href="#services" 
              className="group px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-600/30"
            >
              <span>View Our Services</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-10 py-5 bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700 backdrop-blur-md rounded-2xl font-bold flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-1"
            >
              <Phone className="w-5 h-5" />
              <span>Contact Us</span>
            </a>
          </div>

          <div className="flex items-center space-x-6 py-6 border-t border-slate-800/50">
             <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">
                Reliable • Transparent • Locally Trusted
             </p>
          </div>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 -right-64 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] -z-0"></div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes subtle-zoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
      `}} />
    </section>
  );
};

export default Hero;
