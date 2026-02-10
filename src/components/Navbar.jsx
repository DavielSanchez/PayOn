import React from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-50 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.03)] px-5 py-4">
      <div className="relative flex items-center w-full justify-between">
        {/* Botón Volver con feedback táctil */}
        <button
          onClick={() => navigate(-1)}
          className="z-10 p-2 -ml-2 text-gray-400 hover:text-[#457ae2] active:scale-90 transition-all duration-200"
        >
          <ArrowLeft size={24} strokeWidth={2.5} />
        </button>

        {/* Logo PayOn Premium */}
        <div className="absolute left-1/2 -translate-x-1/2 select-none">
          <div className="flex items-center gap-0">
            <h1 className="text-[26px] tracking-[-0.04em] leading-none">
              <span className="font-black text-[#457ae2]">Pay</span>
              <span className="font-extralight text-gray-900">On</span>
            </h1>
            {/* Punto de acento sutil */}
            <div className="w-1.5 h-1.5 rounded-full bg-[#457ae2] ml-0.5 mt-2 shadow-[0_0_8px_rgba(69,122,226,0.4)]"></div>
          </div>
        </div>

        {/* Espaciador invisible para balancear el Flexbox */}
        <div className="w-9" />
      </div>
    </div>
  );
};

export default Navbar;
