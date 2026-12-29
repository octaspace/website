import T from "@/components/site/ai-t";
import { CalendarX2, EyeOff, LockOpen, MessageSquareDashed, Network, ServerOff } from "lucide-react";

const points = [
  { Icon: EyeOff, title: "Your prompt isn’t passed on", text: "An open model on the Octa network answers it, not an outside AI company." },
  { Icon: LockOpen, title: "Censorship resistant", text: "Open models on independent machines, not one company’s closed AI service." },
  { Icon: Network, title: "No single data centre", text: "The work is spread across independent machines on the network." },
  { Icon: MessageSquareDashed, title: "Temporary chats", text: "For one-off questions in AI Studio. Deleted 24 hours after the last activity." },
  { Icon: CalendarX2, title: "Deleted after 7 idle days", text: "Studio data is temporary. Chats without activity for 7 days are deleted." },
  { Icon: ServerOff, title: "Nothing kept on the node", text: "The node returns the answer and keeps nothing. Providers agree not to view or log jobs." },
];

export function PrivacyCore() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <div className="flex flex-col gap-5">
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"><T>Privacy at its core</T></h2>
        <p className="text-muted-foreground max-w-md text-lg">
          <T>Your chats. Your eyes only. Open models run on the Octa network, so your prompts aren’t handed to outside AI companies.</T>
        </p>
      </div>
      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {points.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <Icon aria-hidden className="text-brand mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
            <div className="flex flex-col gap-1.5">
              <h3 className="font-semibold tracking-tight"><T>{title}</T></h3>
              <p className="text-muted-foreground text-sm leading-relaxed"><T>{text}</T></p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
