import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLang } from "../../i18n";
import { wa, IMAGES } from "../../data/site";
import { scrollToId } from "../../lib/smooth";

const lineVariants = {
  hidden: { y: "110%" },
  visible: (i) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const Hero = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yMobile = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="inicio" ref={ref} className="relative overflow-hidden grain pt-[70px]">
      {/* glow orb */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-cyan/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 -left-40 h-[400px] w-[400px] rounded-full bg-cyan/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-8 items-center min-h-[calc(100vh-70px)] py-16 lg:py-8">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 mb-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-steel">{t.hero.badge}</span>
          </motion.div>

          <h1 className="font-display font-extrabold tracking-tighter text-white text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
            {t.hero.title.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className="block"
                  variants={lineVariants}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                >
                  {i === 2 ? (
                    <span className="text-cyan">{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-7 max-w-xl text-base sm:text-lg text-steel leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-9 flex flex-col sm:flex-row gap-3"
          >
            <a
              href={wa(t.waMessages.quote)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-primary-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-7 py-4 text-base font-bold text-ink hover:bg-cyan-hover transition-colors duration-200"
            >
              {t.hero.primary}
              <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => scrollToId("#demonstracoes")}
              data-testid="hero-secondary-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/40 px-7 py-4 text-base font-semibold text-white hover:border-cyan/50 transition-colors duration-200"
            >
              {t.hero.secondary}
              <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="mt-8 max-w-md text-sm text-steel/80 border-l-2 border-cyan/40 pl-4 italic"
          >
            {t.hero.note}
          </motion.p>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden md:block"
        >
          <motion.div style={{ y: yImg }} className="relative overflow-hidden rounded-2xl border border-line">
            <div className="absolute inset-0 bg-ink/30 z-10" />
            <img src={IMAGES.hero} alt="AngoAPPS soluções digitais" className="w-full h-[520px] object-cover" loading="eager" />
          </motion.div>
          <motion.div
            style={{ y: yMobile }}
            className="absolute -bottom-10 -left-10 w-[180px] rounded-2xl overflow-hidden border border-line glow-cyan hidden lg:block"
          >
            <img src={IMAGES.mobile} alt="App mockup" className="w-full h-[300px] object-cover" />
          </motion.div>
          <div className="absolute -top-6 -right-4 rounded-xl border border-line bg-surface/90 backdrop-blur-xl px-5 py-4 hidden lg:block">
            <div className="text-2xl font-display font-extrabold text-cyan">Web · App</div>
            <div className="text-xs text-steel tracking-wide">Platform · Angola</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
