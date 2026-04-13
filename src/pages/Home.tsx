import { motion } from 'motion/react';
import { ChevronRight, Star, Smartphone, MapPin, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../constants';
import { CartItem } from '../types';

export default function Home({ addToCart }: { addToCart: (item: any) => void }) {
  const featuredItems = MENU_ITEMS.filter(item => item.popular).slice(0, 3);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 px-4">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-red/5 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-red/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-semibold">Voted #1 Premium Fast Food 2024</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight">
              Quality You Can <span className="text-brand-red">Taste</span>, Service You Can <span className="text-brand-red">Trust</span>.
            </h1>
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Experience the gold standard of hand-breaded chicken. Freshly prepared, community-focused, and delivered with a smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="btn-primary text-lg px-8 py-4">
                Order Now <ChevronRight className="w-5 h-5" />
              </Link>
              <Link to="/locations" className="btn-secondary text-lg px-8 py-4">
                Find a Store
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i} 
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt="User" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-500">
                <span className="text-brand-dark font-bold">10k+</span> happy customers this week
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/seed/hero-chicken/800/800" 
                alt="Delicious Chicken Sandwich" 
                className="w-full h-auto"
              />
            </div>
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold">100% Natural</p>
                  <p className="text-[10px] text-gray-500">No Antibiotics Ever</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center shrink-0">
              <Clock className="w-7 h-7 text-brand-red" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Fast & Fresh</h3>
              <p className="text-gray-500 leading-relaxed">Your food is prepared only after you order, ensuring maximum freshness and heat.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center shrink-0">
              <MapPin className="w-7 h-7 text-brand-red" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Community First</h3>
              <p className="text-gray-500 leading-relaxed">We're more than a restaurant; we're a neighbor. Proudly supporting local schools and events.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center shrink-0">
              <Smartphone className="w-7 h-7 text-brand-red" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Seamless Ordering</h3>
              <p className="text-gray-500 leading-relaxed">Order ahead on our app and skip the line. Earn rewards with every bite.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 px-4 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-display font-bold">Fan Favorites</h2>
              <p className="text-gray-600 max-w-xl">Our most-loved items, crafted with the same secret recipe for over 30 years.</p>
            </div>
            <Link to="/menu" className="group flex items-center gap-2 font-bold text-brand-red hover:gap-4 transition-all">
              View Full Menu <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.popular && (
                    <span className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Popular
                    </span>
                  )}
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold">{item.name}</h3>
                    <span className="text-xl font-bold text-brand-red">${item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <button 
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                    className="w-full btn-secondary py-3"
                  >
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Promo */}
      <section className="py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto bg-brand-dark rounded-[3rem] p-12 md:p-24 relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/10 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
                Your Favorites, <br />
                <span className="text-brand-red">Just a Tap Away.</span>
              </h2>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-brand-red/20 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-brand-red" />
                  </div>
                  Earn points on every order for free food
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-brand-red/20 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-brand-red" />
                  </div>
                  Skip the line with mobile ordering
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-brand-red/20 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-brand-red" />
                  </div>
                  Exclusive deals just for app users
                </li>
              </ul>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-gray-100 transition-colors">
                  <Smartphone className="w-6 h-6" />
                  App Store
                </button>
                <button className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-white/20 transition-colors">
                  <Smartphone className="w-6 h-6" />
                  Google Play
                </button>
              </div>
            </div>
            <div className="relative">
              <motion.img 
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                src="https://picsum.photos/seed/phone/400/800" 
                alt="App Screenshot" 
                className="w-full max-w-[320px] mx-auto rounded-[3rem] shadow-2xl border-8 border-gray-800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-display font-bold">Join the Family</h2>
          <p className="text-gray-600 text-lg">Sign up for our newsletter and get a free Original Chicken Sandwich on your next visit!</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-red"
            />
            <button className="btn-primary px-12 py-4">Sign Me Up</button>
          </div>
          <p className="text-xs text-gray-400">By signing up, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </section>
    </div>
  );
}
