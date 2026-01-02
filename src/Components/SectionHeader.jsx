import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ 
  title, 
  description, 
  className = "", 
  descClassName = "" 
}) {
  return (
    <div className="text-center ">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className={`text-4xl md:text-5xl font-extrabold mt-2 ${className}`}
      >
        {title}
      </motion.h2>

      <div className="w-20 h-1.5 bg-primary mx-auto mt-4 mb-8 rounded-full" />

      {description && (
        <p className={`text-center max-w-2xl mx-auto ${descClassName}`}>
          {description}
        </p>
      )}
    </div>
  );
}
