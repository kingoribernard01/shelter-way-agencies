
import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const PropertyCard: React.FC<{ 
  url: string; 
  title: string; 
  caption: string;
}> = ({ url, title, caption }) => (
  <div className="group relative h-[450px] overflow-hidden rounded-[2rem] shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
    <img 
      src={url} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-emerald-400 font-bold text-xs uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity">Our Expertise</p>
        <h4 className="text-2xl font-bold mb-2 leading-tight">{title}</h4>
        <p className="text-slate-200 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity delay-100">{caption}</p>
      </div>
    </div>
  </div>
);

const Gallery: React.FC = () => {
  const experiences = [
    { url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800", title: "Residential Rentals", caption: "Property management done right, ensuring quality living standards." },
    { url: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800", title: "Modern Management", caption: "Your property, handled professionally with 24/7 oversight." },
    { url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800", title: "Prime Land Plots", caption: "Protecting your investment every step of the way with verified land." },
    { url: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&q=80&w=800", title: "Client Relations", caption: "Building trust through transparent and ethical property transactions." },
  ];

  return (
    <section id="experience" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Property <span className="text-emerald-600">Experience</span></h2>
          <p className="text-lg text-slate-500 leading-relaxed font-medium">Managing, renting, and selling property with professionalism, transparency, and care.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, idx) => (<PropertyCard key={idx} {...exp} />))}
        </div>
        <div className="mt-20 relative bg-slate-50 rounded-[3rem] p-8 md:p-12 border border-slate-100 overflow-hidden group">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl"><CheckCircle2 className="w-8 h-8" /></div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-2 italic">"Our commitment is to protect your investment and maximize returns."</p>
                <p className="text-emerald-600 font-bold text-sm uppercase tracking-widest">The Shelter Way Promise</p>
              </div>
            </div>
            <a href="#contact" className="px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl flex items-center space-x-3 transition-all transform hover:-translate-y-1 group/btn">
              <span>Let Us Manage Your Property</span>
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
