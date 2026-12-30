import AiAgentsPage from "@/components/site/ai-agents-page";
import { aiAgentsMetadata } from "@/components/site/ai-agents-copy";

export const metadata = aiAgentsMetadata("en");

export default function Page() {
  return <AiAgentsPage locale="en" />;
}
