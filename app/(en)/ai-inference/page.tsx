import type { Metadata } from "next";

import InferencePage from "@/components/site/inference-page";
import { siteConfig } from "@/config/site";

const title = "AI Inference API: LLM, Video, Music and Speech | OctaSpace";
const description =
  "Run open models on the Octa network for chat, images, video, music and speech to text. Pay for what you use, with prices listed per model.";
const url = "https://octa.space/ai-inference";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images: [siteConfig.ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
};

export default function Page() {
  return <InferencePage />;
}
