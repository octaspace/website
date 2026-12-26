import { notFound } from "next/navigation";

import RootShell from "@/components/site/root-shell";
import { isLocale, localizedLocales } from "@/lib/i18n";

// /de, /it, /uk, /ru, /zh: built once each, nothing else under this path.
export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export default async function LocalizedLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <RootShell locale={locale}>{children}</RootShell>;
}
