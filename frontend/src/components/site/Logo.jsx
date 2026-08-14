import React from "react";

export const Logo = ({ className = "", showText = true }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`} data-testid="brand-logo">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1" y="1" width="32" height="32" rx="7" fill="#00E5FF" />
        <path d="M17 8 L11 26 M17 8 L23 26" stroke="#060A11" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.2 20.2 L20.8 20.2" stroke="#060A11" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      {showText && (
        <div className="leading-none">
          <span className="font-display font-extrabold text-[19px] tracking-tight text-white">
            Ango<span className="text-cyan">APPS</span>
          </span>
          <span className="block text-[9px] tracking-[0.28em] text-steel font-medium mt-0.5">
            SOLUÇÕES DIGITAIS
          </span>
        </div>
      )}
    </div>
  );
};
