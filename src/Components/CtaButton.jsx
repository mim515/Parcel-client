import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router"; 

export default function CtaButton({ text = "See More FAQ’s", onClick, to, className = "" }) {
  const ButtonContent = (
    <>
      {text}
      <div
        className="bg-secondary absolute top-1/2 -right-10 -translate-y-1/2
                   p-4 rounded-full ml-[-10px] z-10 border-4 border-white"
      >
        <ArrowUpRight className="text-white w-6 h-6" />
      </div>
    </>
  );

  return (
    <motion.div
      className={` text-center mx-auto ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
    >
      <div className="flex items-center group cursor-pointer text-center  mx-auto">
        <div className="relative text-center mx-auto">
          {to ? (
            <Link
              to={to}
              className="btn outline-0 border-0 bg-primary mx-auto hover:bg-[#b5d95a] transition-colors text-secondary font-semibold py-7 px-8 rounded-full text-lg inline-flex items-center justify-center relative"
            >
              {ButtonContent}
            </Link>
          ) : (
            <button
              onClick={onClick}
              className="btn outline-0 border-0 bg-primary mx-auto hover:bg-[#b5d95a] transition-colors text-secondary font-semibold py-7 px-8 rounded-full text-lg relative"
            >
              {ButtonContent}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
