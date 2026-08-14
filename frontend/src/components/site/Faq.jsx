import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { useLang } from "../../i18n";
import { Reveal, Eyebrow } from "./Reveal";

export const Faq = () => {
  const { t } = useLang();
  return (
    <section id="faq" className="relative py-20 lg:py-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 grid lg:grid-cols-[0.7fr_1.3fr] gap-12">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Eyebrow>{t.faq.label}</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
              {t.faq.title}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full border-t border-line" data-testid="faq-accordion">
            {t.faq.items.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-line">
                <AccordionTrigger
                  data-testid={`faq-trigger-${i}`}
                  className="text-left text-base sm:text-lg font-display font-semibold text-white hover:text-cyan hover:no-underline py-6 [&>svg]:text-cyan"
                >
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-steel text-[15px] leading-relaxed pb-6 max-w-2xl">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
};
