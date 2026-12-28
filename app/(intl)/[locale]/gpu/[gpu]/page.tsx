import type { Metadata } from "next";
import { notFound } from "next/navigation";

import GpuPage from "@/components/site/gpu-page";
import { gpuMetadata } from "@/components/site/gpu-copy";
import { gpuData } from "@/components/site/gpu-data";
import { isLocale, localizedLocales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocales.flatMap((locale) => Object.keys(gpuData).map((gpu) => ({ locale, gpu })));
}

type Props = { params: Promise<{ locale: string; gpu: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, gpu } = await params;
  const info = gpuData[gpu];
  return isLocale(locale) && info ? gpuMetadata(locale, gpu, info.name, info.memory) : {};
}

export default async function Page({ params }: Props) {
  const { locale, gpu } = await params;
  if (!isLocale(locale) || !gpuData[gpu]) notFound();

  return <GpuPage gpu={gpuData[gpu]} locale={locale} />;
}
