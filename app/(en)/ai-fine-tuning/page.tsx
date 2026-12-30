import FineTunePage from "@/components/site/finetune-page";
import { finetuneMetadata } from "@/components/site/finetune-metadata";

export const metadata = finetuneMetadata("en");

export default function Page() {
  return <FineTunePage locale="en" />;
}
