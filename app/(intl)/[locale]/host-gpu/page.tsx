import type { Metadata } from "next";

import HostPage from "@/components/site/host-page";
import { hostMetadata } from "@/components/site/host-copy";
import { notFound } from "next/navigation";
import { isLocale, localizedLocales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return hostMetadata(locale);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <HostPage locale={locale} />;
}
