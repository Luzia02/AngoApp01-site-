import React, { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useLang } from "../../i18n";
import { wa } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";

const field = "bg-surface border-line text-white placeholder:text-steel/60 focus-visible:ring-cyan focus-visible:border-cyan h-12 rounded-xl";

export const Quotation = () => {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", type: "", message: "" });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error(t.quote.required);
      return;
    }
    const L = t.quote.labels;
    const lines = [
      t.quote.waHeader,
      "",
      `${L.name}: ${form.name}`,
      form.company && `${L.company}: ${form.company}`,
      form.phone && `${L.phone}: ${form.phone}`,
      form.email && `${L.email}: ${form.email}`,
      form.type && `${L.type}: ${form.type}`,
      form.message && `${L.message}: ${form.message}`,
    ].filter(Boolean);
    window.open(wa(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="orcamento" className="relative py-20 lg:py-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Eyebrow>{t.quote.label}</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl">
              {t.quote.title}
            </h2>
            <p className="mt-5 text-base text-steel leading-relaxed max-w-md">{t.quote.subtitle}</p>
            <a
              href={wa(t.waMessages.quote)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="quote-direct-whatsapp"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-cyan hover:gap-3 transition-all duration-200"
            >
              <MessageCircle size={17} strokeWidth={2.4} />
              {t.quote.direct}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form
            onSubmit={submit}
            data-testid="quote-form"
            className="rounded-2xl border border-line bg-surface/40 p-6 sm:p-8"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-steel text-sm">{t.quote.fields.name} *</Label>
                <Input data-testid="quote-name" value={form.name} onChange={set("name")} className={field} placeholder={t.quote.fields.name} />
              </div>
              <div className="space-y-2">
                <Label className="text-steel text-sm">{t.quote.fields.company}</Label>
                <Input data-testid="quote-company" value={form.company} onChange={set("company")} className={field} placeholder={t.quote.fields.company} />
              </div>
              <div className="space-y-2">
                <Label className="text-steel text-sm">{t.quote.fields.phone}</Label>
                <Input data-testid="quote-phone" value={form.phone} onChange={set("phone")} className={field} placeholder="+244 ..." />
              </div>
              <div className="space-y-2">
                <Label className="text-steel text-sm">{t.quote.fields.email}</Label>
                <Input data-testid="quote-email" type="email" value={form.email} onChange={set("email")} className={field} placeholder="email@exemplo.com" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label className="text-steel text-sm">{t.quote.fields.type}</Label>
                <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}>
                  <SelectTrigger data-testid="quote-type" className={field}>
                    <SelectValue placeholder={t.quote.fields.typePlaceholder} />
                  </SelectTrigger>
                  <SelectContent className="bg-surface border-line text-white">
                    {t.quote.types.map((opt) => (
                      <SelectItem key={opt} value={opt} data-testid={`quote-type-${opt}`} className="focus:bg-cyan/15 focus:text-white">
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label className="text-steel text-sm">{t.quote.fields.message}</Label>
                <Textarea
                  data-testid="quote-message"
                  value={form.message}
                  onChange={set("message")}
                  rows={4}
                  className="bg-surface border-line text-white placeholder:text-steel/60 focus-visible:ring-cyan focus-visible:border-cyan rounded-xl resize-none"
                  placeholder={t.quote.fields.messagePlaceholder}
                />
              </div>
            </div>

            <button
              type="submit"
              data-testid="quote-submit"
              className="group mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-7 py-4 text-base font-bold text-ink hover:bg-cyan-hover transition-colors duration-200"
            >
              {t.quote.submit}
              <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
