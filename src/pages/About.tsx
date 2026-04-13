import { motion } from 'motion/react';
import { Heart, Users, Leaf, Award, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/about-hero/1920/1080" 
            alt="Community" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 space-y-6 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold text-white"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-200"
          >
            More than just a restaurant, we're a place where quality meets community.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold">The Golden Standard</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded in 2024, Golden Grill was born out of a simple idea: that fast food doesn't have to mean compromised quality. We believe in taking the time to do things right—from hand-breading every piece of chicken to greeting every guest with genuine warmth.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-brand-red" />
                </div>
                <h4 className="font-bold">Care</h4>
                <p className="text-sm text-gray-500">We treat every guest like family.</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-brand-red" />
                </div>
                <h4 className="font-bold">Quality</h4>
                <p className="text-sm text-gray-500">Fresh ingredients, never frozen.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/kitchen/800/600" 
              alt="Our Kitchen" 
              className="rounded-[3rem] shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-brand-red p-8 rounded-3xl text-white shadow-xl hidden md:block">
              <p className="text-4xl font-display font-bold">30+</p>
              <p className="text-sm opacity-80">Years of Recipe Perfection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 bg-brand-cream">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <h2 className="text-4xl font-display font-bold">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Users className="w-8 h-8" />,
                title: "Community Growth",
                desc: "We invest back into the neighborhoods we serve through local scholarships and food donations."
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Excellence",
                desc: "From the first bite to the last, we strive for perfection in every meal we serve."
              },
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: "Integrity",
                desc: "We are transparent about our sourcing and committed to ethical practices."
              }
            ].map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm space-y-6">
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto text-brand-red">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
