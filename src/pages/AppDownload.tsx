import { motion } from 'motion/react';
import { Smartphone, Star, Gift, Zap, Bell, ShieldCheck } from 'lucide-react';

export default function AppDownload() {
  return (
    <div className="pt-32 pb-24 px-4 bg-brand-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-brand-red/10 text-brand-red px-4 py-2 rounded-full font-bold text-sm">
              <Gift className="w-4 h-4" />
              Get a Free Sandwich on your first app order
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              The Best Way to <br />
              <span className="text-brand-red">Golden Grill.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Download the Golden Grill app today and start earning points toward free food, exclusive rewards, and a faster checkout experience.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Zap className="w-5 h-5" />, title: "Skip the Line", desc: "Order ahead and pick up in-store or curbside." },
                { icon: <Star className="w-5 h-5" />, title: "Earn Points", desc: "10 points for every $1 spent. Redeem for favorites." },
                { icon: <Bell className="w-5 h-5" />, title: "Live Tracking", desc: "Know exactly when your food is ready." },
                { icon: <ShieldCheck className="w-5 h-5" />, title: "Secure Pay", desc: "Save your favorite payment methods safely." },
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm text-brand-red">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold">{feature.title}</h4>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-black transition-colors">
                <Smartphone className="w-6 h-6" />
                App Store
              </button>
              <button className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-black transition-colors">
                <Smartphone className="w-6 h-6" />
                Google Play
              </button>
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute inset-0 bg-brand-red/5 rounded-full blur-3xl" />
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="relative z-10"
            >
              <img 
                src="https://picsum.photos/seed/app-mockup/600/1000" 
                alt="App Mockup" 
                className="w-full max-w-[400px] mx-auto rounded-[4rem] border-[12px] border-brand-dark shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
