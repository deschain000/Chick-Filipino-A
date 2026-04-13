import { useState } from 'react';
import { MapPin, Phone, Clock, Search, Navigation } from 'lucide-react';
import { LOCATIONS } from '../constants';

export default function Locations() {
  const [search, setSearch] = useState('');

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-[calc(100vh-200px)]">
          {/* Sidebar */}
          <div className="space-y-8 overflow-y-auto pr-4 no-scrollbar">
            <div className="space-y-4">
              <h1 className="text-4xl font-display font-bold">Find a Golden Grill</h1>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Enter ZIP or City" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-brand-red shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-6">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all space-y-6 group">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-brand-red transition-colors">{loc.name}</h3>
                      <p className="text-gray-500 text-sm">{loc.address}, {loc.city} {loc.zip}</p>
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Open Now</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-brand-red" />
                      {loc.hours}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-brand-red" />
                      {loc.phone}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="btn-primary flex-1 py-3 text-sm">Order Here</button>
                    <button className="btn-secondary p-3">
                      <Navigation className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="hidden lg:block relative rounded-[3rem] overflow-hidden shadow-inner bg-gray-200 border-4 border-white">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/1200/1200')] bg-cover bg-center opacity-60 grayscale" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl text-center space-y-4 max-w-xs">
                <MapPin className="w-12 h-12 text-brand-red mx-auto" />
                <p className="font-bold">Interactive Map UI</p>
                <p className="text-xs text-gray-500">In a production environment, this would be a Google Maps or Mapbox integration.</p>
              </div>
            </div>
            {/* Map Pins */}
            {LOCATIONS.map((loc, i) => (
              <div 
                key={loc.id}
                className="absolute w-10 h-10 bg-brand-red rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold animate-bounce"
                style={{ top: `${30 + i * 20}%`, left: `${40 + i * 15}%` }}
              >
                <MapPin className="w-5 h-5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
