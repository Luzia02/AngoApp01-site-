import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { ArrowUpRight, Check, MapPin, Star } from "lucide-react";
import { useLang } from "../../i18n";
import { wa, DEMOS } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";

const SPAN = [2, 1, 1, 2];

const DemoPreview = ({ demo, lang, t }) => {
  const nav = demo.nav[lang];
  const features = demo.features[lang];
  return (
    <div className="bg-ink text-white">
      {/* browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-surface sticky top-0 z-10">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 truncate rounded-md bg-ink border border-line px-3 py-1 text-xs text-steel">
          www.{demo.business.toLowerCase().replace(/[^a-z]/g, "")}.ao
        </div>
      </div>

      <div className="max-h-[72vh] overflow-y-auto">
        {/* mock site nav */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-line">
          <span className="font-display font-extrabold text-lg tracking-tight">{demo.business}</span>
          <div className="hidden sm:flex items-center gap-5">
            {nav.map((n, i) => (
              <span key={i} className={`text-xs font-medium ${i === 0 ? "text-cyan" : "text-steel"}`}>{n}</span>
            ))}
          </div>
        </div>

        {/* mock hero */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent z-10" />
          <img src={demo.image} alt={demo.business} className="w-full h-[280px] sm:h-[340px] object-cover" />
          <div className="absolute bottom-0 left-0 z-20 p-6 sm:p-8">
            <span className="inline-block rounded-full bg-cyan/15 border border-cyan/30 px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-cyan">
              {demo.key}
            </span>
            <h4 className="mt-3 font-display font-extrabold tracking-tighter text-2xl sm:text-4xl max-w-md leading-tight">
              {demo.hero[lang]}
            </h4>
            <p className="mt-2 text-sm text-steel max-w-sm">{demo.tag[lang]}</p>
            <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-sm font-bold text-ink pointer-events-none">
              {t.demos.dialog.demoBtn}
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* mock content cards */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[0, 1, 2].map((c) => (
              <div key={c} className="rounded-xl border border-line bg-surface overflow-hidden">
                <img src={demo.image} alt="" className="w-full h-20 object-cover opacity-80" />
                <div className="p-3">
                  <div className="flex items-center gap-1 text-cyan">
                    {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={9} fill="currentColor" />)}
                  </div>
                  <div className="mt-2 h-2 w-3/4 rounded bg-line" />
                  <div className="mt-1.5 h-2 w-1/2 rounded bg-line" />
                </div>
              </div>
            ))}
          </div>

          {/* features */}
          <h5 className="mt-8 text-xs font-bold tracking-[0.2em] uppercase text-steel">{t.demos.dialog.features}</h5>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-lg border border-line bg-surface/50 px-3.5 py-2.5">
                <Check size={15} className="text-cyan shrink-0" strokeWidth={3} />
                <span className="text-sm text-white/90">{f}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-steel">
            <MapPin size={13} className="text-cyan" /> Luanda, Angola
          </div>
        </div>

        {/* CTA band */}
        <div className="border-t border-line bg-surface p-6 sm:p-8 text-center">
          <p className="text-lg font-display font-bold text-white">{t.demos.dialog.liked}</p>
          <p className="mt-1 text-sm text-steel">{t.demos.dialog.likedDesc}</p>
          <a
            href={wa(t.waMessages.demo(demo.key))}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`demo-dialog-cta-${demo.id}`}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-7 py-3.5 text-base font-bold text-ink hover:bg-cyan-hover transition-colors duration-200"
          >
            {t.demos.dialog.cta}
            <ArrowUpRight size={18} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </div>
  );
};

export const Demonstrations = () => {
  const { t, lang } = useLang();
  const [active, setActive] = useState(null);

  return (
    <section id="demonstracoes" className="relative py-20 lg:py-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal>
          <Eyebrow>{t.demos.label}</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
            {t.demos.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-steel leading-relaxed">{t.demos.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[220px] sm:auto-rows-[260px]">
          {DEMOS.map((demo, i) => (
            <Reveal
              key={demo.id}
              delay={(i % 3) * 0.08}
              className={SPAN[i % 4] === 2 ? "lg:col-span-2" : "lg:col-span-1"}
            >
              <button
                data-testid={`demo-card-${demo.id}`}
                onClick={() => setActive(demo)}
                className="group relative h-full w-full overflow-hidden rounded-2xl border border-line text-left"
              >
                <img
                  src={demo.image}
                  alt={demo.business}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10 group-hover:from-ink/95 transition-colors duration-500" />
                <div className="relative z-10 flex h-full flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded-full bg-ink/70 backdrop-blur border border-line px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-cyan">
                      {demo.key}
                    </span>
                    <span className="opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cyan text-ink">
                      <ArrowUpRight size={18} strokeWidth={2.5} />
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-display font-bold text-white">{demo.business}</h3>
                  <p className="text-sm text-steel">{demo.tag[lang]}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                    {t.demos.demoTag} · {t.demos.preview}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-3xl w-[95vw] p-0 gap-0 border-line bg-ink overflow-hidden rounded-2xl">
          <DialogTitle className="sr-only">{active?.business}</DialogTitle>
          {active && <DemoPreview demo={active} lang={lang} t={t} />}
        </DialogContent>
      </Dialog>
    </section>
  );
};
