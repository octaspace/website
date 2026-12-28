import MiningPage from "@/components/site/mining-page";
import { miningMetadata } from "@/components/site/mining-copy";

export const metadata = miningMetadata("en");

export default function Page() {
  return <MiningPage locale="en" />;
}
