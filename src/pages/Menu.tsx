import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Flame, Star, Info } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { cn } from '../lib/utils';

export default function Menu({ addToCart }: { addToCart: (item: any) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'sandwiches', name: 'Sandwiches' },
    { id: 'nuggets', name: 'Nuggets' },
    { id: 'sides', name: 'Sides' },
    { id: 'drinks', name: 'Drinks' },
    { id: 'desserts', name: 'Desserts' },
  ];

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold">Our Menu</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From our signature pressure-cooked chicken to our crispy waffle fries, everything is made with care and quality ingredients.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all border',
                  activeCategory === cat.id 
                    ? 'bg-brand-red text-white border-brand-red' 
                    : 'bg-white text-gray-600 border-gray-100 hover:border-brand-red/30'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-full pl-12 pr-6 py-3 focus:outline-none focus:border-brand-red shadow-sm"
            />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={item.id}
                className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {item.popular && (
                      <span className="bg-yellow-400 text-black text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-black" /> Popular
                      </span>
                    )}
                    {item.spicy && (
                      <span className="bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Flame className="w-3 h-3 fill-white" /> Spicy
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
                    <span className="text-lg font-bold text-brand-red">${item.price}</span>
                  </div>
                  
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <Info className="w-3 h-3" />
                    {item.calories} Calories
                  </div>

                  <button 
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                    className="w-full btn-primary py-3 rounded-2xl"
                  >
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24 space-y-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold">No items found</h3>
            <p className="text-gray-500">Try adjusting your search or category filters.</p>
            <button 
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="text-brand-red font-bold underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
