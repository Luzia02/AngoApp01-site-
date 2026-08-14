import React from "react";
import { useLang } from "../../i18n";
import { Reveal, Eyebrow } from "./Reveal";

export const WhyUs = () => {
  const { t } = useLang();
  return (
    <section className="relative py-20 lg:py-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Eyebrow>{t.why.label}</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
              {t.why.title}
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-line border-t border-line">
          {t.why.items.map((item, i) => (
            <Reveal key={i} delay={(i % 4) * 0.06}>
              <div
                data-testid={`why-item-${i}`}
                className="group flex items-baseline gap-5 py-6 hover:pl-2 transition-[padding] duration-300"
              >
                <span className="font-display text-sm font-bold text-cyan tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xl sm:text-2xl font-display font-medium text-white group-hover:text-cyan transition-colors duration-300">
                  {item}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
