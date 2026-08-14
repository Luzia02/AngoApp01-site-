import React from "react";
import { useLang } from "../../i18n";
import { IMAGES } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";

export const About = () => {
  const { t } = useLang();
  return (
    <section id="sobre" className="relative py-20 lg:py-28 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan/10 blur-[130px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-line">
              <div className="absolute inset-0 bg-ink/40 z-10" />
              <img src={IMAGES.luanda} alt="Luanda, Angola" className="w-full h-[420px] object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:right-6 rounded-2xl border border-line bg-surface/95 backdrop-blur-xl px-6 py-5">
              <div className="text-3xl font-display font-extrabold text-cyan">Angola</div>
              <div className="text-xs text-steel tracking-wide">Feito para o mercado local</div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>{t.about.label}</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-white/90 leading-relaxed">{t.about.p1}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 text-base text-steel leading-relaxed">{t.about.p2}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
