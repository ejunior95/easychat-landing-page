import { ArrowUpRight, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import { PageLayout } from "@/components/landing/PageLayout";
import { Reveal } from "@/components/landing/Reveal";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_EMAIL, WHATSAPP_LABEL, WHATSAPP_URL } from "@/config/links";

interface Channel {
  icon: LucideIcon;
  title: string;
  detail: string;
  href: string;
  external: boolean;
}

const Contact = () => {
  const { t } = useLanguage();

  const channels: Channel[] = [
    { icon: MessageCircle, title: t("contact.whatsapp"), detail: WHATSAPP_LABEL, href: WHATSAPP_URL, external: true },
    { icon: Mail, title: t("contact.email"), detail: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  ];

  return (
    <PageLayout>
      <Section aria-labelledby="contact-title" containerClassName="max-w-3xl">
        <SectionHeader
          as="h1"
          titleId="contact-title"
          eyebrow={t("contact.eyebrow")}
          title={t("contact.title")}
          subtitle={t("contact.desc")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: Icon, title, detail, href, external }, index) => (
            <Reveal key={href} delay={index * 0.06}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col rounded-xl border bg-card p-6 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border bg-background text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-medium">{title}</h2>
                <p className="mt-1 font-mono text-sm text-muted-foreground">{detail}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
};

export default Contact;
