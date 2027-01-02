import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { marketplaceMetadata } from "@/components/site/marketplace-copy";
import MarketplacePage from "@/components/site/marketplace-page";
import { isLocale, localizedLocales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? marketplaceMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <MarketplacePage locale={locale} />;
}
