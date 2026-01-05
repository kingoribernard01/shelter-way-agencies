
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. We will contact you shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200">
          <div className="grid lg:grid-cols-2">
            {/* Form Section */}
            <div className="p-10 md:p-16">
              <h2 className="text-emerald-600 font-bold uppercase tracking-wider mb-3">Get in Touch</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">
                Ready to take the next step?
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                      placeholder="+254 700 000 000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Service Needed</label>
                  <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
                    <option>Property Management</option>
                    <option>Rental & Letting</option>
                    <option>Buying Property</option>
                    <option>Selling Property</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea 
                    rows={4} 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    placeholder="Tell us about your property needs..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center space-x-2 transition-all transform hover:shadow-xl hover:shadow-emerald-600/20"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            {/* Info Section */}
            <div className="bg-slate-900 p-10 md:p-16 text-white relative">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Nairobi Office" 
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="mb-12">
                  <h4 className="text-2xl font-bold mb-6">Contact Information</h4>
                  <p className="text-slate-400 mb-8 leading-relaxed">
                    Talk to Shelter Way Agencies today and let us handle your property needs with confidence and care.
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 uppercase font-bold tracking-wider mb-1">Our Location</p>
                        <p className="text-lg font-medium">Githurai 45, Nairobi, Kenya</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 uppercase font-bold tracking-wider mb-1">Call Us</p>
                        <p className="text-lg font-medium">+254 7XX XXX XXX</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 uppercase font-bold tracking-wider mb-1">Email Us</p>
                        <p className="text-lg font-medium">contact@shelterway.co.ke</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl">
                  <h5 className="font-bold text-emerald-400 mb-2">Request a Consultation</h5>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Schedule a free expert meeting to discuss your property management or investment goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
