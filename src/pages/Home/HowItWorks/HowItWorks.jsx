import React from 'react';
import { motion } from 'framer-motion';
import { Truck, CircleDollarSign, Warehouse, Building2 } from 'lucide-react';
import CtaButton from '../../../Components/CtaButton';

const services = [
  {
    title: "Booking Pick & Drop",
    description: "Door-to-door convenience for your personal items and urgent documents.",
    icon: <Truck className="w-8 h-8" />,
    color: "bg-blue-500",
  },
  {
    title: "Cash On Delivery",
    description: "Secure payment collection on delivery to build trust with your customers.",
    icon: <CircleDollarSign className="w-8 h-8" />,
    color: "bg-emerald-500",
  },
  {
    title: "Delivery Hub",
    description: "Strategic fulfillment centers to minimize transit time and storage costs.",
    icon: <Warehouse className="w-8 h-8" />,
    color: "bg-orange-500",
  },
  {
    title: "SME & Corporate",
    description: "Scalable logistics solutions tailored for high-volume business needs.",
    icon: <Building2 className="w-8 h-8" />,
    color: "bg-purple-500",
  },
];

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Decorative background accent */}
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-500 ${service.color}`} />
      
      <div className={`inline-flex items-center justify-center p-3 rounded-xl mb-6 text-white shadow-lg ${service.color} group-hover:scale-110 transition-transform duration-300`}>
        {service.icon}
      </div>

      <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-slate-900">
        {service.title}
      </h3>
      
      <p className="text-slate-600 leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="flex items-center text-sm font-semibold text-slate-400 group-hover:text-slate-800 transition-colors">
        Learn more 
        <motion.span 
          className="ml-2"
          animate={{ x: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
};

const HowItWorks = () => {
  return (
    <section className="py-12 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
         
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white mt-2"
          >
            How it Works
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
      <CtaButton text="Take a Look" to='/works' className='mt-16' />
    </section>
  );
};

export default HowItWorks;