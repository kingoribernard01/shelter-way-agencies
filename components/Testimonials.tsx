
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

const TestimonialCard: React.FC<{ 
  quote: string; 
  name: string; 
  role: string; 
  avatar: string; 
  isActive: boolean;
}> = ({ quote, name, role, avatar, isActive }) => (
  <div className={`w-full flex-shrink-0 transition-all duration-700 ease-in-out px-4 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none absolute top-0 left-0'}`}>
    <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden group max-w-2xl mx-auto">
      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[4rem] -mr-6 -mt-6 transition-transform group-hover:scale-110 duration-500"></div>
      
      <div className="flex mb-4 space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
        ))}
      </div>
      
      <div className="relative mb-6">
        <Quote className="absolute -top-4 -left-4 w-10 h-10 text-emerald-100/80" />
        <p className="relative z-10 text-lg md:text-xl text-slate-700 leading-relaxed font-medium italic">
          "{quote}"
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border-2 border-white shadow-sm">
            <img src={avatar} alt={name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-base leading-tight">{name}</h4>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mt-1">{role}</p>
          </div>
        </div>
        <div className="hidden sm:block text-slate-100">
           <Quote className="w-8 h-8 rotate-180" />
        </div>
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
      quote: "The rental process was so smooth. No hidden charges and any maintenance issues are handled within 24 hours. They really care about quality.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Samuel Otieno",
      role: "Land Buyer",
      quote: "I bought a plot through Shelter Way. They handled all the documentation and title transfer professionally. A very transparent experience.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Lucy Wambui",
      role: "Commercial Landlord",
      quote: "Their tenant screening process is rigorous and effective. I haven't had a single issue with rent defaults since switching to their management.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Peter Kamau",
      role: "Property Seller",
      quote: "They helped me sell my family land in Githurai. The valuation was fair and they found a buyer faster than I expected.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Mary Atieno",
      role: "Residential Tenant",
      quote: "Finding a house in 45 can be stressful, but Shelter Way made it easy. They showed me three great options and the move-in was seamless.",
      avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Grace Wanjiku",
      role: "Apartment Owner",
      quote: "Their financial transparency is unmatched. I receive my statements like clockwork every month, and the maintenance costs are always fair and verified.",
      avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "John Musyoka",
      role: "Home Buyer",
      quote: "I was hesitant to buy my first home, but their team guided me through every legal step. They are truly the most professional agency in Githurai.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Alice Moraa",
      role: "Property Investor",
      quote: "Shelter Way identifies the best emerging opportunities in the local market. Their advisory services helped me double my portfolio in just two years.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
  }, [reviews.length]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (!isPaused) startTimer();
    else stopTimer();
    return () => stopTimer();
  }, [isPaused, startTimer, stopTimer]);

  return (
    <section id="testimonials" className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-[100px] -z-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 mb-6">
            <MessageSquare className="w-3 h-3" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Testimonials</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Trusted by the <span className="text-emerald-600">Local Community</span>
          </h3>
        </div>

        <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <div className="relative min-h-[350px] md:min-h-[320px]">
            {reviews.map((review, idx) => (
              <TestimonialCard key={idx} {...review} isActive={activeIndex === idx} />
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between mt-8 max-w-2xl mx-auto px-4 gap-6">
            <div className="flex space-x-2 order-2 sm:order-1">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full ${activeIndex === idx ? 'w-8 bg-emerald-600' : 'w-1.5 bg-slate-300'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex space-x-3 order-1 sm:order-2">
              <button 
                onClick={() => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)} 
                className="p-3 bg-white hover:bg-slate-900 hover:text-white rounded-xl shadow-md border transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setActiveIndex((prev) => (prev + 1) % reviews.length)} 
                className="p-3 bg-white hover:bg-slate-900 hover:text-white rounded-xl shadow-md border transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
