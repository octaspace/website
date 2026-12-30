"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import css from "@/components/site/ai-agents.module.css";
import type { Locale } from "@/lib/i18n";
import { getOctaNetworkSnapshot, type GpuStat } from "@/lib/octa-network";

// title, lead, hours, price, result, note, steps title, 4 steps, button, bar
const copy: Record<Locale, string[]> = {
  en: ["What could your idle GPU earn?", "Pick your card and how many hours a day it sits unused.", "Idle hours per day", "Your price per hour, $", "a month if every one of those hours were rented", "Arithmetic before fees and electricity, not a forecast. Demand varies and some hours will stay unrented.", "Four moves to your first listing", "Create an enrollment key", "Run one command on your machine", "Set your own price", "Choose which services to offer", "Start hosting", "Your GPU could be listed for renters", "Your GPU", "Starts at a low current marketplace price for this card. Change it to what you’d charge."],
  de: ["Was könnte deine ungenutzte GPU einbringen?", "Wähle deine Karte und wie viele Stunden am Tag sie ungenutzt ist.", "Leerlaufstunden pro Tag", "Dein Preis pro Stunde, $", "pro Monat, wenn jede dieser Stunden vermietet wäre", "Reine Rechnung vor Gebühren und Strom, keine Prognose. Die Nachfrage schwankt, manche Stunden bleiben frei.", "Vier Schritte bis zum ersten Angebot", "Enrollment-Key erstellen", "Einen Befehl auf deinem Rechner ausführen", "Eigenen Preis festlegen", "Angebotene Dienste wählen", "Hosting starten", "Deine GPU könnte Mietern angeboten werden", "Deine GPU", "Vorausgefüllt mit einem niedrigen aktuellen Marktpreis für diese Karte. Trag deinen Preis ein."],
  it: ["Quanto potrebbe rendere la tua GPU inattiva?", "Scegli la scheda e le ore al giorno in cui resta inutilizzata.", "Ore inattive al giorno", "Il tuo prezzo all’ora, $", "al mese se tutte quelle ore fossero noleggiate", "Calcolo al lordo di commissioni ed elettricità, non una previsione. La domanda varia e alcune ore resteranno libere.", "Quattro mosse per la prima offerta", "Crea una chiave di registrazione", "Esegui un comando sulla macchina", "Imposta il tuo prezzo", "Scegli i servizi da offrire", "Inizia a ospitare", "La tua GPU potrebbe essere offerta ai clienti", "La tua GPU", "Parte da un prezzo basso attuale del marketplace per questa scheda. Cambialo con il tuo."],
  uk: ["Скільки міг би заробляти ваш GPU без діла?", "Оберіть карту та кількість годин простою на добу.", "Годин простою на добу", "Ваша ціна за годину, $", "на місяць, якби всі ці години орендували", "Арифметика без комісій та електрики, не прогноз. Попит змінюється, частина годин лишиться вільною.", "Чотири кроки до першої пропозиції", "Створіть ключ реєстрації", "Запустіть одну команду на машині", "Встановіть свою ціну", "Оберіть послуги", "Почати хостинг", "Ваш GPU можна запропонувати орендарям", "Ваш GPU", "Підставлено низьку поточну ціну з маркетплейсу для цієї карти. Змініть на свою."],
  ru: ["Сколько мог бы зарабатывать ваш простаивающий GPU?", "Выберите карту и число часов простоя в сутки.", "Часов простоя в сутки", "Ваша цена за час, $", "в месяц, если бы все эти часы арендовали", "Арифметика без комиссий и электричества, не прогноз. Спрос меняется, часть часов останется свободной.", "Четыре шага до первого предложения", "Создайте ключ регистрации", "Запустите одну команду на машине", "Назначьте свою цену", "Выберите услуги", "Начать хостинг", "Ваш GPU можно предложить арендаторам", "Ваш GPU", "Подставлена низкая текущая цена с маркетплейса для этой карты. Измените на свою."],
  zh: ["您的闲置 GPU 能赚多少？", "选择显卡和每天的闲置小时数。", "每天闲置小时数", "您的每小时价格（美元）", "每月（假设这些小时全部租出）", "仅为未扣费用和电费的算术结果，并非预测。需求会波动，部分时间可能无人租用。", "四步即可上架", "创建注册密钥", "在机器上运行一条命令", "设定价格", "选择要提供的服务", "开始托管", "您的 GPU 可以提供给租户", "您的 GPU", "默认填入该显卡当前市场上的较低价格，可改为您的定价。"],
};

export default function HostBoost({ locale, href }: { locale: Locale; href: string }) {
  const t = copy[locale];
  const [hours, setHours] = useState(16);
  const [price, setPrice] = useState(0.3);
  const [past, setPast] = useState(false);
  const [gpus, setGpus] = useState<GpuStat[]>([]);
  const [model, setModel] = useState("");

  const choose = (name: string, list: GpuStat[] = gpus) => {
    setModel(name);
    const found = list.find((g) => g.model === name);
    if (found?.price) setPrice(Math.round(found.price * 100) / 100);
  };

  // Cards currently on the marketplace, with their live prices.
  useEffect(() => {
    getOctaNetworkSnapshot().then((snapshot) => {
      const list = snapshot.gpus.filter((g) => g.price);
      if (!list.length) return;
      setGpus(list);
      const first = list.find((g) => /4090/.test(g.model)) ?? list[0];
      choose(first.model, list);
    });
  }, []);

  const month = Math.round(hours * price * 30);

  // The bar appears once the first screen, and its buttons, are gone.
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const button = "bg-foreground text-background hover:bg-foreground/90 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 font-semibold";
  const card = "border-foreground/10 bg-foreground/[0.02] rounded-2xl border p-6 sm:p-8";

  return (
    <section className="px-4 py-12 sm:py-20">
      <div className="max-w-container mx-auto grid gap-6 lg:grid-cols-2">
        <div className={`${card} flex flex-col gap-5`}>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t[0]}</h2>
          <p className="text-muted-foreground">{t[1]}</p>
          {gpus.length > 0 && (
            <label className="flex items-center justify-between gap-4 text-sm">
              {t[13]}
              <select value={model} onChange={(e) => choose(e.target.value)} className="border-foreground/20 bg-background min-w-0 rounded-lg border px-3 py-2">
                {gpus.map((g) => <option key={g.model} value={g.model}>{g.label}</option>)}
              </select>
            </label>
          )}
          <label className="flex flex-col gap-2 text-sm">
            <span className="flex justify-between">{t[2]}<strong>{hours}</strong></span>
            <input type="range" min={1} max={24} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="accent-brand w-full" />
          </label>
          <label className="flex items-center justify-between gap-4 text-sm">
            {t[3]}
            <input type="number" min={0} step={0.05} value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))} className="border-foreground/20 w-28 rounded-lg border bg-transparent px-3 py-2 text-right" />
          </label>
          {gpus.length > 0 && <p className="text-muted-foreground -mt-2 text-xs">{t[14]}</p>}
          <p aria-live="polite" className="border-foreground/10 border-t pt-4">
            <strong className="text-brand block text-5xl font-semibold tabular-nums sm:text-6xl">${month.toLocaleString(locale)}</strong>
            <span className="text-sm">{t[4]}</span>
          </p>
          <p className="text-muted-foreground text-xs">{t[5]}</p>
        </div>
        <div className={`${css.console} ${card} flex flex-col gap-6 overflow-hidden`}>
          <h2 className="text-2xl font-semibold tracking-tight">{t[6]}</h2>
          <ol className="flex flex-col">
            {t.slice(7, 11).map((step, i) => (
              <li key={step} className="border-foreground/10 flex items-center gap-4 border-b py-4 last:border-b-0">
                <span className="border-brand text-brand flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-sm">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <a href={href} target="_blank" rel="noopener" className={`${button} mt-auto`}>{t[11]}<ArrowRight aria-hidden className="size-4" /></a>
        </div>
      </div>
      {past && (
        <div className="border-foreground/10 bg-background/90 fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur">
          <div className="max-w-container mx-auto flex items-center justify-center gap-6 sm:justify-between">
            <p className="font-medium max-sm:hidden">{t[12]}</p>
            <a href={href} target="_blank" rel="noopener" className={button}>{t[11]}</a>
          </div>
        </div>
      )}
    </section>
  );
}
