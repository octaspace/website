import "@/app/globals.css";

import type { CSSProperties } from "react";

import CookieConsent from "@/components/analytics/consent";
import SourceParams from "@/components/analytics/source-params";
import Footer from "@/components/sections/footer/default";
import Navbar from "@/components/sections/navbar/sticky";
import { siteConfig } from "@/config/site";
import { inter } from "@/lib/fonts";
import { getDictionary, type Locale, localeTags } from "@/lib/i18n";

// Maps the semantic theme variables to the `octa` brand (styles/theme.css).
const octaBrand = {
  "--brand-foreground": "var(--brand-octa-foreground)",
  "--brand": "var(--brand-octa)",
  "--primary": "light-dark(var(--brand-octa), oklch(0.985 0 0))",
  "--background": "var(--background-octa)",
  "--muted": "var(--background-titanium)",
  "--radius": "var(--radius-default)",
} as CSSProperties;

// Inter has no Chinese characters: they come from the system's own font, a web
// font of them would weigh megabytes.
const chineseFonts = `${inter.style.fontFamily}, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Noto Sans CJK SC", sans-serif`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OctaSpace",
  url: "https://octa.space/",
  logo: "https://octa.space/logo-512.png",
  sameAs: [
    siteConfig.links.x,
    siteConfig.links.telegram,
    siteConfig.links.discord,
    siteConfig.links.github,
    siteConfig.links.reddit,
    siteConfig.links.blog,
    siteConfig.links.youtube,
    siteConfig.links.instagram,
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@octa.space",
    contactType: "customer support",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "OctaSpace",
  url: "https://octa.space/",
};

// The document of every page in one language: <html lang>, the chrome
// (navbar, footer, cookie banner) and the site-wide JSON-LD. Each root layout
// (app/(en)/layout.tsx, app/(intl)/[locale]/layout.tsx) renders it.
export default function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getDictionary(locale);

  return (
    <html
      lang={localeTags[locale].lang}
      style={{ colorScheme: "dark" }}
      className="dark"
    >
      <body
        className={`${inter.className} bg-background antialiased`}
        style={locale === "zh" ? { fontFamily: chineseFonts } : undefined}
      >
        {/* Google Analytics: loaded by the banner, only with consent. */}
        <SourceParams />
        <CookieConsent t={t.consent} />

        <script
          id="json-ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          id="json-ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <div className="flex min-h-screen flex-col" style={octaBrand}>
          <Navbar t={t.nav} languageLabel={t.footer.language} locale={locale} />
          {children}
          <Footer t={t.footer} locale={locale} />
        </div>
      </body>
    </html>
  );
}
