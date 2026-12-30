"use client";

import T from "@/components/site/host-t";
import { useState } from "react";

import { hostT } from "@/components/site/host-copy";
import type { Locale } from "@/lib/i18n";

// Example values only; the field names follow the console’s “Add idle job” form.
const types = {
  Mining: [["Node", "Your node"], ["Miner and algorithm", "Pick from the catalogue"], ["Pool", "Your mining pool"], ["Payout address", "Your wallet"], ["GPU profile", "Optional power limit and clocks"]],
  Custom: [["Node", "Your node"], ["Container image", "myrepo/worker:1.4"], ["Command", "Empty uses the image’s default"], ["Environment and ports", "NAME=value, host to container"], ["GPU profile", "Optional power limit and clocks"]],
};

const facts = [
  ["Stops for renters", "The job stops when someone rents the node and can run again once it is free."],
  ["Mine or run containers", "One mining job, or up to three custom Docker jobs per node."],
  ["Set your own schedule", "Limit the days and hours a job may run."],
  ["Managed from the console", "No SSH needed. The platform runs the job on your node."],
];

export function HostIdleJobs({ locale }: { locale: Locale }) {
  const t = hostT(locale);
  const [type, setType] = useState<keyof typeof types>("Mining");

  return (
    <div className="max-w-container mx-auto grid items-center gap-12 lg:grid-cols-2 only:lg:grid-cols-1">
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{t("Set up your own idle jobs")}</h2>
        <p className="text-muted-foreground text-lg">{t("Choose what your node does while nobody rents it: mine with your own pool and wallet, run a render client, or run any Docker container.")}</p>
        <ul className="grid gap-6 sm:grid-cols-2">
          {facts.map(([title, text]) => (
            <li key={title} className="border-brand border-l-2 pl-4">
              <h3 className="font-semibold">{t(title)}</h3>
              <p className="text-muted-foreground mt-1 text-sm">{t(text)}</p>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground text-sm">{t("A node with an idle job is only called for AI image, video and music jobs, when demand is high.")}</p>
        <a href="https://docs.octa.space/hosting/idle-jobs" target="_blank" rel="noopener" className="underline underline-offset-4">{t("Read the idle jobs guide")}</a>
      </div>
      <figure className="glass-1 border-foreground/10 rounded-2xl border p-6 sm:p-8">
        <div className="bg-foreground/5 mb-6 grid grid-cols-2 gap-1 rounded-xl p-1">
          {(Object.keys(types) as (keyof typeof types)[]).map((name) => (
            <button key={name} type="button" aria-pressed={name === type} onClick={() => setType(name)}
              className="text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background rounded-lg py-2 text-sm font-semibold">
              <T>{name}</T>
            </button>
          ))}
        </div>
        <dl className="flex flex-col gap-4">
          {types[type].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm font-semibold"><T>{label}</T></dt>
              <dd className="border-foreground/15 text-muted-foreground mt-1.5 rounded-lg border px-3 py-2.5 text-sm"><T>{value}</T></dd>
            </div>
          ))}
        </dl>
        <figcaption className="text-muted-foreground mt-5 text-center text-xs"><T>A simplified view of the console form.</T></figcaption>
      </figure>
    </div>
  );
}
