import { CookieSettingsButton } from "@/components/analytics/consent";
import { aiAgentsLocales, aiAgentsPath } from "@/components/site/ai-agents-copy";
import { miningCopy, miningPath } from "@/components/site/mining-copy";
import { siteConfig } from "@/config/site";
import { type Dictionary, type Locale, localePath } from "@/lib/i18n";
import { hostPath } from "@/components/site/host-copy";
import { linkTarget } from "@/lib/utils";

import OctaLogo from "../../logos/octa";
import { SocialIcons } from "./socials";

const { console: consoleLinks, links } = siteConfig;

const socials = [
  { label: "X", href: links.x, icon: SocialIcons.x },
  { label: "Telegram", href: links.telegram, icon: SocialIcons.telegram },
  { label: "Discord", href: links.discord, icon: SocialIcons.discord },
  { label: "GitHub", href: links.github, icon: SocialIcons.github },
  { label: "Reddit", href: links.reddit, icon: SocialIcons.reddit },
  { label: "Medium", href: links.blog, icon: SocialIcons.medium },
  { label: "YouTube", href: links.youtube, icon: SocialIcons.youtube },
  { label: "Instagram", href: links.instagram, icon: SocialIcons.instagram },
];

const storageLabel: Record<Locale, string> = { en: "Persistent Storage", de: "Persistenter Speicher", it: "Archiviazione persistente", uk: "Постійне сховище", ru: "Постоянное хранилище", zh: "持久存储" };
const explore: Record<Locale, string> = { en: "Explore", de: "Entdecken", it: "Esplora", uk: "Огляд", ru: "Обзор", zh: "探索" };

export default function Footer({
  t,
  locale,
}: {
  t: Dictionary["footer"];
  locale: Locale;
}) {
  const columns = [
    {
      title: t.product,
      links: [
        { text: t.compute, href: consoleLinks.compute },
        { text: miningCopy[locale].nav, href: miningPath(locale) },
        { text: "OctaAI", href: locale === "en" ? "/ai-inference" : `/${locale}/ai-inference` },
        { text: storageLabel[locale], href: locale === "en" ? "/persistent-storage" : `/${locale}/persistent-storage` },
        { text: t.vpn, href: consoleLinks.vpn },
        { text: t.render, href: consoleLinks.render },
      ],
    },
    {
      title: explore[locale],
      links: [
        { text: t.gpuPrices, href: consoleLinks.pulse },
        { text: t.earn, href: hostPath(locale) },
        { text: t.agents, href: aiAgentsPath(aiAgentsLocales.includes(locale) ? locale : "en") },
      ],
    },
    {
      title: t.resources,
      links: [
        { text: t.docs, href: links.docs },
        { text: t.developers, href: links.developers },
        { text: t.blog, href: links.blog },
        { text: t.support, href: links.support },
        { text: t.contact, href: links.email },
      ],
    },
    {
      title: t.legal,
      cookies: true,
      links: [
        { text: t.privacy, href: links.privacy },
        { text: t.terms, href: links.terms },
      ],
    },
  ];

  return (
    <footer
      data-placement="footer"
      className="bg-background border-border dark:border-border/15 w-full border-t px-4 py-8"
    >
      <div className="max-w-container mx-auto">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4">
            <a
              href={localePath(locale)}
              className="flex items-center gap-2 text-lg font-bold"
            >
              <OctaLogo className="h-7 w-auto" />
              OctaSpace
            </a>
            <div className="flex flex-wrap gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...linkTarget(href)}
                  className="text-muted-foreground hover:text-foreground transition"
                >
                  <span className="sr-only">{label}</span>
                  <Icon className="block size-5.5" />
                </a>
              ))}
            </div>
            <div className="text-muted-foreground text-xs">
              © {new Date().getFullYear()} OctaSpace. {t.rights}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-6 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold">{column.title}</h3>
                {column.links.map((link) => (
                  <a
                    key={link.text}
                    href={link.href}
                    {...linkTarget(link.href)}
                    className="text-muted-foreground hover:text-foreground text-sm transition"
                  >
                    {link.text}
                  </a>
                ))}
                {column.cookies && (
                  <CookieSettingsButton
                    label={t.cookies}
                    className="text-muted-foreground hover:text-foreground cursor-pointer text-left text-sm transition"
                  />
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
