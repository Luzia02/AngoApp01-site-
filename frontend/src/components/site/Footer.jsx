import React from "react";
import { MessageCircle, Instagram, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { useLang } from "../../i18n";
import { wa, INSTAGRAM, INSTAGRAM_HANDLE, EMAIL, WHATSAPP_DISPLAY } from "../../data/site";
import { scrollToId } from "../../lib/smooth";

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="relative border-t border-line bg-surface/30">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 py-16">
        {/* big word */}
        <div className="font-display font-extrabold tracking-tighter text-white/[0.06] text-6xl sm:text-8xl lg:text-[9rem] leading-none select-none">
          ANGOAPPS
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12 border-t border-line pt-12">
          <div>
            <Logo className="h-16" />
            <p className="mt-5 max-w-xs text-sm text-steel leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-steel">{t.footer.nav}</h4>
            <ul className="mt-5 space-y-3">
              {t.footer.links.map((l) => (
                <li key={l.href}>
                  <button
                    data-testid={`footer-link-${l.href.replace("#", "")}`}
                    onClick={() => scrollToId(l.href)}
                    className="text-sm text-white/80 hover:text-cyan transition-colors duration-200"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-steel">{t.footer.contact}</h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={wa(t.waMessages.nav)} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp" className="group flex items-center gap-3 text-sm text-white/80 hover:text-cyan transition-colors duration-200">
                  <MessageCircle size={17} className="text-cyan" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" data-testid="footer-instagram" className="group flex items-center gap-3 text-sm text-white/80 hover:text-cyan transition-colors duration-200">
                  <Instagram size={17} className="text-cyan" />
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} data-testid="footer-email" className="group flex items-center gap-3 text-sm text-white/80 hover:text-cyan transition-colors duration-200">
                  <Mail size={17} className="text-cyan" />
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-center md:text-left">
          <p className="text-xs text-steel">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
