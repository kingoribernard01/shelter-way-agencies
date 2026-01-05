
import React from 'react';
import { Home, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Home className="text-white w-6 h-6" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight uppercase">Shelter Way</span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Leading the way in professional property management and real estate services in Githurai 45 and surrounding areas.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Services</a></li>
              <li><a href="#why-us" className="hover:text-emerald-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Property Management</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Rental & Letting</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Land Sales</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Commercial Leasing</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Property Valuation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-6 text-sm">Stay updated with the latest properties and market trends in Githurai 45.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button className="absolute right-1 top-1 bottom-1 bg-emerald-600 hover:bg-emerald-700 px-4 rounded-lg font-bold text-sm transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Shelter Way Agencies. All rights reserved.</p>
          
          <p className="font-medium">
            Designed by <a 
              href="https://novus-studios.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-emerald-500 hover:text-emerald-400 font-bold transition-all hover:underline underline-offset-4"
            >
              Novus Studios
            </a>
          </p>

          <div className="flex space-x-6">
            <a href="#" className="hover:text-emerald-400">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-400">Terms of Service</a>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="text-slate-700 italic text-[10px]">This is a concept website showcasing a modern digital presence for Shelter Way Agencies.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
