"use client";

import { tr } from "@/components/site/octaai-i18n";
import { usePathname } from "next/navigation";

const words: Record<string, Record<string, string>> = {
 "de": {
  "New to OctaAI? Start with the docs": "Neu bei OctaAI? Starte mit der Doku",
  "Quick start, API keys, models, pricing and the content policy.": "Schnellstart, API-Schlüssel, Modelle, Preise und Inhaltsrichtlinie.",
  "Read the docs": "Doku lesen",
  "Watch your prompt": "Sieh, wie dein Prompt",
  "take shape": "Gestalt annimmt",
  "Open models for chat, images, video, music, speech and 3D. No subscription, pay for what you use.": "Offene Modelle für Chat, Bilder, Video, Musik, Sprache und 3D. Kein Abo, du zahlst, was du nutzt.",
  "Chat": "Chat",
  "Image": "Bild",
  "Video": "Video",
  "Music": "Musik",
  "Speech": "Sprache",
  "One queue, many machines": "Eine Warteschlange, viele Maschinen",
  "Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.": "Deine Anfrage kommt in die Octa-Warteschlange, ein Node mit dem Modell übernimmt sie, und die Antwort kommt zurück.",
  "Six kinds of generation, one account": "Sechs Arten der Generierung, ein Konto",
  "One API for everything": "Eine API für alles",
  "Text, images, video, music and speech through a single endpoint, with one key.": "Text, Bilder, Video, Musik und Sprache über einen Endpunkt, mit einem Schlüssel.",
  "Models and prices": "Modelle und Preise",
  "Your first answer is one prompt away": "Deine erste Antwort ist nur einen Prompt entfernt",
  "Open AI Studio": "AI Studio öffnen"
 },
 "it": {
  "New to OctaAI? Start with the docs": "Nuovo su OctaAI? Parti dalla documentazione",
  "Quick start, API keys, models, pricing and the content policy.": "Avvio rapido, chiavi API, modelli, prezzi e norme sui contenuti.",
  "Read the docs": "Leggi la documentazione",
  "Watch your prompt": "Guarda il tuo prompt",
  "take shape": "prendere forma",
  "Open models for chat, images, video, music, speech and 3D. No subscription, pay for what you use.": "Modelli aperti per chat, immagini, video, musica, voce e 3D. Nessun abbonamento, paghi ciò che usi.",
  "Chat": "Chat",
  "Image": "Immagine",
  "Video": "Video",
  "Music": "Musica",
  "Speech": "Voce",
  "One queue, many machines": "Una coda, molte macchine",
  "Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.": "La tua richiesta entra nella coda Octa, un nodo con quel modello la prende e la risposta torna a te.",
  "Six kinds of generation, one account": "Sei tipi di generazione, un account",
  "One API for everything": "Un’unica API per tutto",
  "Text, images, video, music and speech through a single endpoint, with one key.": "Testo, immagini, video, musica e voce da un solo endpoint, con una chiave.",
  "Models and prices": "Modelli e prezzi",
  "Your first answer is one prompt away": "La tua prima risposta è a un prompt di distanza",
  "Open AI Studio": "Apri AI Studio"
 },
 "uk": {
  "New to OctaAI? Start with the docs": "Вперше в OctaAI? Почніть із документації",
  "Quick start, API keys, models, pricing and the content policy.": "Швидкий старт, ключі API, моделі, ціни та правила щодо контенту.",
  "Read the docs": "Читати документацію",
  "Watch your prompt": "Дивіться, як ваш запит",
  "take shape": "набуває форми",
  "Open models for chat, images, video, music, speech and 3D. No subscription, pay for what you use.": "Відкриті моделі для чату, зображень, відео, музики, мовлення та 3D. Без підписки, платите за використане.",
  "Chat": "Чат",
  "Image": "Зображення",
  "Video": "Відео",
  "Music": "Музика",
  "Speech": "Мовлення",
  "One queue, many machines": "Одна черга, багато машин",
  "Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.": "Ваш запит стає в чергу Octa, вузол із потрібною моделлю бере його, і відповідь повертається вам.",
  "Six kinds of generation, one account": "Шість видів генерації, один акаунт",
  "One API for everything": "Один API для всього",
  "Text, images, video, music and speech through a single endpoint, with one key.": "Текст, зображення, відео, музика й мовлення через одну точку доступу з одним ключем.",
  "Models and prices": "Моделі та ціни",
  "Your first answer is one prompt away": "До першої відповіді лише один запит",
  "Open AI Studio": "Відкрити AI Studio"
 },
 "ru": {
  "New to OctaAI? Start with the docs": "Впервые в OctaAI? Начните с документации",
  "Quick start, API keys, models, pricing and the content policy.": "Быстрый старт, ключи API, модели, цены и правила контента.",
  "Read the docs": "Читать документацию",
  "Watch your prompt": "Смотрите, как ваш запрос",
  "take shape": "обретает форму",
  "Open models for chat, images, video, music, speech and 3D. No subscription, pay for what you use.": "Открытые модели для чата, изображений, видео, музыки, речи и 3D. Без подписки, платите за использованное.",
  "Chat": "Чат",
  "Image": "Изображение",
  "Video": "Видео",
  "Music": "Музыка",
  "Speech": "Речь",
  "One queue, many machines": "Одна очередь, много машин",
  "Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.": "Ваш запрос встаёт в очередь Octa, узел с нужной моделью берёт его, и ответ возвращается вам.",
  "Six kinds of generation, one account": "Шесть видов генерации, один аккаунт",
  "One API for everything": "Один API для всего",
  "Text, images, video, music and speech through a single endpoint, with one key.": "Текст, изображения, видео, музыка и речь через одну точку доступа с одним ключом.",
  "Models and prices": "Модели и цены",
  "Your first answer is one prompt away": "До первого ответа всего один запрос",
  "Open AI Studio": "Открыть AI Studio"
 },
 "zh": {
  "New to OctaAI? Start with the docs": "第一次使用 OctaAI？从文档开始",
  "Quick start, API keys, models, pricing and the content policy.": "快速上手、API 密钥、模型、价格和内容政策。",
  "Read the docs": "阅读文档",
  "Watch your prompt": "看着你的提示词",
  "take shape": "化为成果",
  "Open models for chat, images, video, music, speech and 3D. No subscription, pay for what you use.": "开放模型支持对话、图像、视频、音乐、语音和 3D。无需订阅，按使用量付费。",
  "Chat": "对话",
  "Image": "图像",
  "Video": "视频",
  "Music": "音乐",
  "Speech": "语音",
  "One queue, many machines": "一个队列，众多机器",
  "Your request joins the Octa queue, a node running that model picks it up, and the answer comes back to you.": "您的请求进入 Octa 队列，运行该模型的节点接手处理，结果再返回给您。",
  "Six kinds of generation, one account": "六类生成，一个账户",
  "One API for everything": "一个 API 搞定一切",
  "Text, images, video, music and speech through a single endpoint, with one key.": "文本、图像、视频、音乐和语音，一个接口、一个密钥。",
  "Models and prices": "模型与价格",
  "Your first answer is one prompt away": "只需一个提示词即可获得首个结果",
  "Open AI Studio": "打开 AI Studio"
 }
};

// Looks text up by its English wording; the language comes from the URL.
export default function T({ children }: { children: string }) {
  const locale = usePathname().split("/")[1];
  return <>{words[locale]?.[children] ?? tr(locale, children)}</>;
}
