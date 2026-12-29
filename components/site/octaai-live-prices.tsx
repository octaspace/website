"use client";

import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react";

import { OctaGenesis } from "@/components/site/octaai-genesis";
import { tr } from "@/components/site/octaai-i18n";
import { ModelTable } from "@/components/site/octaai-models";
import { cheapest, inGroup, listed, NETWORK_URL, type Model } from "@/components/site/octaai-prices";

type Group = { id: string; title: string; tasks: string[] };
const Catalog = createContext<Model[]>([]);

/* Starts with the prices written in at build time, then keeps them current in the browser. */
export function LiveCatalog({ initial, children }: { initial: Model[]; children: ReactNode }) {
  const [catalog, setCatalog] = useState(initial);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(NETWORK_URL, { cache: "no-store" });
        if (!res.ok) return;
        const next: Model[] = ((await res.json()).ai?.catalog ?? []).filter(listed);
        if (next.length) setCatalog(next);
      } catch {
        // Keep the last prices we had.
      }
    };
    load();
    const timer = setInterval(load, 5 * 60_000);
    return () => clearInterval(timer);
  }, []);

  return <Catalog.Provider value={catalog}>{children}</Catalog.Provider>;
}

export function FromPrice({ tasks, locale }: { tasks: string[]; locale: string }) {
  return cheapest(inGroup(useContext(Catalog), tasks), (s) => tr(locale, s));
}

export function LiveHero({ groups, locale, ...props }: Omit<ComponentProps<typeof OctaGenesis>, "prices"> & { groups: Group[]; locale: string }) {
  const catalog = useContext(Catalog);
  const prices = Object.fromEntries(groups.map((g) => [g.id, cheapest(inGroup(catalog, g.tasks), (s) => tr(locale, s))]));
  return <OctaGenesis {...props} prices={prices} />;
}

export function LiveModelTable({ groups }: { groups: Group[] }) {
  const catalog = useContext(Catalog);
  return <ModelTable groups={groups.map((g) => ({ title: g.title, models: inGroup(catalog, g.tasks) }))} />;
}
