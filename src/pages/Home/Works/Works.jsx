import React from 'react';
import { motion } from 'framer-motion';
import { 
  ClipboardCheck, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  HandCoins, 
  CheckCircle 
} from 'lucide-react';
import CtaButton from '../../../Components/CtaButton';

const detailedSteps = [
  {
    step: "01",
    title: "Request & Booking",
    desc: "Use our dashboard or API to schedule a pickup. Input weight, dimensions, and destination. Our system instantly calculates the best route.",
    icon: <ClipboardCheck size={40} className="text-blue-500" />,
  },
  {
    step: "02",
    title: "Doorstep Pickup",
    desc: "A rider is dispatched to your location within 60 minutes. Your parcel is scanned and tagged with a unique encrypted QR code for tracking.",
    icon: <MapPin size={40} className="text-emerald-500" />,
  },
  {
    step: "03",
    title: "Sorting & Hub Processing",
    desc: "Items go to our nearest Delivery Hub where automated systems sort them by zone, minimizing human error and transit delays.",
    icon: <Truck size={40} className="text-orange-500" />,
  },
  {
    step: "04",
    title: "Real-time Tracking",
    desc: "Both sender and receiver get SMS alerts. You can watch the delivery vehicle move on the map in real-time.",
    icon: <ShieldCheck size={40} className="text-purple-500" />,
  },
  {
    step: "05",
    title: "Payment & Delivery",
    desc: "For COD orders, we collect cash/digital payments at the doorstep. Once confirmed, the status updates to 'Delivered' instantly.",
    icon: <HandCoins size={40} className="text-pink-500" />,
  }
];

export default function DetailedProcess() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <header className="bg-white py-20 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-black text-slate-900 mb-6">
              Our Logistics <span className="text-blue-600">DNA</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              We’ve spent years perfecting the movement of parcels. Here is a deep dive into the technology and steps that keep your business moving.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Vertical Timeline View */}
      <section className="py-20 max-w-4xl mx-auto px-6">
        <div className="space-y-12">
          {detailedSteps.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-8 items-start bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center">
                  {item.icon}
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-lg">{item.desc}</p>
              </div>
              
              <div className="hidden md:block">
                <CheckCircle className="text-slate-200" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-slate-900 py-20 text-white rounded-[4rem] mx-6 mb-20 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full" />
         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl font-bold mb-6">Ready to start shipping?</h2>
            <CtaButton to='/sendParcel' text="Create Your First Shipment"  />
         </div>
      </section>
    </div>
  );
}