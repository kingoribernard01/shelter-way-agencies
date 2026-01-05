
import React from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Handshake, 
  Clock, 
  HeartHandshake, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

const ReasonCard: React.FC<{ 
  icon: React.ReactNode, 
  title: string, 
  description: string 
}> = ({ icon, title, description }) => (
  <div className="group p-8 bg-slate-800/40 border border-slate-700/50 rounded-3xl hover:bg-slate-800 hover:border-emerald-500/50 transition-all duration-300">
    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h4 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h4>
    <p className="text-slate-400 text-sm leading-relaxed font-medium">
      {description}
    </p>
  </div>
);

const WhyUs: React.FC = () => {
  const reasons = [
    { 
      icon: <MapPin className="w-6 h-6" />, 
      title: "Local Market Expertise",
      description: "Deep-rooted knowledge of Githurai 45 and surrounding areas ensuring accurate pricing and strategy."
    },
    { 
      icon: <Handshake className="w-6 h-6" />, 
      title: "Reliable Management",
      description: "Professional rent collection and tenant accountability systems built for maximum landlord security."
    },
    { 
      icon: <ShieldCheck className="w-6 h-6" />, 
      title: "Transparent & Honest",
      description: "Ethical dealings with clear communication and meticulous documentation in every property transaction."
    },
    { 
      icon: <HeartHandshake className="w-6 h-6" />, 
      title: "Client-Focused",
      description: "Personalized solutions tailored to the unique goals of landlords, tenants, buyers, and sellers alike."
    },
    { 
      icon: <Clock className="w-6 h-6" />, 
      title: "Efficient & Responsive",
      description: "Fast response times and hands-on support from our team whenever you or your tenants need assistance."
    },
    { 
      icon: <Sparkles className="w-6 h-6" />, 
      title: "Absolute Peace of Mind",
      description: "We handle the complexities of property management so you can enjoy your investment worry-free."
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-slate-950 text-white overflow-hidden relative">
      {/* Decorative Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            The Gold Standard in <span className="text-emerald-400">Local Real Estate</span>
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            We bridge the gap between property ownership and professional ease, answering the call for trust in every interaction.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {reasons.map((reason, idx) => (
            <ReasonCard key={idx} {...reason} />
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between p-10 bg-gradient-to-r from-slate-900 to-slate-800 rounded-[2.5rem] border border-slate-700/50 shadow-2xl">
          <div className="mb-8 md:mb-0">
            <h4 className="text-2xl font-bold text-white mb-2">Work With a Team You Can Trust</h4>
            <p className="text-slate-400">Let Shelter Way Agencies handle your property needs with professional care.</p>
          </div>
          <a 
            href="#contact" 
            className="group inline-flex items-center space-x-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-600/20 transform hover:-translate-y-1"
          >
            <span>Partner With Us Today</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
