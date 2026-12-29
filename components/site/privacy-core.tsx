import { Boxes, CalendarX2, EyeOff, Lock, MessageSquareDashed, Network } from "lucide-react";

const points = [
  { Icon: EyeOff, title: "Your prompt isn’t passed on", text: "An open model on the Octa network answers it, not an outside AI company." },
  { Icon: Lock, title: "Encrypted on the way", text: "Requests reach Octa over HTTPS." },
  { Icon: Network, title: "No single data centre", text: "The work is spread across independent machines on the network." },
  { Icon: MessageSquareDashed, title: "Temporary chats", text: "Switch a chat to Temporary in AI Studio for one-off questions." },
  { Icon: CalendarX2, title: "Deleted after 7 idle days", text: "Studio data is temporary. Chats without activity for 7 days are deleted." },
  { Icon: Boxes, title: "Open-weight models", text: "You pick a named open model, and the Octa network answers." },
];

export function PrivacyCore() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <div className="flex flex-col gap-5">
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Privacy at its core</h2>
        <p className="text-muted-foreground max-w-md text-lg">
          Your chats. Your eyes only. Open models run on the Octa network, so your prompts aren’t handed to outside AI companies.
        </p>
      </div>
      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {points.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <Icon aria-hidden className="text-brand mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
            <div className="flex flex-col gap-1.5">
              <h3 className="font-semibold tracking-tight">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
