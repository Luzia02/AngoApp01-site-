import React from "react";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { useLang } from "../../i18n";
import { wa } from "../../data/site";
import { Reveal } from "./Reveal";
import { scrollToId } from "../../lib/smooth";

export const FinalCta = () => {
  const { t } = useLang();
  return (
    <section className="relative py-24 lg:py-36 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[420px] w-[420px] rounded-full bg-cyan/15 blur-[150px]" />
      </div>
      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display font-extrabold tracking-tighter text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            {t.finalCta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-steel">{t.finalCta.subtitle}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={wa(t.waMessages.nav)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="final-whatsapp-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-8 py-4 text-base font-bold text-ink hover:bg-cyan-hover transition-colors duration-200 w-full sm:w-auto"
            >
              <MessageCircle size={18} strokeWidth={2.5} />
              {t.finalCta.whatsapp}
            </a>
            <button
              onClick={() => scrollToId("#orcamento")}
              data-testid="final-quote-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/40 px-8 py-4 text-base font-semibold text-white hover:border-cyan/50 transition-colors duration-200 w-full sm:w-auto"
            >
              {t.finalCta.quote}
              <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
