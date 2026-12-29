import type { Metadata } from "next";

import InferencePage from "@/components/site/inference-page";
import { inferenceMetadata } from "@/components/site/octaai-meta";

export const metadata: Metadata = inferenceMetadata("en");

export default function Page() {
  return <InferencePage />;
}
