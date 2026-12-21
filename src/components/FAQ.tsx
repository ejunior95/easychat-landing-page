import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/landing/Reveal";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRIAL_DAYS, TRIAL_REPLIES } from "@/config/plans";
import type { TranslationKey } from "@/i18n";
import { formatNumber } from "@/lib/format";

const ITEMS: { id: string; q: TranslationKey; a: TranslationKey }[] = [
  { id: "billing", q: "faq.billing.q", a: "faq.billing.a" },
  { id: "reply", q: "faq.reply.q", a: "faq.reply.a" },
  { id: "quota", q: "faq.quota.q", a: "faq.quota.a" },
  { id: "change", q: "faq.change.q", a: "faq.change.a" },
  { id: "sites", q: "faq.sites.q", a: "faq.sites.a" },
  { id: "lifetime", q: "faq.lifetime.q", a: "faq.lifetime.a" },
  { id: "ownBackend", q: "faq.ownBackend.q", a: "faq.ownBackend.a" },
  { id: "frameworks", q: "faq.frameworks.q", a: "faq.frameworks.a" },
  { id: "data", q: "faq.data.q", a: "faq.data.a" },
  { id: "publicKey", q: "faq.publicKey.q", a: "faq.publicKey.a" },
];

export const FAQ = () => {
  const { t, language } = useLanguage();
  const vars = { days: TRIAL_DAYS, replies: formatNumber(TRIAL_REPLIES, language) };
  const half = Math.ceil(ITEMS.length / 2);
  const columns = [ITEMS.slice(0, half), ITEMS.slice(half)];

  return (
    <Section id="faq" aria-labelledby="faq-title" className="border-t">
      <SectionHeader
        titleId="faq-title"
        eyebrow={t("faq.eyebrow")}
        title={t("faq.title")}
        subtitle={t("faq.subtitle")}
      />
      <Reveal>
        <div className="grid gap-x-10 lg:grid-cols-2">
          {columns.map((items, index) => (
            <Accordion key={index} type="single" collapsible className="w-full">
              {items.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger className="text-left text-base font-medium hover:no-underline lg:text-lg">
                    {t(item.q)}
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty leading-relaxed text-muted-foreground lg:text-base">
                    {t(item.a, vars)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      </Reveal>
    </Section>
  );
};
