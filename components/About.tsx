
import React from 'react';
import { MapPin, Building2, ShieldCheck, Users } from 'lucide-react';

const ValueHighlight: React.FC<{ icon: React.ReactNode, title: string }> = ({ icon, title }) => (
  <div className="flex items-center space-x-3 p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/50 hover:bg-emerald-50 transition-colors">
    <div className="text-emerald-600">
      {icon}
    </div>
    <span className="font-bold text-slate-800 text-sm">{title}</span>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-100/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional Real Estate Team" 
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-sm font-bold uppercase tracking-widest mb-1 opacity-80">Established & Reliable</p>
                <p className="text-2xl font-bold">Serving Githurai 45 with Excellence</p>
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block animate-bounce-slow">
              <div className="text-emerald-600 text-4xl font-extrabold mb-1">Local</div>
              <div className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Market Experts</div>
            </div>
          </div>

          {/* Text Content Side */}
          <div className="flex flex-col order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 mb-6 w-fit">
              <span className="text-[10px] font-bold uppercase tracking-widest">Who We Are</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight leading-tight">
              About <span className="text-emerald-600">Shelter Way Agencies</span>
            </h2>

            <div className="space-y-6 mb-12">
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Shelter Way Agencies is a locally established real estate agency serving Githurai 45 and surrounding areas with reliable, professional property solutions. We specialize in comprehensive property management, seamless rental services, and trustworthy land and property transactions.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our commitment to transparency and accountability has made us a preferred partner for landlords, tenants, buyers, and sellers. We don't just manage properties; we build long-term relationships based on results and professional integrity, ensuring every client feels heard and every investment is protected.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ValueHighlight 
                icon={<MapPin className="w-5 h-5" />} 
                title="Trusted Local Expertise" 
              />
              <ValueHighlight 
                icon={<Building2 className="w-5 h-5" />} 
                title="Professional Management" 
              />
              <ValueHighlight 
                icon={<ShieldCheck className="w-5 h-5" />} 
                title="Transparent Transactions" 
              />
              <ValueHighlight 
                icon={<Users className="w-5 h-5" />} 
                title="Client-Focused Service" 
              />
            </div>
            
            <div className="mt-12 flex items-center space-x-6">
              <a href="#services" className="px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all transform hover:-translate-y-1">
                Our Services
              </a>
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    className="w-10 h-10 rounded-full border-4 border-slate-50" 
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt="Team member" 
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-emerald-600 border-4 border-slate-50 flex items-center justify-center text-[10px] text-white font-bold">
                  +12
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default About;
