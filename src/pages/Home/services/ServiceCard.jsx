import React from "react";
import { motion } from "framer-motion";

export default function ServiceCard({ service, index }) {
  const { icon: Icon, title, description } = service;

  return (
    <motion.div
      // Entry animation
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      // Hover animation
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl bg-white p-8 
                 border border-slate-100 shadow-md transition-all duration-500 
                 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer"
    >
      {/* 1. Background Hover Fill Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-teal-700 
                      translate-y-[100%] group-hover:translate-y-0 
                      transition-transform duration-500 ease-out" />

      {/* 2. Content Container (Relative to stay above background fill) */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* 3. Icon Wrapper */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl 
                        bg-accent/10 text-primary transition-all duration-500 
                        group-hover:bg-white/20 group-hover:text-white 
                        group-hover:rotate-12 group-hover:scale-110">
          <Icon size={32} strokeWidth={1.5} />
        </div>

        {/* 4. Title */}
        <h3 className="mb-3 text-xl font-bold text-secondary transition-colors duration-300 
                       group-hover:text-white">
          {title}
        </h3>

        {/* 5. Description */}
        <p className="text-gray-500 leading-relaxed transition-colors duration-300 
                      group-hover:text-teal-50/90 text-sm">
          {description}
        </p>

        {/* 6. Decorative Bottom Bar */}
        <div className="mt-6 h-1 w-12 rounded-full bg-primary/20 transition-all duration-500 
                        group-hover:w-24 group-hover:bg-white/40" />
      </div>
    </motion.div>
  );
}