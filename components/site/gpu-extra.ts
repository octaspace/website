import type { Locale } from "@/lib/i18n";

// Words either side of the model name in the H1, then the FAQ for the translated pages. {name} is the GPU.
export const heading: Record<Locale, [string, string]> = {
  en: ["Rent NVIDIA", "GPUs"], de: ["NVIDIA", "GPUs mieten"], it: ["Noleggia GPU NVIDIA", ""],
  uk: ["Оренда GPU NVIDIA", ""], ru: ["Аренда GPU NVIDIA", ""], zh: ["租用 NVIDIA", "GPU"],
};

type Faq = { title: string; items: { question: string; answer: string }[] };
const faq = (title: string, rows: [string, string][]): Faq => ({ title, items: rows.map(([question, answer]) => ({ question, answer })) });

export const localFaq: Partial<Record<Locale, (name: string) => Faq>> = {
  de: (name) => faq(`Fragen zur ${name}`, [
    [`Was kostet es, eine ${name} zu mieten?`, "Jeder Anbieter legt seinen Preis selbst fest. Die aktuellen Angebote pro GPU-Stunde stehen auf dieser Seite. Speicherplatz und Datenverkehr werden separat berechnet."],
    [`Wie wird die Miete einer ${name} abgerechnet?`, "Minutengenau, zum Preis des gewählten Nodes."],
    ["Kann ich die Miete jederzeit beenden?", "Du kannst eine Sitzung in der Konsole beenden. Manche Nodes haben eine Mindestmietdauer, prüfe sie vor dem Start."],
  ]),
  it: (name) => faq(`Domande sulla ${name}`, [
    [`Quanto costa noleggiare una ${name}?`, "Ogni fornitore stabilisce il proprio prezzo. In questa pagina trovi le offerte attuali per ora di GPU. Disco e traffico si pagano a parte."],
    [`Come viene fatturato il noleggio di una ${name}?`, "Al minuto, alla tariffa del nodo scelto."],
    ["Posso interrompere il noleggio quando voglio?", "Puoi fermare una sessione dalla console. Alcuni nodi hanno una durata minima: controllala prima di avviare."],
  ]),
  uk: (name) => faq(`Запитання про ${name}`, [
    [`Скільки коштує оренда ${name}?`, "Кожен провайдер встановлює власну ціну. На цій сторінці показано актуальні пропозиції за годину роботи GPU. Диск і трафік оплачуються окремо."],
    [`Як тарифікується оренда ${name}?`, "Похвилинно, за тарифом обраного вузла."],
    ["Чи можна припинити оренду будь-коли?", "Сесію можна зупинити в консолі. Деякі вузли мають мінімальний термін оренди, тож перевірте його перед запуском."],
  ]),
  ru: (name) => faq(`Вопросы о ${name}`, [
    [`Сколько стоит аренда ${name}?`, "Каждый провайдер устанавливает свою цену. На этой странице показаны актуальные предложения за час работы GPU. Диск и трафик оплачиваются отдельно."],
    [`Как тарифицируется аренда ${name}?`, "Поминутно, по тарифу выбранного узла."],
    ["Можно ли остановить аренду в любой момент?", "Сессию можно остановить в консоли. У некоторых узлов есть минимальный срок аренды, проверьте его перед запуском."],
  ]),
  zh: (name) => faq(`${name} 常见问题`, [
    [`租用 ${name} 多少钱？`, "价格由各提供方自行设定。本页显示当前每 GPU 小时的报价，磁盘和流量另行计费。"],
    [`${name} 如何计费？`, "按分钟计费，价格以所选节点为准。"],
    ["可以随时停止租用吗？", "可以在控制台停止会话。部分节点有最短租期，部署前请先确认。"],
  ]),
};
