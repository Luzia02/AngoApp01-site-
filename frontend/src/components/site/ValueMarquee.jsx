import React from "react";
import Marquee from "react-fast-marquee";

const WORDS = ["WEBSITES", "APLICATIVOS MÓVEIS", "PLATAFORMAS DIGITAIS", "LOJAS ONLINE", "SISTEMAS DE RESERVA", "UI / UX DESIGN", "E-COMMERCE", "SOLUÇÕES PERSONALIZADAS"];

export const ValueMarquee = () => {
  return (
    <div className="border-y border-line bg-surface/40 py-5">
      <Marquee speed={45} gradient={false} autoFill>
        {WORDS.map((w, i) => (
          <div key={i} className="flex items-center">
            <span className="mx-8 text-sm sm:text-base font-display font-semibold tracking-[0.15em] text-steel">{w}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          </div>
        ))}
      </Marquee>
    </div>
  );
};
