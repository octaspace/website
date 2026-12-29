import HostPage from "@/components/site/host-page";
import { hostMetadata } from "@/components/site/host-copy";

export const metadata = hostMetadata("en");

export default function Page() {
  return <HostPage locale="en" />;
}
