import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, CreditCard, Truck, Store, ChevronRight, ChevronLeft, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import { cn } from '../lib/utils';

export default function OrderFlow({ 
  cart, 
  updateQuantity, 
  removeFromCart 
}: { 
  cart: CartItem[]; 
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
}) {
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const deliveryFee = orderType === 'delivery' ? 4.99 : 0;
  const total = subtotal + tax + deliveryFee;

  const handleNext = () => {
    if (step === 3) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setIsComplete(true);
      }, 2000);
    } else {
      setStep(prev => prev + 1);
    }
  };

  if (isComplete) {
    return (
      <div className="pt-40 pb-24 px-4 flex flex-col items-center justify-center text-center space-y-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center"
        >
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl font-display font-bold">Order Confirmed!</h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Thank you for choosing Golden Grill. Your order <span className="font-bold text-brand-dark">#GG-8291</span> is being prepared with care.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 w-full max-w-md space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Estimated Time</span>
            <span className="font-bold">15-20 mins</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Location</span>
            <span className="font-bold">Downtown Golden Grill</span>
          </div>
          <div className="pt-4 border-t">
            <Link to="/" className="btn-primary w-full">Track Order</Link>
          </div>
        </div>
        <Link to="/" className="text-brand-red font-bold hover:underline">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen bg-brand-cream">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="flex items-center justify-center mb-12 gap-4 max-w-md mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors',
                step >= i ? 'bg-brand-red text-white' : 'bg-gray-200 text-gray-500'
              )}>
                {i}
              </div>
              {i < 3 && <div className={cn('w-12 h-1 bg-gray-200 rounded-full', step > i && 'bg-brand-red')} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-display font-bold">Review Your Order</h2>
                  {cart.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl text-center space-y-4 border border-gray-100">
                      <p className="text-gray-500">Your bag is empty.</p>
                      <Link to="/menu" className="btn-primary inline-flex">Go to Menu</Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="bg-white p-6 rounded-3xl flex gap-6 items-center border border-gray-100 shadow-sm">
                          <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl" />
                          <div className="flex-grow">
                            <div className="flex justify-between items-start">
                              <h4 className="text-lg font-bold">{item.name}</h4>
                              <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{item.calories} cal</p>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border rounded-full px-3 py-1 bg-gray-50">
                                <button onClick={() => updateQuantity(item.id, -1)} className="px-2 hover:text-brand-red font-bold">-</button>
                                <span className="px-3 font-bold">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)} className="px-2 hover:text-brand-red font-bold">+</button>
                              </div>
                              <button onClick={() => removeFromCart(item.id)} className="text-sm text-gray-400 hover:text-brand-red underline">Remove</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-display font-bold">How would you like your order?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <button
                      onClick={() => setOrderType('pickup')}
                      className={cn(
                        'p-8 rounded-[2rem] border-2 text-left transition-all space-y-4',
                        orderType === 'pickup' ? 'border-brand-red bg-red-50/50' : 'border-gray-100 bg-white hover:border-brand-red/30'
                      )}
                    >
                      <div className={cn(
                        'w-12 h-12 rounded-2xl flex items-center justify-center',
                        orderType === 'pickup' ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-500'
                      )}>
                        <Store className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">Pickup</h3>
                        <p className="text-sm text-gray-500">Ready in 15-20 mins at Downtown Golden Grill</p>
                      </div>
                    </button>

                    <button
                      onClick={() => setOrderType('delivery')}
                      className={cn(
                        'p-8 rounded-[2rem] border-2 text-left transition-all space-y-4',
                        orderType === 'delivery' ? 'border-brand-red bg-red-50/50' : 'border-gray-100 bg-white hover:border-brand-red/30'
                      )}
                    >
                      <div className={cn(
                        'w-12 h-12 rounded-2xl flex items-center justify-center',
                        orderType === 'delivery' ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-500'
                      )}>
                        <Truck className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">Delivery</h3>
                        <p className="text-sm text-gray-500">Estimated delivery: 35-45 mins ($4.99 fee)</p>
                      </div>
                    </button>
                  </div>

                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 space-y-6">
                    <h3 className="text-xl font-bold">Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-500">Full Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-red" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-500">Phone Number</label>
                        <input type="tel" placeholder="(555) 000-0000" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-red" />
                      </div>
                      {orderType === 'delivery' && (
                        <div className="space-y-2 md:col-span-2">
                          <label className="text-sm font-bold text-gray-500">Delivery Address</label>
                          <input type="text" placeholder="123 Main St, Apt 4B" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-red" />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-display font-bold">Payment Method</h2>
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 space-y-8">
                    <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <CreditCard className="w-6 h-6 text-brand-red" />
                      <div className="flex-grow">
                        <p className="font-bold">Credit or Debit Card</p>
                        <p className="text-xs text-gray-500">Safe and secure payment</p>
                      </div>
                      <CheckCircle2 className="w-6 h-6 text-brand-red" />
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-500">Card Number</label>
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-red" />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-500">Expiry Date</label>
                          <input type="text" placeholder="MM/YY" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-red" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-500">CVV</label>
                          <input type="text" placeholder="123" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-red" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl text-green-700 text-sm">
                      <ShieldCheck className="w-5 h-5" />
                      Your payment information is encrypted and secure.
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between pt-8">
              {step > 1 ? (
                <button 
                  onClick={() => setStep(prev => prev - 1)}
                  className="flex items-center gap-2 font-bold text-gray-500 hover:text-brand-dark transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" /> Back
                </button>
              ) : <div />}
              
              <button 
                onClick={handleNext}
                disabled={cart.length === 0 || isProcessing}
                className="btn-primary px-12 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : step === 3 ? `Pay $${total.toFixed(2)}` : 'Continue'}
                {!isProcessing && step < 3 && <ChevronRight className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm sticky top-32">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tax (8%)</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Delivery Fee</span>
                    <span className="font-bold">${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="pt-4 border-t flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-brand-red">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-brand-cream rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase">
                  <MapPin className="w-4 h-4 text-brand-red" />
                  Pickup Location
                </div>
                <p className="text-sm font-bold">Downtown Golden Grill</p>
                <p className="text-xs text-gray-500">123 Main St, Metropolis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
