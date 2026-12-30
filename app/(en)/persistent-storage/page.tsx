import { storageMetadata } from "@/components/site/storage-copy";
import StoragePage from "@/components/site/storage-page";

export const metadata = storageMetadata("en");

export default function Page() {
  return <StoragePage locale="en" />;
}
