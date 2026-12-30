import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { aiAgentsLocales, aiAgentsMetadata } from "@/components/site/ai-agents-copy";
import AiAgentsPage from "@/components/site/ai-agents-page";
import { isLocale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return aiAgentsLocales.filter((l) => l !== "en").map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? aiAgentsMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <AiAgentsPage locale={locale} />;
}
