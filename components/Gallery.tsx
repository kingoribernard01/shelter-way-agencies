
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800", title: "Residential Buildings" },
    { url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800", title: "Prime Land Plots" },
    { url: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&q=80&w=800", title: "Apartment Rentals" },
    { url: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800", title: "Luxury Interiors" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <h2 className="text-emerald-600 font-bold uppercase tracking-wider mb-3">Property Experience</h2>
            <h3 className="text-4xl font-bold text-slate-900">Visualizing quality across Nairobi</h3>
          </div>
          <p className="text-slate-500 font-medium md:max-w-xs mt-4 md:mt-0">
            Showcasing our diverse portfolio of managed rentals and available land opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, idx) => (
            <div key={idx} className="group relative h-80 overflow-hidden rounded-3xl shadow-md">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-bold text-lg">{img.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-slate-50 p-12 rounded-3xl text-center border border-slate-100">
          <p className="text-2xl italic font-medium text-slate-700 max-w-3xl mx-auto">
            "Our commitment is to protect your investment, maximize returns, and handle every property matter with professionalism and integrity."
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-8"></div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
