import React from "react";
import { Globe, Smartphone, LayoutGrid, Sparkles, ArrowUpRight, Check } from "lucide-react";
import { useLang } from "../../i18n";
import { wa } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";

const ICONS = [Globe, Smartphone, LayoutGrid, Sparkles];

export const Services = () => {
  const { t } = useLang();
  return (
    <section id="servicos" className="relative py-20 lg:py-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal>
          <Eyebrow>{t.services.label}</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-4 max-w-xl text-base text-steel leading-relaxed">{t.services.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {t.services.items.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={i} delay={(i % 2) * 0.1}>
                <div
                  data-testid={`service-card-${i}`}
                  className="group relative h-full rounded-2xl border border-line bg-surface/40 p-7 sm:p-9 hover:border-cyan/40 transition-colors duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    <span className="font-display text-5xl font-extrabold text-line group-hover:text-cyan/20 transition-colors duration-300">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-display font-bold text-white">{s.name}</h3>
                  <p className="mt-2 text-sm text-steel leading-relaxed">{s.desc}</p>

                  {s.list.length > 0 && (
                    <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                      {s.list.map((li, k) => (
                        <li key={k} className="flex items-center gap-2 text-sm text-white/90">
                          <Check size={14} className="text-cyan shrink-0" strokeWidth={3} />
                          {li}
                        </li>
                      ))}
                    </ul>
                  )}

                  <a
                    href={wa(t.waMessages.service(s.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`service-cta-${i}`}
                    className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-bold text-cyan hover:gap-3 transition-all duration-200"
                  >
                    {t.services.cta}
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
