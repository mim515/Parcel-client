import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Globe, 
  Warehouse, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  BarChart3 
} from 'lucide-react';
import { useNavigate } from 'react-router';

const serviceDetails = [
  {
    id: "express",
    icon: <Zap size={32} className="text-lime-500" />,
    title: "Express & Standard Delivery",
    tagline: "Speed that powers your business.",
    description: "Our Express service is optimized for the urban pace. In Dhaka, we offer a specialized 4–6 hour 'Flash' window for urgent documents and high-value items.",
    features: ["4-6 Hour Ultra-Fast Dhaka delivery", "24-72 Hour Standard regional delivery", "Fragile item handling included", "Automated SMS alerts for every milestone"],
    image: "https://images.unsplash.com/photo-1510511233900-1982d92bd835?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "nationwide",
    icon: <Globe size={32} className="text-blue-500" />,
    title: "Nationwide Network",
    tagline: "Connecting every district, every day.",
    description: "We bridge the gap between major cities and rural areas. Our network covers all 64 districts with a focus on 'Last-Mile' reliability.",
    features: ["Door-to-door delivery in every district", "Integrated local agent network", "Standardized 48-72 hour window", "Proof of Delivery (POD) scanning"],
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "fulfillment",
    icon: <Warehouse size={32} className="text-purple-500" />,
    title: "Fulfillment & Warehousing",
    tagline: "Your back-office, powered by us.",
    description: "Scale your e-commerce brand without worrying about space. We handle everything from inventory storage to professional packaging and returns.",
    features: ["Real-time inventory management", "Custom branded packaging options", "Automated order processing", "Dedicated after-sales support team"],
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600"
  }
];

export default function ServicesDetailed() {
  const navigate = useNavigate();

  // Scroll to top when this component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-[#062424]">
      {/* Navigation Header */}
      <nav className="p-6 border-b border-white/10 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>
        <h2 className="text-white font-bold tracking-tight">SERVICE EXPLORATION</h2>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Logistics Solutions <span className="text-[#D4E95D]">Without Limits.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl">
            Go beyond simple shipping. Explore how our infrastructure can help you scale your business or personal needs across the nation.
          </p>
        </motion.div>
      </section>

      {/* Detailed Service Blocks */}
      <section className="pb-24 px-6 space-y-20">
        {serviceDetails.map((service, index) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`max-w-6xl mx-auto flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
          >
            {/* Image Side */}
            <div className="flex-1 w-full">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-lime-500 to-emerald-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="relative rounded-[2rem] w-full h-[400px] object-cover border border-white/10 shadow-2xl"
                />
              </div>
            </div>

            {/* Content Side */}
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                  {service.icon}
                </div>
                <span className="text-[#D4E95D] font-bold uppercase tracking-widest text-sm">{service.tagline}</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-black text-white">{service.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed">{service.description}</p>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-white/80">
                    <CheckCircle2 className="text-lime-400 mt-1 shrink-0" size={18} />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Trust Bar */}
      <section className="bg-white rounded-t-[4rem] py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-12">Core Service Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <ShieldCheck size={48} className="mx-auto text-blue-600" />
              <h4 className="font-bold text-secondary text-xl">Insurance Cover</h4>
              <p className="text-slate-500">Full compensation for high-value items during transit.</p>
            </div>
            <div className="space-y-4">
              <BarChart3 size={48} className="mx-auto text-lime-600" />
              <h4 className="font-bold text-secondary text-xl">Merchant Analytics</h4>
              <p className="text-slate-500">Track delivery performance and COD returns via dashboard.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center mx-auto">
                <span className="text-white font-bold">24/7</span>
              </div>
              <h4 className="font-bold text-secondary text-xl">Always Active</h4>
              <p className="text-slate-500">Round-the-clock sorting hubs and support team.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
