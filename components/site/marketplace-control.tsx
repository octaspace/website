import { Boxes, Container, HardDrive, KeyRound, MessageSquare, Network, ScrollText, SlidersHorizontal, Sparkles, SquareTerminal, Timer, FolderOpen } from "lucide-react";

import { marketT } from "@/components/site/marketplace-copy";
import Shot from "@/components/site/marketplace-shot";
import Tabs from "@/components/site/marketplace-tabs";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

const h2 = "text-3xl font-semibold tracking-tight text-balance sm:text-5xl";
const lead = "text-muted-foreground max-w-2xl text-lg text-pretty";

function Panel({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 sm:gap-6 max-sm:flex-col-reverse">
      <p className={`${lead} text-center`}>{text}</p>
      {children}
    </div>
  );
}

const features = [
  [SlidersHorizontal, "Deep filters", "GPU, VRAM, CPU, RAM, disk, network, price and more."],
  [Boxes, "Application catalogue", "Ready-made environments that arrive configured."],
  [Container, "Any Docker image", "Public or private, with your own entrypoint and arguments."],
  [SquareTerminal, "SSH and web terminal", "Get a shell on your container from your machine or the browser."],
  [FolderOpen, "File manager", "Browse the container’s files in your browser."],
  [Network, "Your ports", "Expose HTTP, TCP and UDP where the machine supports it."],
  [KeyRound, "Environment variables", "Pass settings and tokens in when you deploy."],
  [HardDrive, "Persistent volumes", "Keep models and datasets between rentals."],
  [ScrollText, "System and container logs", "See the image pull, the start and what your app printed."],
  [Sparkles, "AI Assistant (beta)", "Ask why a session failed, how to deposit or how to run something."],
  [MessageSquare, "Chat with the host", "Message the person running the machine."],
  [Timer, "Billing by the minute", "Stop when you’re done. Some machines set a minimum."],
] as const;

export default function MarketControl({ locale }: { locale: Locale }) {
  const t = marketT(locale);
  return (
    <>
      <Section className="relative overflow-hidden">
        <div className="max-w-container mx-auto flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t("After you hit deploy")}</p>
            <h2 className={h2}>{t("A failed session shouldn’t cost you the afternoon.")}</h2>
            <p className={lead}>{t("Most marketplaces are easy to love until something breaks. Here you can read what happened, ask about it and reach the host.")}</p>
          </div>
          <div className="w-full">
            <Tabs
              names={["Ask the AI Assistant", "Read the full logs", "Message the host"].map((n) => t(n))}
              panels={[
                <Panel key="ai" text={t("Ask “What happened to this session?” The assistant reads the session and its logs, shows what the platform recorded and suggests a next step. It can make mistakes, so check important details.")}>
                  <div className="w-full max-w-md"><Shot file="assistant.webp" alt={t("AI Assistant explaining why a compute session stopped")} title={t("A real answer to a failed session")} text={t("It named the error in the container logs and what to check next.")} /></div>
                </Panel>,
                <Panel key="logs" text={t("System logs sit next to container logs, so you can tell a platform problem from an error in your own app.")}>
                  <Shot file="logs.webp" alt={t("Session logs with system and container output side by side")} title={t("Both sides of the story")} />
                </Panel>,
                <Panel key="chat" text={t("Every session in your history has a chat button. Ask the host about their machine, or report a problem from the same row.")}>
                  <Shot file="sessions.webp" alt={t("Session history with logs, host chat, report and Ask Assistant actions")} title={t("Your sessions, with help one click away")} />
                </Panel>,
              ]}
            />
          </div>
        </div>
      </Section>

      <Section className="py-4 md:py-8">
        <div className="max-w-container mx-auto flex flex-col items-center gap-6">
          <h3 className="text-2xl font-semibold">{t("What to expect when something goes wrong")}</h3>
          <ul className="grid w-full max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["A machine goes offline", "It can happen: operators are independent. There is no automatic failover, so you pick another machine."],
              ["Your files", "The container disk goes with the session. A persistent volume stays and can be attached again."],
              ["Billing", "Image downloads and session setup are free. Charges begin when the session is ready to use. Disk and network traffic are charged separately."],
              ["Finding the cause", "Read system and container logs, message the host, report the session or ask the Assistant (beta)."],
            ].map(([title, text]) => (
              <li key={title} className="glass-1 border-border/10 rounded-2xl border p-5">
                <b className="block pb-1">{t(title)}</b>
                <span className="text-muted-foreground text-sm">{t(text)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="max-w-container mx-auto flex flex-col items-center gap-10">
          <h2 className={`${h2} text-center`}>{t("Everything you get with the GPU.")}</h2>
          <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([Icon, title, text]) => (
              <li key={title} className="glass-1 border-border/10 hover:border-brand/50 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 motion-reduce:transform-none">
                <span className="bg-brand/15 mb-4 flex size-11 items-center justify-center rounded-xl"><Icon aria-hidden className="text-brand size-5" /></span>
                <h3 className="pb-1 font-semibold">{t(title)}</h3>
                <p className="text-muted-foreground text-sm">{t(text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
