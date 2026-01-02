
import { motion } from "framer-motion";
import { Truck, Package } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-6">
      {/* Animated Truck */}
      <motion.div
        className="flex items-center space-x-3"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      >
        <Truck className="w-12 h-12 text-purple-700" />
        <Package className="w-8 h-8 text-yellow-500 animate-bounce" />
      </motion.div>

      {/* Loading Text */}
      <motion.p
        className="text-xl md:text-2xl font-semibold text-gray-700"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        Delivering your parcels…
      </motion.p>

      {/* Dots Loader */}
      <div className="flex space-x-2 mt-2">
        {[...Array(3)].map((_, i) => (
          <motion.span
            key={i}
            className="w-3 h-3 bg-purple-700 rounded-full"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}
