import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Headset, Globe2 } from 'lucide-react';
import CtaButton from '../../../Components/CtaButton';

const stats = [
  { label: "Parcels Delivered", value: "2M+" },
  { label: "Active Merchants", value: "15k+" },
  { label: "Districts Covered", value: "64" },
  { label: "Success Rate", value: "99.2%" },
];

const reasons = [
  {
    icon: <ShieldCheck className="text-emerald-500" size={32} />,
    title: "Secure Handling",
    desc: "Every parcel is insured and handled with medical-grade precision to ensure zero damage."
  },
  {
    icon: <Zap className="text-lime-500" size={32} />,
    title: "Instant COD",
    desc: "We process Cash on Delivery payments faster than the industry standard, keeping your cash flow healthy."
  },
  {
    icon: <Headset className="text-blue-500" size={32} />,
    title: "Dedicated Support",
    desc: "Our support team is available 24/7 to solve issues for both you and your customers."
  },
  {
    icon: <Globe2 className="text-purple-500" size={32} />,
    title: "Smart Tracking",
    desc: "End-to-end visibility with a sophisticated GPS ecosystem and automated SMS updates."
  }
];

export default function FeaturesStats() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
         <div className="text-center mb-16">
                 
                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-extrabold text-secondary mt-2"
                  >
                    Our Feature Highlights
                  </motion.h2>
                  <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
                </div>
        {/* Statistics Bar */}
        <div className="bg-[#0D2C2C] rounded-[3rem] p-12 mb-24 relative overflow-hidden shadow-2xl">
          {/* Background Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-lime-400/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-black text-[#D4E95D] mb-2">{stat.value}</h3>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Value Proposition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-3">{reason.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Final CTA Strip */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-10 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Ready to grow your business?</h3>
            <p className="text-slate-500">Join 15,000+ merchants who trust our delivery network.</p>
          </div>

         <div className='px-8'>
           <CtaButton text=" Get Started for Free" className='transition-all shadow-lg shadow-lime-200/50'  />
         </div>
        </motion.div>

      </div>
    </section>
  );
}