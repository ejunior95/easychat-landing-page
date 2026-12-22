import { Link } from "react-router-dom";
import { Logo } from "@/components/brand/Logo";
import { useLanguage } from "@/contexts/LanguageContext";
import { STRIPE_PORTAL_URL } from "@/config/env";
import { CONTACT_EMAIL, DOCS_URL, NPM_URL } from "@/config/links";

type FooterLink = { label: string; to?: string; href?: string };

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

const FooterLinkItem = ({ link }: { link: FooterLink }) =>
  link.to ? (
    <Link to={link.to} className={linkClass}>
      {link.label}
    </Link>
  ) : (
    <a
      href={link.href}
      className={linkClass}
      {...(link.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.label}
    </a>
  );

export const Footer = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t("footer.product"),
      links: [
        { label: t("nav.features"), to: "/#features" },
        { label: t("nav.playground"), to: "/#playground" },
        { label: t("nav.pricing"), to: "/#pricing" },
        { label: t("nav.faq"), to: "/#faq" },
      ],
    },
    {
      title: t("footer.developers"),
      links: [
        { label: t("footer.docs"), href: DOCS_URL },
        { label: t("footer.npm"), href: NPM_URL },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("footer.about"), to: "/about" },
        { label: t("footer.contact"), to: "/contact" },
      ],
    },
    {
      title: t("footer.account"),
      links: [
        { label: t("footer.dashboard"), to: "/dashboard" },
        ...(STRIPE_PORTAL_URL ? [{ label: t("footer.manage"), href: STRIPE_PORTAL_URL }] : []),
        { label: t("footer.support"), href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
  ];

  return (
    <footer className="border-t">
      <div className="container max-w-6xl py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="space-y-3">
            <Link to="/" className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Logo />
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">{t("footer.tagline")}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:contents">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="space-y-3">
                <h3 className="text-sm font-medium">{column.title}</h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLinkItem link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} EasyChat. {t("footer.rights")}
          </p>
          <p className="font-mono">easychat.ia.br</p>
        </div>
      </div>
    </footer>
  );
};
