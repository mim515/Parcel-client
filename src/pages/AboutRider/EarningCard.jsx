import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import earningImage from '../../assets/tiny-deliveryman.png'
import { Link } from 'react-router';
import CtaButton from '../../Components/CtaButton';

const EarningCard = () => {
  return (
    <div className=" p-8 flex justify-center items-center min-h-[400px]">
      {/* Main Container */}
      <div className="bg-base-100 rounded-4xl p-12  w-full flex flex-col items-center text-center shadow-sm">
        
        {/* Illustration Placeholder */}
        <div className="mb-6">
          {/* Replace with your actual SVG or Image path */}
          <img 
            src={earningImage}
            alt="Delivery illustration" 
            className="h-24 w-auto"
          />
        </div>

        {/* Heading */}
        <h2 className="text-secondary text-5xl font-bold mb-6 tracking-tight">
          How Earning Works
        </h2>

        {/* Description */}
        <p className="text-[#6b7280] text-lg max-w-2xl mb-10 leading-relaxed">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. 
          From personal packages to business shipments — we deliver on time, every time.
        </p>

        {/* Button Group */}
        {/* <div className="flex items-center group cursor-pointer">
          <button className="bg-primary hover:bg-[#b5d95a] transition-colors text-secondary font-semibold py-4 px-10 rounded-full text-lg">
            
          </button>
          <Link to="/beRider" className="bg-secondary p-4 rounded-full ml-[-10px] z-10 border-4 border-white">
            <ArrowUpRight className="text-white w-6 h-6" />
          </Link>
        </div> */}
        <CtaButton text="Be a Rider" to="/beRider" />

      </div>
    </div>
  );
};

export default EarningCard;