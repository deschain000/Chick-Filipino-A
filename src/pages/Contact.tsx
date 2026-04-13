import { useState, FormEvent } from 'react';
import { Mail, Phone, MessageSquare, ChevronRight, Send } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('sent'), 1500);
  };

  return (
    <div className="pt-32 pb-24 px-4 bg-brand-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl font-display font-bold">Get in Touch</h1>
              <p className="text-xl text-gray-600">Have a question or feedback? We'd love to hear from you. Our team is here to help!</p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-brand-red">
                  <Mail className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Email Us</h4>
                  <p className="text-gray-500">support@goldengrill.com</p>
                  <p className="text-xs text-gray-400 mt-1">Response within 24 hours</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-brand-red">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Call Us</h4>
                  <p className="text-gray-500">1-800-GOLDEN-G</p>
                  <p className="text-xs text-gray-400 mt-1">Mon-Sat, 8am - 8pm EST</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-brand-red">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Live Chat</h4>
                  <p className="text-gray-500">Available in our mobile app</p>
                  <p className="text-xs text-gray-400 mt-1">Instant support</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-2xl font-bold">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  "Do you offer catering services?",
                  "How do I track my rewards points?",
                  "Are your ingredients gluten-free?",
                  "How can I apply for a job?"
                ].map((q, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors text-left group">
                    <span className="font-semibold text-sm">{q}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-red transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100 h-fit">
            {formState === 'sent' ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Send className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold">Message Sent!</h2>
                <p className="text-gray-500">Thank you for reaching out. We'll get back to you as soon as possible.</p>
                <button onClick={() => setFormState('idle')} className="text-brand-red font-bold underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <h3 className="text-3xl font-display font-bold">Send a Message</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500">First Name</label>
                      <input required type="text" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-red" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500">Last Name</label>
                      <input required type="text" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-red" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500">Email Address</label>
                    <input required type="email" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-red" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500">Subject</label>
                    <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-red">
                      <option>General Inquiry</option>
                      <option>Order Feedback</option>
                      <option>Rewards Support</option>
                      <option>Catering</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500">Message</label>
                    <textarea required rows={4} className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-red resize-none"></textarea>
                  </div>
                </div>
                <button 
                  disabled={formState === 'sending'}
                  className="w-full btn-primary py-5 text-lg"
                >
                  {formState === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
