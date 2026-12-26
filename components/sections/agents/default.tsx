import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";
import { linkTarget } from "@/lib/utils";

import { Button } from "../../ui/button";
import { Section } from "../../ui/section";

const agents = ["Claude Code", "Codex", "opencode", "Cursor"];

// For people who work with an AI agent: what it can do through the OctaSpace
// MCP server, and an example conversation (docs.octa.space/agents/first-task).
// The names in the terminal are the server's real tools.
export default function AgentsSection({ t }: { t: Dictionary["agents"] }) {
  const { example } = t;

  const tool = (name: string, result: string) => (
    <div>
      <p>
        <span className="text-brand">●</span> octaspace: {name}
      </p>
      <p className="text-muted-foreground pl-4">{result}</p>
    </div>
  );

  return (
    <Section id="agents">
      <div className="max-w-container mx-auto grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
              {t.title}
            </h2>
            <p className="text-md text-muted-foreground max-w-[620px] font-medium text-pretty sm:text-xl">
              {t.description}
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {t.points.map((point) => (
              <li key={point.title} className="flex flex-col gap-1">
                <h3 className="font-semibold">{point.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {point.description}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground text-sm">
            {t.worksWith}{" "}
            <span className="text-foreground">{agents.join(", ")}</span>
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="glow" size="lg" asChild>
              <a
                href={siteConfig.links.agentsConnect}
                {...linkTarget(siteConfig.links.agentsConnect)}
              >
                {t.connect}
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href={siteConfig.links.agentsPrompts}
                {...linkTarget(siteConfig.links.agentsPrompts)}
              >
                {t.prompts}
              </a>
            </Button>
          </div>
        </div>
        <figure className="flex min-w-0 flex-col gap-3 self-center">
          <div className="border-border/15 bg-accent/30 overflow-hidden rounded-xl border">
            <div aria-hidden className="flex gap-2 px-4 py-3">
              <div className="bg-foreground/10 size-3 rounded-full" />
              <div className="bg-foreground/10 size-3 rounded-full" />
              <div className="bg-foreground/10 size-3 rounded-full" />
            </div>
            <div className="flex flex-col gap-4 px-4 pt-2 pb-6 font-mono text-xs leading-relaxed break-words sm:px-6 sm:text-sm">
              <p className="bg-foreground/5 rounded-md px-3 py-2">
                <span className="text-muted-foreground">&gt;</span>{" "}
                {example.prompt}
              </p>
              {tool("search_machines", example.found)}
              {tool("rent_machine", example.rented)}
              <p>
                <span className="text-brand">●</span> {example.work}
              </p>
              {tool("stop_session", example.stopped)}
              <p>{example.done}</p>
            </div>
          </div>
          <figcaption className="text-muted-foreground text-xs">
            {example.note}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
