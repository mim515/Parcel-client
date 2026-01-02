import React from 'react';
import { Linkedin, X, Facebook, Youtube } from 'lucide-react';
import ProFastLogo from '../ProFastLogo/ProFastLogo';

const Footer = () => {
  const links = ["Home", "Send A Parcel", "Coverage ", "Dashboard", "Be A Rider", "About Us"];

  const socialLinks = [
    { icon: Linkedin, href: "#", bg: "bg-blue-600", hoverBg: "hover:bg-blue-700", text: "text-white" },
    { icon: X, href: "#", bg: "bg-white", hoverBg: "hover:bg-gray-200", text: "text-black" },
    { icon: Facebook, href: "#", bg: "bg-blue-700", hoverBg: "hover:bg-blue-800", text: "text-white" },
    { icon: Youtube, href: "#", bg: "bg-red-600", hoverBg: "hover:bg-red-700", text: "text-white" },
  ];
  
  const LogoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM12 20c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z" fill="currentColor"/>
      <path d="M12 7l-5 5 2 2h6l2-2-5-5z" fill="currentColor"/>
    </svg>
  );

  return (
    <footer className="bg-secondary rounded-3xl mt-8 text-white py-12 ">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center space-x-2 mb-4">
         <ProFastLogo className="!text-white" />
        </div>

        <p className="max-w-lg text-gray-400 mb-8 leading-relaxed text-sm">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
        </p>

        <div className="w-full h-px bg-gray-800 mb-8" />

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-4 mb-8">
          {links.map((link, index) => (
            <a
              key={`nav-${index}`} // fixed key
              href={`/`}
              className="text-gray-300 hover:text-primary transition-colors duration-200 text-sm font-medium"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="w-full h-px bg-gray-800 mb-8" />

        <div className="flex space-x-4">
          {socialLinks.map(({ icon: SocialIcon }, index) => (
            <a
              key={`social-${index}`} // fixed key
              href="/sendParcel"
              target="_blank"
              rel="noopener noreferrer"
              className={`
                p-2
                rounded-full
                border border-gray-700
                transition-all duration-300
                ${SocialIcon.bg} ${SocialIcon.hoverBg} ${SocialIcon.text}
                shadow-lg hover:bg-primary hover:text-black
              `}
              aria-label={SocialIcon.name}
            >
              <SocialIcon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
