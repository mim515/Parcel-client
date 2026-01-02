import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules';
import { Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import img1 from '../../../assets/Agents/Rectangle-2.png';
import img2 from '../../../assets/Agents/Rectangle-4.png';
import img3 from '../../../assets/Agents/Rectangle-1.png';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const testimonials = [
  {
    id: 1,
    name: "Awlad Hossin",
    role: "Senior Product Designer",
    image: img1,
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day."
  },
  {
    id: 2,
    name: "Rasel Ahamed",
    role: "CTO",
    image: img2,
    text: "Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!"
  },
  {
    id: 3,
    name: "Nasir Uddin",
    role: "CEO",
    image: img3,
    text: "The build quality and the support provided are exceptional. It has genuinely changed how I feel after a long day at the office."
  }
];

export default function TestimonialSlider() {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!swiperRef.current) return;
    const swiper = swiperRef.current.swiper;
    let goingNext = true; 

    const interval = setInterval(() => {
      if (!swiper) return;

      if (goingNext) {
        if (swiper.isEnd) goingNext = false;
        swiper.slideNext();
      } else {
        if (swiper.isBeginning) goingNext = true;
        swiper.slidePrev();
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
       
          <div className="text-center mb-16">
                   
                    <motion.h2 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="text-4xl md:text-5xl font-extrabold text-secondary mt-2"
                    >
                      What our customers are sayings
                    </motion.h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
                  
          <p className="max-w-2xl mx-auto mt-5 text-slate-500">
            Enhance posture, mobility, and well-being effortlessly with Posture Pro. 
            Achieve proper alignment and strengthen your body with ease!
          </p>
        </div>

        <div className="relative group">
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination, EffectCoverflow]}
            
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true} 
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
              slideShadows: false,
            }}
            pagination={{ clickable: true, el: '.custom-pagination' }}
            navigation={{ nextEl: '.next-btn', prevEl: '.prev-btn' }}
            className="pb-20"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id} className="max-w-[450px]">
                {({ isActive }) => (
                  <div className={`transition-all duration-500 p-8 rounded-3xl bg-white border border-slate-100 shadow-xl
                    ${isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-90'}`}>
                    <Quote className="w-12 h-12 text-primary mb-6 opacity-80" />
                    <p className="text-slate-600 text-lg leading-relaxed mb-8 italic">
                      "{item.text}"
                    </p>
                    <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                      <div className="relative">
                        <Sparkles size={16} className="text-primary" /><img src={item.image} alt={item.name} className="w-14 h-14 rounded-full border-2 border-primary p-0.5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{item.name}</h4>
                        <p className="text-sm text-slate-500">{item.role}</p>
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <button className="prev-btn absolute -left-12 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full shadow-lg bg-primary text-secondary transition-all">
            <ChevronLeft size={24} />
          </button>

          {/* Custom Pagination */}
          <div className="custom-pagination flex justify-center gap-2 mt-8" />
        </div>
      </div>

      <style jsx global>{`
        .custom-pagination .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #03373D;
          opacity: 1;
          transition: all 0.3s;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          width: 32px;
          border-radius: 6px;
          background: #CAEB66;
        }
      `}</style>
    </section>
  );
}
