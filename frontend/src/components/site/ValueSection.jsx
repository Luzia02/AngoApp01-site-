import React from "react";
import { Globe, Smartphone, LayoutGrid, Sparkles } from "lucide-react";
import { useLang } from "../../i18n";
import { Reveal } from "./Reveal";

const ICONS = [Globe, Smartphone, LayoutGrid, Sparkles];

export const ValueSection = () => {
  const { t } = useLang();
  return (
    <section id="solucoes" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
          {t.values.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div
                  data-testid={`value-card-${i}`}
                  className="group h-full bg-ink p-8 hover:bg-surface transition-colors duration-300"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface text-cyan group-hover:border-cyan/50 transition-colors duration-300">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-6 text-lg font-display font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-steel leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
