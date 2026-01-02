import { motion } from "framer-motion";
import trackingImg from "../../../assets/live-tracking.png";
import safeDeliveryImg from "../../../assets/safe-delivery.png";
import supportImg from "../../../assets/safe-delivery.png";

const features = [
  {
    title: "Live Parcel Tracking",
    description:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    image: trackingImg,
    color: "bg-emerald-50",
  },
  {
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    image: safeDeliveryImg,
    color: "bg-blue-50",
  },
  {
    title: "24/7 Call Center Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    image: supportImg,
    color: "bg-purple-50",
  },
];

const FeatureCard = ({ feature, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
      className="flex flex-col md:flex-row items-center gap-8 p-8 mb-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image Container */}
      <div
        className={`flex-shrink-0 w-24 h-24 md:w-32 md:h-32 ${feature.color} rounded-2xl flex items-center justify-center`}
      >
        <img
          src={feature.image}
          alt={feature.title}
          className="w-14 h-14 md:w-16 md:h-16 object-contain"
        />
      </div>

      {/* Divider */}
      <div className="hidden md:block w-[1px] h-20 bg-gray-200" />

      {/* Text */}
      <div className="text-center md:text-left">
        <h3 className="text-2xl font-bold text-slate-800 mb-3">
          {feature.title}
        </h3>
        <p className="text-slate-600 leading-relaxed max-w-2xl">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

export default function FeaturesSection() {
  return (
    <section className="pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        ></motion.div>

        <div className="space-y-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
