import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { comfyMetadata } from "@/components/site/comfy-copy";
import ComfyPage from "@/components/site/comfy-page";
import { isLocale, localizedLocales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? comfyMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <ComfyPage locale={locale} />;
}
