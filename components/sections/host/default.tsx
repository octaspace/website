import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";
import { linkTarget } from "@/lib/utils";

import { Button } from "../../ui/button";
import { Section } from "../../ui/section";
import { HostEarnings } from "../network-snapshot";

// For GPU owners: how hosting works in three steps, what a rented GPU earns
// (live, HostEarnings) and the way to the calculator and the install guide.
export default function HostSection({ t }: { t: Dictionary["host"] }) {
  return (
    <Section id="earn">
      <div className="max-w-container mx-auto grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
              {t.title}
            </h2>
            <p className="text-md text-muted-foreground max-w-[620px] font-medium text-pretty sm:text-xl">
              {t.description}
            </p>
          </div>
          <ol className="grid gap-6 sm:grid-cols-3">
            {t.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-2">
                <span className="text-brand text-sm font-semibold">
                  {index + 1}
                </span>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-4">
            <Button variant="glow" size="lg" asChild>
              <a
                href={siteConfig.console.hostCalculator}
                {...linkTarget(siteConfig.console.hostCalculator)}
              >
                {t.calculator}
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href={siteConfig.links.nodeInstall}
                {...linkTarget(siteConfig.links.nodeInstall)}
              >
                {t.guide}
              </a>
            </Button>
          </div>
        </div>
        <div className="self-center">
          <HostEarnings t={t} />
        </div>
      </div>
    </Section>
  );
}
