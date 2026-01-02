import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronRight, Sparkles, Plus, ArrowUpRight } from 'lucide-react';

const faqs = [
  {
    question: "How do I track my parcel?",
    answer: "You can track your parcel in real-time using our website or mobile app. Just enter your tracking number and get live updates from dispatch to delivery.",
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    question: "Can I schedule a delivery time?",
    answer: "Absolutely. Our system allows you to select a preferred delivery window for maximum convenience. You’ll receive notifications when the courier is approaching.",
    gradient: "from-purple-500 to-pink-400"
  },
  {
    question: "Do you offer cash on delivery?",
    answer: "Yes, we provide cash on delivery for most parcels. You can also pay online using card, mobile banking, or digital wallets for a smoother experience.",
    gradient: "from-emerald-500 to-teal-400"
  },
  {
    question: "What is your return policy?",
    answer: "We offer hassle-free returns within 14 days for eligible parcels. Just request a pickup through our portal and our courier will collect the item from your doorstep.",
    gradient: "from-orange-500 to-yellow-400"
  }
];


export default function Faq() {
  const [expanded, setExpanded] = useState(0);

  return (
    <section className="relative pb-12 bg-[#f8fafc] overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-100 rounded-full blur-[120px] -z-10 opacity-60" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-[120px] -z-10 opacity-60" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
         <div className="text-center mb-12">
                 
                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-extrabold text-secondary mt-2"
                  >
                    Got <span className='text-red-500'>Questions?</span>
                  </motion.h2>
                  <div className="w-20 h-1.5 bg-primary mx-auto mt-4 mb-5 rounded-full" />
                  <p className="text-slate-500 text-lg">
            Everything you need to know about your journey to a healthier spine.
          </p>
                </div>

        {/* Accordion List */}
        <div className="space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = expanded === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative group rounded-2xl border-2 transition-all duration-500 ${
                  isOpen ? 'bg-white border-white shadow-2xl scale-[1.02]' : 'bg-white/50 border-transparent hover:border-slate-200'
                }`}
              >
                {/* Active Gradient Glow */}
                {isOpen && (
                  <div className={`absolute -inset-1 bg-gradient-to-r ${faq.gradient} rounded-2xl blur-xl opacity-20 -z-10`} />
                )}

                <button
                  onClick={() => setExpanded(isOpen ? null : index)}
                  className="w-full flex items-center gap-6 p-4 md:p-6 border-2 border-primary/50 rounded-2xl  text-left focus:outline-none"
                >
                  <div className={`flex-shrink-0 w-12 h-8 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                    isOpen ? `bg-gradient-to-br ${faq.gradient} text-white shadow-lg shadow-sky-200` : 'bg-primary/70 text-slate-400'
                  }`}>
                    {isOpen ? <Plus className="rotate-45 transition-transform" /> : <HelpCircle size={24} />}
                  </div>

                  <span className={`flex-1 text-xl font-bold transition-colors duration-300 ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>
                    {faq.question}
                  </span>

                  <div className={`transition-transform duration-500 ${isOpen ? 'rotate-90 text-purple-500' : 'text-slate-300'}`}>
                    <ChevronRight size={24} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-4 py-4 ml-[80px] text-slate-500 text-lg leading-relaxed border-t border-slate-50 ">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.div 
          className="mt-8 text-center mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <div className="flex items-center group cursor-pointer text-center mt-16 mx-auto">
          <div className=' relative text-center mx-auto'>
            <button className="bg-primary  mx-auto hover:bg-[#b5d95a] transition-colors text-secondary font-semibold py-4 px-10 rounded-full text-lg">
            See More FAQ’s
          </button>
          <div  className="bg-secondary absolute  top-1/2 -right-10  -translate-y-1/2 p-4 rounded-full ml-[-10px] z-10 border-4 border-white">
            <ArrowUpRight className="text-white w-6 h-6" />
          </div>
          </div>
        </div>
        </motion.div>



        
      </div>
    </section>
  );
}