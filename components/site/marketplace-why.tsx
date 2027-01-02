import { Bell, Boxes, HardDrive, LifeBuoy, Timer } from "lucide-react";

import { marketT } from "@/components/site/marketplace-copy";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

const reasons = [
  { icon: HardDrive, title: "Your work moves with you", text: "Attach a persistent volume to another machine, even in another country. Your models and datasets come along." },
  { icon: Timer, title: "Setup isn’t billed", text: "Image downloads and session setup are free. Charges begin when the session is ready to use." },
  { icon: LifeBuoy, title: "Stuck? Find out why", text: "Read system and container logs, message the host or ask the AI Assistant (beta)." },
  { icon: Boxes, title: "One account, more than GPUs", text: "Rent compute, call the inference API, render and use the VPN." },
];

// Event names as they appear in the console's notification settings.
const alerts = [
  ["Session startup failed or was interrupted", "Telegram"],
  ["Low balance", "Choose your channel"],
  ["Balance funded", "Choose your channel"],
];

const card = "glass-1 border-border/10 hover:border-brand/50 rounded-2xl border p-6 transition duration-300 motion-safe:hover:-translate-y-1";

export default function WhyOcta({ locale }: { locale: Locale }) {
  const t = marketT(locale);
  return (
    <Section id="why">
      <div className="max-w-container mx-auto flex flex-col gap-8">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{t("Why rent on OctaSpace?")}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className={card}>
              <span className="bg-brand/15 text-brand mb-4 flex size-12 items-center justify-center rounded-xl">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="pb-2 text-lg font-semibold">{t(title)}</h3>
              <p className="text-muted-foreground">{t(text)}</p>
            </li>
          ))}
        </ul>

        <div className="border-brand/40 bg-brand/5 grid items-center gap-8 rounded-3xl border p-6 sm:p-10 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-4xl">{t("Walk away. We’ll ping you.")}</h3>
            <p className="text-muted-foreground text-lg">{t("Connect the Telegram bot, or turn on browser push and in-app alerts. Hosts also get alerts when a node is rented, released or goes down.")}</p>
          </div>
          <ol className="flex flex-col gap-3">
            {alerts.map(([title, channel], i) => (
              <li key={title} className="bg-background border-border/15 motion-safe:animate-appear flex items-center gap-4 rounded-2xl border p-4 shadow-xl motion-safe:opacity-0" style={{ animationDelay: `${i * 500}ms` }}>
                <Bell aria-hidden className="text-brand size-5 shrink-0" />
                <span>
                  <b className="block">{t(title)}</b>
                  <span className="text-muted-foreground text-sm">{t(channel)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
