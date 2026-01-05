
import React from 'react';
import { Building2, Key, Home, Compass, ArrowUpRight, ShieldCheck, Zap, BarChart3, Users } from 'lucide-react';

const ServiceCard: React.FC<{ 
  icon: React.ReactNode, 
  title: string, 
  description: string,
  benefit: string,
  badge?: string
}> = ({ icon, title, description, benefit, badge }) => (
  <div className="group relative bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-900/5 hover:border-emerald-100 transition-all duration-500 flex flex-col h-full">
    {badge && (
      <div className="absolute -top-3 right-8 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
        {badge}
      </div>
    )}
    
    <div className="w-14 h-14 rounded-2xl bg-slate-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center mb-8 transition-all duration-500 transform group-hover:rotate-6">
      {icon}
    </div>

    <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors">{title}</h4>
    
    <p className="text-slate-500 text-sm leading-relaxed mb-6">
      {description}
    </p>

    <div className="mt-auto">
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
        </div>
        <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">{benefit}</span>
      </div>
      
      <a href="#contact" className="inline-flex items-center text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors group/link">
        <span>Learn More</span>
        <ArrowUpRight className="w-4 h-4 ml-1 transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
      </a>
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-50/30 -skew-x-12 transform translate-x-1/2 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 mb-4 border border-emerald-100">
            <Zap className="w-3 h-3" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Our Expertise</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Professional Real Estate <span className="text-emerald-600">Solutions</span>
          </h3>
          <p className="text-lg text-slate-500 leading-relaxed">
            Elevated property services designed for transparency, maximum returns, and absolute peace of mind for the modern investor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard 
            icon={<Building2 className="w-7 h-7" />}
            title="Property Management"
            badge="Premium"
            description="Comprehensive oversight including timely rent collection and remittance, professional maintenance, and rigorous tenant vetting protocols."
            benefit="Absolute Peace of Mind"
          />
          <ServiceCard 
            icon={<Key className="w-7 h-7" />}
            title="Rental & Letting"
            description="High-impact marketing of vacant units and professional tenant placement to ensure consistent occupancy and reliable rental income."
            benefit="Optimized Occupancy"
          />
          <ServiceCard 
            icon={<Home className="w-7 h-7" />}
            title="Buying & Selling"
            description="Facilitating safe, transparent land and residential property transactions with verified documentation and expert valuation guidance."
            benefit="Secure Transactions"
          />
          <ServiceCard 
            icon={<Compass className="w-7 h-7" />}
            title="Investment Advisory"
            description="Data-driven insights on Githurai 45 market trends to assist landlords and buyers in making informed capital growth decisions."
            benefit="Strategic ROI"
          />
        </div>

        {/* Integrated CTA Banner */}
        <div className="mt-20 relative bg-slate-900 rounded-[2.5rem] p-10 md:p-16 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h4 className="text-3xl font-bold text-white mb-4">Ready to unlock your property's potential?</h4>
              <p className="text-slate-400 text-lg">
                Join 50+ property owners in Nairobi who trust Shelter Way Agencies with their most valuable investments.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex -space-x-3 mr-4">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i} 
                    src={`https://i.pravatar.cc/100?img=${i+20}`} 
                    className="w-12 h-12 rounded-full border-4 border-slate-900" 
                    alt="Client" 
                  />
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-slate-900 bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white">
                  +45
                </div>
              </div>
              <a href="#contact" className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-600/20 transform hover:-translate-y-1">
                Talk to Our Team
              </a>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-100 pt-16">
          <div className="text-center">
            <BarChart3 className="w-6 h-6 text-emerald-600 mx-auto mb-4" />
            <p className="text-2xl font-bold text-slate-900 mb-1">KES 50M+</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Assets Managed</p>
          </div>
          <div className="text-center">
            <Users className="w-6 h-6 text-emerald-600 mx-auto mb-4" />
            <p className="text-2xl font-bold text-slate-900 mb-1">250+</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Happy Tenants</p>
          </div>
          <div className="text-center">
            <Zap className="w-6 h-6 text-emerald-600 mx-auto mb-4" />
            <p className="text-2xl font-bold text-slate-900 mb-1">98%</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Rent Collection Rate</p>
          </div>
          <div className="text-center">
            <ShieldCheck className="w-6 h-6 text-emerald-600 mx-auto mb-4" />
            <p className="text-2xl font-bold text-slate-900 mb-1">100%</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Secure Documentation</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
