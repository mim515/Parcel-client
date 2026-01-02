import React from 'react'
import location from '../../../assets/location-merchant.png'
import { motion } from 'framer-motion';

export default function BeMerchant() {
  return (
    <div className=" bg-[url('assets/be-a-merchant-bg.png')] bg-no-repeat bg-secondary p-20">
  <div className="hero-content mx-auto flex-col lg:flex-row-reverse">
    <img
      src={location}
      className=""
    />
    <div>

      <div className="">
         
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold text-white "
          >
            Merchant and Customer Satisfaction is Our First Priority
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </div>
      <p className="py-6">
        We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.
      </p>
      <button className="btn btn-primary text-secondary  rounded-full hover:bg-secondary hover:text-primary">Become a Merchant</button>
      <button className="btn btn-primary text-primary btn-outline mx-4 rounded-full hover:text-secondary">Earn with Profast Courier</button>
    </div>
  </div>
  
</div>
  )
}
