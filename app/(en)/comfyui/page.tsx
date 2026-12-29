import { comfyMetadata } from "@/components/site/comfy-copy";
import ComfyPage from "@/components/site/comfy-page";

export const metadata = comfyMetadata("en");

export default function Page() {
  return <ComfyPage locale="en" />;
}
