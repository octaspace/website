"use client";

import { Check, Minus } from "lucide-react";
import { useState } from "react";

import type { Locale } from "@/lib/i18n";

// Official logo files go in /public/logos/; until then the name shows as text.
const vendors = [
  { name: "NVIDIA", file: "nvidia", cards: "GeForce RTX · RTX PRO · H100", yes: [true, true, true, true, true] },
  { name: "AMD", file: "amd", cards: "Radeon · ROCm", yes: [true, false, true, false, true] },
  { name: "Intel", file: "intel", cards: "Intel Arc", yes: [true, false, true, false, true] },
  { name: "CPU", file: "cpu", cards: "No GPU required", yes: [true, false, true, false, true] },
];

// title | intro | five services | open | not yet | rendering note | footnote
const copy: Record<Locale, string> = {
  en: "NVIDIA, AMD, Intel or CPU. Put your hardware to work.|No GPU? No problem. A CPU-only machine can host too.|Compute rentals|Rendering|VPN|AI inference|Mining|Available|Not listed yet|Linux hosting supports NVIDIA, AMD and Intel GPUs as well as CPU-only machines. Available services and workloads depend on GPU model, drivers and software compatibility. VPN doesn’t use the GPU, and a CPU-only node can still offer compute, VPN and idle jobs.",
  de: "NVIDIA, AMD, Intel oder CPU. Lass deine Hardware arbeiten.|Keine GPU? Kein Problem. Auch reine CPU-Maschinen können hosten.|Compute-Vermietung|Rendering|VPN|KI-Inferenz|Mining|Verfügbar|Noch nicht aufgeführt|Linux-Hosting unterstützt NVIDIA-, AMD- und Intel-GPUs sowie reine CPU-Maschinen. Verfügbare Dienste und Workloads hängen vom GPU-Modell, den Treibern und der Softwarekompatibilität ab. VPN nutzt die GPU nicht, und ein reiner CPU-Node kann trotzdem Compute, VPN und Mining anbieten.",
  it: "NVIDIA, AMD, Intel o CPU. Metti al lavoro il tuo hardware.|Nessuna GPU? Nessun problema. Anche una macchina solo CPU può ospitare.|Noleggio compute|Rendering|VPN|Inferenza IA|Mining|Disponibile|Non ancora indicato|L'hosting Linux supporta GPU NVIDIA, AMD e Intel, oltre a macchine solo CPU. Servizi e carichi di lavoro disponibili dipendono dal modello della GPU, dai driver e dalla compatibilità del software. La VPN non usa la GPU e un nodo solo CPU può comunque offrire calcolo, VPN e mining.",
  uk: "NVIDIA, AMD, Intel або CPU. Нехай ваше обладнання працює.|Без GPU? Не проблема. Машина лише з CPU теж може бути хостом.|Оренда обчислень|Рендеринг|VPN|ШІ-інференс|Майнінг|Доступно|Ще не заявлено|Хостинг на Linux підтримує GPU NVIDIA, AMD та Intel, а також машини лише з CPU. Доступні послуги та навантаження залежать від моделі GPU, драйверів і сумісності ПЗ. VPN не використовує GPU, а вузол лише з CPU все одно може надавати обчислення, VPN і майнінг.",
  ru: "NVIDIA, AMD, Intel или CPU. Пусть ваше оборудование работает.|Нет GPU? Не проблема. Машина только с CPU тоже может быть хостом.|Аренда вычислений|Рендеринг|VPN|ИИ-инференс|Майнинг|Доступно|Пока не заявлено|Хостинг на Linux поддерживает GPU NVIDIA, AMD и Intel, а также машины только с CPU. Доступные услуги и нагрузки зависят от модели GPU, драйверов и совместимости ПО. VPN не использует GPU, а узел только с CPU всё равно может предлагать вычисления, VPN и майнинг.",
  zh: "NVIDIA、AMD、Intel 或 CPU，让您的硬件投入工作。|没有 GPU？没问题。纯 CPU 机器同样可以托管。|算力租赁|渲染|VPN|AI 推理|挖矿|可用|暂未列出|Linux 托管支持 NVIDIA、AMD、Intel GPU 以及纯 CPU 机器。可用服务和任务取决于 GPU 型号、驱动和软件兼容性。VPN 不使用 GPU，纯 CPU 节点仍可提供算力、VPN 和挖矿。",
};

// Styled like the revenue stream cards, so the two sections read as one page.
export function HostVendors({ locale }: { locale: Locale }) {
  const [missing, setMissing] = useState<string[]>([]);
  const t = copy[locale].split("|");

  return (
    <div className="max-w-container mx-auto flex flex-col items-center gap-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{t[0]}</h2>
        <p className="text-muted-foreground max-w-2xl text-lg text-balance">{t[1]}</p>
      </div>
      <ul className="grid w-full max-w-5xl gap-4 md:grid-cols-2 xl:grid-cols-4">
        {vendors.map((v) => (
          <li key={v.name} className="group border-foreground/10 glass-1 hover:border-brand/60 flex flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 motion-reduce:transform-none">
            <div className="relative flex h-40 flex-col items-center justify-center gap-3">
              <div aria-hidden className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
              <h3 className="relative">
                {missing.includes(v.file) ? (
                  <span className="text-4xl font-semibold tracking-tight">{v.name}</span>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={`/logos/${v.file}.svg`} alt={v.name} ref={(el) => { if (el?.complete && !el.naturalWidth && !missing.includes(v.file)) setMissing((m) => [...m, v.file]); }}
                    onError={() => setMissing((m) => [...m, v.file])} className="h-16 w-44 object-contain" />
                )}
              </h3>
              <p className="text-muted-foreground relative text-sm">{v.cards}</p>
            </div>
            <ul className="flex flex-col px-5 pb-2 text-sm">
              {t.slice(2, 7).map((service, i) => (
                <li key={service} className={`border-foreground/10 flex items-center gap-3 border-t py-3 ${v.yes[i] ? "" : "text-muted-foreground"}`}>
                  {v.yes[i] ? <Check aria-hidden className="text-brand size-4 shrink-0" /> : <Minus aria-hidden className="size-4 shrink-0 opacity-50" />}
                  <span>{service}</span>
                  <span className={v.yes[i] ? "sr-only" : "ml-auto text-xs"}>{t[v.yes[i] ? 7 : 8]}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground max-w-3xl text-center text-sm">{t[9]}</p>
    </div>
  );
}
