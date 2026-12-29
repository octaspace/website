import type { Metadata } from "next";

import InferencePage from "@/components/site/inference-page";
import { inferenceMetadata } from "@/components/site/octaai-meta";
import { notFound } from "next/navigation";
import { isLocale, localizedLocales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return inferenceMetadata(locale);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <InferencePage locale={locale} />;
}
