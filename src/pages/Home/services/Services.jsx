import React from "react";
import ServiceCard from "./ServiceCard";
import { servicesData } from "../../../data/services.js";
import {motion} from 'framer-motion';
import CtaButton from "../../../Components/CtaButton.jsx";

export default function Services() {
  return (
    <section className="py-16  bg-secondary">
      <div className=" max-w-7xl mx-auto px-4">
        
        <div className="text-center mb-16">
         
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white mt-2"
          >
            Our Services
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 mb-8 rounded-full" />
          <p className="text-center text-accent max-w-2xl mx-auto ">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
        </div>

        

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
      <CtaButton text="Explore Services" to="/servicesDetailed" className="mt-16" />
    </section>
  );
}
