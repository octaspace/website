import { marketplaceMetadata } from "@/components/site/marketplace-copy";
import MarketplacePage from "@/components/site/marketplace-page";

export const metadata = marketplaceMetadata("en");

export default function Page() {
  return <MarketplacePage locale="en" />;
}
