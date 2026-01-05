
import React from 'react';
import { Quote, Star } from 'lucide-react';

const TestimonialCard: React.FC<{ 
  quote: string; 
  name: string; 
  role: string; 
  avatar: string; 
}> = ({ quote, name, role, avatar }) => (
  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-500 transition-all duration-300 group">
    <div className="flex mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
      ))}
    </div>
    <div className="relative mb-6">
      <Quote className="absolute -top-2 -left-2 w-8 h-8 text-emerald-100 group-hover:text-emerald-500 transition-colors" />
      <p className="relative z-10 text-slate-600 leading-relaxed italic">
        "{quote}"
      </p>
    </div>
    <div className="flex items-center space-x-4">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100">
        <img src={avatar} alt={name} className="w-full h-full object-cover" />
      </div>
      <div>
        <h4 className="font-bold text-slate-900 leading-none">{name}</h4>
        <p className="text-sm text-emerald-600 font-medium mt-1">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "David Maina",
      role: "Property Owner",
      quote: "Shelter Way has managed my apartments for 4 years. Their rent collection is timely, and the professional reporting gives me true peace of mind.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Sarah Njeri",
      role: "Tenant",
      quote: "The rental process was so smooth. No hidden charges and any maintenance issues are handled within 24 hours. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Samuel Otieno",
      role: "Land Buyer",
      quote: "I bought a plot through Shelter Way. They handled all the documentation and title transfer professionally. A very transparent experience.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-bold uppercase tracking-wider mb-3">Client Trust</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">What Our Clients Say</h3>
          <p className="text-lg text-slate-600">
            Real stories from property owners and residents who have experienced the Shelter Way difference.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <TestimonialCard key={idx} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
