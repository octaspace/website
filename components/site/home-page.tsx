import { Button } from "@/components/ui/button";
import {
  Blocks,
  Box,
  Download,
  Globe,
  Hexagon,
  ListChecks,
  Logs,
  Microchip,
  MonitorCog,
  Power,
  Rocket,
  Settings,
  Share2,
  Shield,
  Terminal,
} from "lucide-react";

import MockupBrowserIllustration from "@/components/illustrations/mockup-browser";
import MockupMobileIllustration from "@/components/illustrations/mockup-mobile";
import MockupResponsiveTopIllustration from "@/components/illustrations/mockup-responsive-top";
import PipelineIllustration from "@/components/illustrations/pipeline";
import RisingLargeIllustration from "@/components/illustrations/rising-large";
import SshTerminalIllustration from "@/components/illustrations/terminal";
import TilesIllustration from "@/components/illustrations/tiles";
import AgentsSection from "@/components/sections/agents/default";
import BentoGrid from "@/components/sections/bento-grid/3-rows-top";
import CTA from "@/components/sections/cta/default";
import FAQ, { faqJsonLd } from "@/components/sections/faq/default";
import FeatureIllustrationBottom from "@/components/sections/feature/illustration-bottom";
import FeatureStickyLeft from "@/components/sections/feature/sticky-left";
import FeatureStickyRight from "@/components/sections/feature/sticky-right";
import Hero from "@/components/sections/hero/layers";
import { hostPath } from "@/components/site/host-copy";
import HostSection from "@/components/sections/host/default";
import Items from "@/components/sections/items/default-brand";
import {
  DemandBand,
  DemandSticky,
  HeroOffer,
  NetworkPricing,
  NetworkSnapshotProvider,
  NetworkStatsGridBoxed,
  NetworkStatsStrip,
} from "@/components/sections/network-snapshot";
import TabsTop from "@/components/sections/tabs/top";
import { Mockup, MockupFrame } from "@/components/ui/mockup";
import Screenshot from "@/components/ui/screenshot";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale, localeTags } from "@/lib/i18n";
import { getOctaNetworkSnapshot } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

// The icons of the features list, in the order of `features.items`.
const featureIcons = [
  Power,
  Download,
  Blocks,
  Globe,
  Settings,
  Logs,
  Hexagon,
  Microchip,
];

// The landing page in one language: / renders it in English, /de, /it and
// /uk in theirs (app/(en) and app/(intl)/[locale]).
export default async function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const intl = localeTags[locale].intl;
  const networkSnapshot = await getOctaNetworkSnapshot();

  const video = (src: string) => (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      poster="/img/poster.webp"
      controls={false}
      className="absolute h-full w-full object-contain mix-blend-lighten"
    >
      {t.videoFallback}
    </video>
  );

  // /gpu-marketplace is English only for now.
  const marketplaceLink = (label: string) =>
    locale === "en" ? (
      // h-auto and wrapping let the longest label fit a phone screen.
      <Button variant="outline" asChild className="relative z-10 h-auto min-h-11 max-w-full whitespace-normal">
        <a href="/gpu-marketplace">{label} →</a>
      </Button>
    ) : null;

  return (
    <NetworkSnapshotProvider initialSnapshot={networkSnapshot}>
      <script
        id="json-ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t.faq)) }}
      />
      <main className="flex-1">
        <div data-placement="hero" className="contents">
          <Hero
            title={t.hero.title}
            description={
              <>
                <p>{t.hero.description}</p>
                <HeroOffer t={t.hero} intl={intl} />
              </>
            }
            buttons={[
              {
                href: siteConfig.console.compute,
                text: t.hero.rent,
                variant: "glow",
              },
              {
                href: siteConfig.console.hostCalculator,
                text: t.hero.earn,
                variant: "outline",
              },
            ]}
            screenshotAlts={t.hero.screenshots}
          />
        </div>
        <NetworkStatsGridBoxed t={t.stats} intl={intl} />
        <div data-placement="demand" className="contents">
          <DemandBand locale={locale} href={siteConfig.console.compute} />
        </div>
        <div data-placement="features" className="contents">
          <BentoGrid
            title={t.platform.title}
            description={t.platform.description}
            tiles={[
              {
                title: t.platform.marketplace.title,
                description: (
                  <div className="flex max-w-[320px] flex-col items-start gap-2 lg:max-w-[460px]">
                    <p>{t.platform.marketplace.description}</p>
                    {marketplaceLink("Explore the GPU Marketplace")}
                  </div>
                ),
                visual: (
                  <div className="min-h-[240px] grow basis-0 sm:p-4 md:min-h-[320px] md:py-12 lg:min-h-[360px]">
                    <MockupBrowserIllustration />
                  </div>
                ),
                size: "col-span-12 md:flex-row",
              },
              {
                title: t.platform.apps.title,
                description: (
                  <p className="max-w-[460px]">{t.platform.apps.description}</p>
                ),
                visual: (
                  <div className="min-h-[160px] grow items-center self-center">
                    <TilesIllustration />
                  </div>
                ),
                icon: (
                  <Rocket className="text-muted-foreground size-6 stroke-1" />
                ),
                size: "col-span-12 md:col-span-6 lg:col-span-5",
                href: siteConfig.console.apps,
              },
              {
                title: t.platform.containers.title,
                description: (
                  <p className="max-w-[460px]">
                    {t.platform.containers.description}
                  </p>
                ),
                visual: (
                  <div className="min-h-[240px] w-full grow items-center self-center px-4 lg:px-12">
                    <SshTerminalIllustration />
                  </div>
                ),
                icon: (
                  <Terminal className="text-muted-foreground size-6 stroke-1" />
                ),
                size: "col-span-12 md:col-span-6 lg:col-span-7",
                href: siteConfig.console.apps,
              },
              {
                title: t.platform.render.title,
                description: (
                  <div className="flex max-w-[460px] flex-col gap-4">
                    <p>{t.platform.render.description}</p>
                  </div>
                ),
                visual: (
                  <div className="min-h-[240px] grow basis-0 sm:p-4 md:min-h-[320px] md:py-12 lg:min-h-[360px]">
                    <MockupResponsiveTopIllustration />
                  </div>
                ),
                icon: <Box className="text-muted-foreground size-6 stroke-1" />,
                size: "col-span-12 md:col-span-6 lg:col-span-6",
                href: siteConfig.console.render,
              },
              {
                title: t.platform.vpn.title,
                description: (
                  <p className="max-w-[460px]">{t.platform.vpn.description}</p>
                ),
                visual: (
                  <div className="min-h-[240px] w-full grow items-center self-center px-4 lg:px-12">
                    <MockupMobileIllustration />
                  </div>
                ),
                icon: (
                  <Shield className="text-muted-foreground size-6 stroke-1" />
                ),
                size: "col-span-12 md:col-span-6 lg:col-span-6",
                href: siteConfig.console.vpn,
              },
              {
                title: t.platform.p2p.title,
                description: (
                  <p className="max-w-[460px]">{t.platform.p2p.description}</p>
                ),
                visual: (
                  <div className="min-h-[240px] w-full grow items-center self-center px-4 lg:px-12">
                    <PipelineIllustration />
                  </div>
                ),
                icon: (
                  <Share2 className="text-muted-foreground size-6 stroke-1" />
                ),
                size: "col-span-12 md:flex-row",
                href: siteConfig.console.hostCalculator,
              },
            ]}
          />
        </div>
        <FeatureIllustrationBottom
          title={t.boundaries.title}
          description={t.boundaries.description}
          visual={<RisingLargeIllustration />}
        />
        <NetworkStatsStrip
          t={t.stats}
          intl={intl}
          className="py-8 sm:py-12 md:py-6"
        />
        <div className="bg-off-black relative h-[300px] w-full md:h-[500px]">
          {video("/img/CPU.mp4")}
        </div>
        <TabsTop
          title={t.workflow.title}
          description={t.workflow.description}
          defaultTab="create-tasks"
          tabs={[
            {
              value: "create-tasks",
              title: t.workflow.choose.title,
              description: t.workflow.choose.description,
              icon: (
                <ListChecks className="size-4 shrink-0 stroke-1 md:h-5 md:w-5" />
              ),
              content: (
                <MockupFrame size="small">
                  <Mockup type="responsive">
                    <Screenshot
                      src="/img/marketplace1.webp"
                      alt={t.workflow.choose.alt}
                      width={1248}
                      height={765}
                    />
                  </Mockup>
                </MockupFrame>
              ),
            },
            {
              value: "organize",
              title: t.workflow.select.title,
              description: t.workflow.select.description,
              icon: (
                <MonitorCog className="size-4 shrink-0 stroke-1 md:h-5 md:w-5" />
              ),
              content: (
                <MockupFrame size="small">
                  <Mockup type="responsive">
                    <Screenshot
                      src="/img/node.webp"
                      alt={t.workflow.select.alt}
                      width={1248}
                      height={765}
                    />
                  </Mockup>
                </MockupFrame>
              ),
            },
            {
              value: "collaborate",
              title: t.workflow.deploy.title,
              description: t.workflow.deploy.description,
              icon: (
                <Share2 className="size-4 shrink-0 stroke-1 md:h-5 md:w-5" />
              ),
              content: (
                <MockupFrame size="small">
                  <Mockup type="responsive">
                    <Screenshot
                      src="/img/configure.webp"
                      alt={t.workflow.deploy.alt}
                      width={1248}
                      height={765}
                    />
                  </Mockup>
                </MockupFrame>
              ),
            },
          ]}
        />
        {locale === "en" && (
          // Pulled up into the workflow section's bottom padding.
          <p className="-mt-6 px-4 pb-8 text-center sm:-mt-10 md:-mt-14">
            {marketplaceLink("See how the GPU marketplace works")}
          </p>
        )}
        <AgentsSection t={t.agents} />
        <Items
          title={t.features.title}
          items={t.features.items.map((item, index) => {
            const Icon = featureIcons[index] ?? Power;
            return {
              ...item,
              icon: <Icon className="text-muted-foreground size-6 stroke-1" />,
            };
          })}
        />
        <div className="bg-off-black relative h-[300px] w-full md:h-[700px]">
          {video("/img/GPU2.mp4")}
        </div>
        <div data-placement="pricing" className="contents">
          <NetworkPricing t={t.pricing} className="pt-0 pb-8" />
          {locale === "en" && (
            <p className="px-4 pb-10 text-center">
              {marketplaceLink("Explore all available GPUs and marketplace features")}
            </p>
          )}
        </div>
        <div data-placement="host" className="contents">
          <HostSection t={t.host} />
        <p className="px-4 pb-8 text-center">
          <a href={hostPath(locale)} className="text-brand font-medium underline underline-offset-4">
            {{ en: "How to earn with your GPU on OctaSpace", de: "So verdienst du mit deiner GPU auf OctaSpace", it: "Come guadagnare con la tua GPU su OctaSpace", uk: "Як заробляти на своїй GPU в OctaSpace", ru: "Как зарабатывать на своей GPU в OctaSpace", zh: "如何在 OctaSpace 用 GPU 赚钱" }[locale]}
          </a>
        </p>
        </div>
        <FeatureStickyRight
          title={t.render.title}
          description={
            <>
              <p>{t.render.description}</p>
              <a
                href={siteConfig.links.renderDocs}
                {...linkTarget(siteConfig.links.renderDocs)}
                className="text-foreground underline-offset-6 hover:underline"
              >
                {t.render.more}
              </a>
            </>
          }
          videoSrc="/img/ship.mp4"
        />
        <FeatureStickyLeft
          title={t.vpn.title}
          image="/img/phone.webp"
          imageAlt={t.vpn.imageAlt}
          description={<p>{t.vpn.description}</p>}
        />
        <FAQ t={t.faq} />
        <div data-placement="sticky" className="contents">
          <DemandSticky locale={locale} href={siteConfig.console.compute} />
        </div>
        <div data-placement="cta" className="contents">
          <CTA
            title={t.cta.title}
            buttons={[
              {
                text: t.cta.start,
                href: siteConfig.console.compute,
                variant: "glow",
              },
              {
                text: t.cta.docs,
                href: siteConfig.links.docs,
                variant: "outline",
              },
              {
                text: t.cta.earn,
                href: siteConfig.console.hostCalculator,
                variant: "outline",
              },
            ]}
          />
        </div>
      </main>
    </NetworkSnapshotProvider>
  );
}
