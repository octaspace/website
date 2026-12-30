import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { finetuneLocales } from "@/components/site/finetune-copy";
import { finetuneMetadata } from "@/components/site/finetune-metadata";
import FineTunePage from "@/components/site/finetune-page";
import { isLocale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return finetuneLocales.filter((l) => l !== "en").map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? finetuneMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <FineTunePage locale={locale} />;
}
