import type { Metadata } from "next";
import { notFound } from "next/navigation";

import HomePage from "@/components/site/home-page";
import { isLocale, localizedLocales } from "@/lib/i18n";
import { homeMetadata } from "@/lib/i18n/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? homeMetadata(locale) : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <HomePage locale={locale} />;
}
