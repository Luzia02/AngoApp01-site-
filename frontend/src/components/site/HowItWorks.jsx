import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../../i18n";
import { wa } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";

export const HowItWorks = () => {
  const { t } = useLang();
  return (
    <section id="como-funciona" className="relative py-20 lg:py-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal>
          <Eyebrow>{t.how.label}</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
            {t.how.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.how.steps.map((step, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div
                data-testid={`step-card-${i}`}
                className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/40 p-7 hover:border-cyan/40 transition-colors duration-300"
              >
                <span className="pointer-events-none absolute -top-4 -right-2 font-display text-8xl font-extrabold text-white/[0.04] group-hover:text-cyan/10 transition-colors duration-300">
                  {step.n}
                </span>
                <div className="relative">
                  <span className="text-sm font-bold tracking-[0.2em] text-cyan">{step.n}</span>
                  <div className="mt-3 h-px w-full bg-line" />
                  <h3 className="mt-4 text-lg font-display font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-steel leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10">
            <a
              href={wa(t.waMessages.start)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="how-cta"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan px-7 py-4 text-base font-bold text-ink hover:bg-cyan-hover transition-colors duration-200"
            >
              {t.how.cta}
              <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
