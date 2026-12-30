import { Menu } from "lucide-react";

import { siteConfig } from "@/config/site";
import { type Dictionary, type Locale, localePath } from "@/lib/i18n";
import { miningCopy, miningPath } from "@/components/site/mining-copy";
import { hostPath } from "@/components/site/host-copy";
import { linkTarget } from "@/lib/utils";

import OctaLogo from "../../logos/octa";
import { Button } from "../../ui/button";
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "../../ui/navbar";
import { Sheet, SheetContent, SheetTrigger } from "../../ui/sheet";
import LanguageSwitcher from "../language-switcher";

const name = "OctaSpace";

export default function Navbar({
  t,
  languageLabel,
  locale,
}: {
  t: Dictionary["nav"];
  languageLabel: string;
  locale: Locale;
}) {
  // Shown inline from lg up (German and Ukrainian labels are long); the phone
  // and tablet menu lists them after Get Started.
  const links = [
    { text: t.gpuPrices, href: siteConfig.console.pulse },
    { text: t.earn, href: hostPath(locale) },
    { text: miningCopy[locale].nav, href: miningPath(locale) },
    { text: "AI Inference", href: `${localePath(locale).replace(/\/$/, "")}/ai-inference` },
    { text: t.render, href: siteConfig.console.render },
    { text: t.docs, href: siteConfig.links.docs },
    { text: t.blog, href: siteConfig.links.blog },
  ];
  const mobileLinks = [
    { text: t.getStarted, href: siteConfig.console.compute },
    ...links,
    { text: t.console, href: siteConfig.console.home },
  ];
  const home = localePath(locale);

  return (
    <header
      data-placement="navbar"
      className="fade-bottom sticky top-0 z-50 px-4 pb-1 backdrop-blur-lg"
    >
      <div className="max-w-container mx-auto">
        <NavbarComponent>
          <NavbarLeft className="shrink-0">
            <a
              href={home}
              className="flex shrink-0 items-center gap-2 text-lg font-bold sm:text-xl"
            >
              <OctaLogo className="h-8 w-auto" />
              {name}
            </a>
          </NavbarLeft>
          <NavbarRight className="gap-1 sm:gap-4">
            <div className="hidden items-center gap-6 text-sm lg:flex">
              {links.map((link) => (
                <a
                  key={link.text}
                  href={link.href}
                  {...linkTarget(link.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </div>
            <LanguageSwitcher current={locale} label={languageLabel} />
            <Button variant="outline" className="max-[359px]:hidden max-sm:px-2.5 max-sm:text-[13px]" asChild>
              <a
                href={siteConfig.console.compute}
                {...linkTarget(siteConfig.console.compute)}
              >
                {t.getStarted}
              </a>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 lg:hidden"
                >
                  <Menu className="size-5" />
                  <span className="sr-only">{t.menu}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav
                  data-placement="navbar_mobile"
                  className="grid gap-6 text-lg font-medium"
                >
                  <a
                    href={home}
                    className="flex items-center gap-2 text-xl font-bold"
                  >
                    <span>{name}</span>
                  </a>
                  {mobileLinks.map((link) => (
                    <a
                      key={link.text}
                      href={link.href}
                      {...linkTarget(link.href)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {link.text}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  );
}
