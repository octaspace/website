import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { storageMetadata } from "@/components/site/storage-copy";
import StoragePage from "@/components/site/storage-page";
import { isLocale, localizedLocales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? storageMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <StoragePage locale={locale} />;
}
