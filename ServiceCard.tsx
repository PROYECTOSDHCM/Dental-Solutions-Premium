
import React from 'react';
import { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description }) => {
  return (
    <div className="group relative h-[380px] md:h-[420px] bg-white border border-[#2ac2eb]/15 p-10 flex flex-col justify-end transition-all duration-500 hover:border-[#2ac2eb] hover:bg-[#f8ffff] overflow-hidden cursor-default md:cursor-none shadow-md hover:shadow-2xl rounded-xl">
      {/* Brand Accent */}
      <div className="absolute top-8 left-8 flex items-center space-x-3">
        <div className="w-2 h-2 rounded-full bg-[#2ac2eb] group-hover:scale-150 transition-transform duration-500"></div>
        <span className="text-[#2ac2eb] font-bold text-[9px] tracking-[0.5em] uppercase opacity-60">PROTOCOLOS PREMIUM</span>
      </div>
      
      <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-4">
        <h3 className="text-2xl md:text-3xl font-black text-[#2ac2eb] mb-5 leading-[1.1] tracking-tighter uppercase">
          {title}
        </h3>
        <p className="text-[#1e293b]/80 text-base md:text-lg leading-relaxed transition-colors duration-500 group-hover:text-[#1e293b] font-normal">
          {description}
        </p>
      </div>

      {/* Decorative background accent - subtly colored */}
      <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#2ac2eb]/5 rounded-full blur-3xl group-hover:bg-[#2ac2eb]/15 transition-all duration-700"></div>
      
      {/* Interactive Accent Bar - Thicker for mobile visual aid */}
      <div className="absolute bottom-0 left-0 w-full h-[6px] bg-[#2ac2eb] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
};

export default ServiceCard;
