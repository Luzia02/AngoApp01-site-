import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { useLang } from "../../i18n";
import { wa } from "../../data/site";
import { scrollToId } from "../../lib/smooth";

export const Navbar = () => {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${
        scrolled ? "bg-ink/70 backdrop-blur-xl border-line" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1280px] px-5 lg:px-8 h-[70px] flex items-center justify-between">
        <button onClick={() => go("#inicio")} data-testid="nav-logo-btn" className="shrink-0">
          <Logo className="h-11 sm:h-12" />
        </button>

        <div className="hidden lg:flex items-center gap-7">
          {t.nav.links.map((l) => (
            <button
              key={l.href}
              data-testid={`nav-link-${l.href.replace("#", "")}`}
              onClick={() => go(l.href)}
              className="text-sm font-medium text-steel hover:text-white transition-colors duration-200"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center rounded-full border border-line p-0.5" data-testid="lang-toggle">
            {["pt", "en"].map((lg) => (
              <button
                key={lg}
                data-testid={`lang-${lg}`}
                onClick={() => setLang(lg)}
                className={`px-2.5 py-1 text-xs font-semibold uppercase rounded-full transition-colors duration-200 ${
                  lang === lg ? "bg-cyan text-ink" : "text-steel hover:text-white"
                }`}
              >
                {lg}
              </button>
            ))}
          </div>

          <a
            href={wa(t.waMessages.nav)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-whatsapp-cta"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-cyan px-4 py-2.5 text-sm font-bold text-ink hover:bg-cyan-hover transition-colors duration-200"
          >
            <MessageCircle size={16} strokeWidth={2.5} />
            {t.nav.cta}
          </a>

          <button
            data-testid="mobile-menu-btn"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-line text-white"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-ink/95 backdrop-blur-xl border-t border-line">
          <div className="px-5 py-6 flex flex-col gap-1">
            {t.nav.links.map((l) => (
              <button
                key={l.href}
                data-testid={`mobile-nav-link-${l.href.replace("#", "")}`}
                onClick={() => go(l.href)}
                className="text-left py-3 text-lg font-medium text-white border-b border-line/60"
              >
                {l.label}
              </button>
            ))}
            <div className="flex items-center gap-2 mt-4">
              {["pt", "en"].map((lg) => (
                <button
                  key={lg}
                  data-testid={`mobile-lang-${lg}`}
                  onClick={() => setLang(lg)}
                  className={`px-4 py-2 text-sm font-semibold uppercase rounded-full border ${
                    lang === lg ? "bg-cyan text-ink border-cyan" : "text-steel border-line"
                  }`}
                >
                  {lg}
                </button>
              ))}
            </div>
            <a
              href={wa(t.waMessages.nav)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-whatsapp-cta"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-5 py-3.5 text-base font-bold text-ink"
            >
              <MessageCircle size={18} strokeWidth={2.5} />
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
