import type { Locale } from "@/lib/i18n";

export const hostFaq: Record<Locale, { title: string; items: { question: string; answer: string }[] }> = {
 "en": {
  "title": "Hosting questions",
  "items": [
   {
    "question": "Can I earn from several services on one machine?",
    "answer": "Yes. You choose which services each node offers, subject to its hardware and system. They don’t necessarily run at the same time."
   },
   {
    "question": "Can I set my own prices?",
    "answer": "Yes, for base hourly, storage and traffic pricing. The platform sets AI job prices."
   },
   {
    "question": "Can my GPU earn when nobody rents it?",
    "answer": "Eligible free nodes can receive AI jobs when demand needs them. You can also run your own idle job, such as mining. A node with an idle job gets only image, video and music jobs, at busy times."
   },
   {
    "question": "Do I manage customers or install AI models?",
    "answer": "No. OctaSpace handles the marketplace, billing, model delivery and job distribution."
   },
   {
    "question": "When do I get paid?",
    "answer": "Weekly in USDC on Base, from 1 USDC. Allow up to 3 days to arrive. Smaller amounts carry over."
   },
   {
    "question": "Can I host multiple GPUs?",
    "answer": "Yes. A node can contain several supported GPUs, subject to hardware, software and service requirements."
   },
   {
    "question": "Is income guaranteed?",
    "answer": "No. Earnings depend on demand, your prices, hardware, uptime and how often the node is used."
   }
  ]
 },
 "de": {
  "title": "Fragen zum Hosting",
  "items": [
   {
    "question": "Kann eine Maschine mit mehreren Diensten verdienen?",
    "answer": "Ja. Du wählst je Node die Dienste, abhängig von Hardware und System. Sie laufen nicht unbedingt gleichzeitig."
   },
   {
    "question": "Kann ich eigene Preise festlegen?",
    "answer": "Ja, für Stunden-, Speicher- und Traffic-Preise. KI-Jobpreise legt die Plattform fest."
   },
   {
    "question": "Kann meine GPU verdienen, wenn niemand sie mietet?",
    "answer": "Geeignete freie Nodes erhalten bei Bedarf KI-Jobs. Du kannst auch eigene Leerlauf-Jobs wie Mining ausführen. Ein Node mit Leerlauf-Job erhält nur Bild-, Video- und Musikjobs zu Stoßzeiten."
   },
   {
    "question": "Muss ich Kunden verwalten oder KI-Modelle installieren?",
    "answer": "Nein. OctaSpace übernimmt Marktplatz, Abrechnung, Modellbereitstellung und Jobverteilung."
   },
   {
    "question": "Wann werde ich bezahlt?",
    "answer": "Wöchentlich in USDC auf Base ab 1 USDC. Der Eingang kann bis zu 3 Tage dauern. Kleinere Beträge werden übertragen."
   },
   {
    "question": "Kann ich mehrere GPUs hosten?",
    "answer": "Ja. Ein Node kann mehrere unterstützte GPUs enthalten, je nach Hardware, Software und Dienstanforderungen."
   },
   {
    "question": "Ist das Einkommen garantiert?",
    "answer": "Nein. Es hängt von Nachfrage, Preisen, Hardware, Uptime und Auslastung ab."
   }
  ]
 },
 "it": {
  "title": "Domande sull’hosting",
  "items": [
   {
    "question": "Posso guadagnare da più servizi su una macchina?",
    "answer": "Sì. Scegli i servizi di ogni nodo, in base a hardware e sistema. Non girano necessariamente insieme."
   },
   {
    "question": "Posso fissare i miei prezzi?",
    "answer": "Sì, per tariffa oraria, storage e traffico. I prezzi dei job IA li fissa la piattaforma."
   },
   {
    "question": "La GPU può guadagnare se nessuno la noleggia?",
    "answer": "I nodi liberi idonei ricevono job IA quando c’è domanda. Puoi anche eseguire un tuo job, come il mining. Un nodo con job inattivo riceve solo job di immagini, video e musica nei momenti di punta."
   },
   {
    "question": "Devo gestire clienti o installare modelli IA?",
    "answer": "No. OctaSpace gestisce marketplace, fatturazione, consegna dei modelli e distribuzione dei job."
   },
   {
    "question": "Quando vengo pagato?",
    "answer": "Ogni settimana in USDC su Base, da 1 USDC. L’arrivo può richiedere fino a 3 giorni. Gli importi minori si riportano."
   },
   {
    "question": "Posso ospitare più GPU?",
    "answer": "Sì. Un nodo può contenere più GPU supportate, secondo i requisiti di hardware, software e servizio."
   },
   {
    "question": "Il guadagno è garantito?",
    "answer": "No. Dipende da domanda, prezzi, hardware, uptime e frequenza di utilizzo."
   }
  ]
 },
 "uk": {
  "title": "Запитання про хостинг",
  "items": [
   {
    "question": "Чи може одна машина заробляти на кількох сервісах?",
    "answer": "Так. Ви обираєте сервіси для кожного вузла з урахуванням обладнання й системи. Вони не обов’язково працюють одночасно."
   },
   {
    "question": "Чи можна встановити власні ціни?",
    "answer": "Так, для погодинної ставки, сховища та трафіку. Ціни ШІ-завдань визначає платформа."
   },
   {
    "question": "Чи заробляє GPU, коли його не орендують?",
    "answer": "Придатні вільні вузли отримують ШІ-завдання, коли є попит. Можна запускати власні завдання, як-от майнінг. Вузол із таким завданням отримує лише зображення, відео та музику в пікові години."
   },
   {
    "question": "Чи треба працювати з клієнтами або встановлювати моделі?",
    "answer": "Ні. OctaSpace опікується маркетплейсом, розрахунками, доставкою моделей і розподілом завдань."
   },
   {
    "question": "Коли виплачують гроші?",
    "answer": "Щотижня в USDC у Base, від 1 USDC. Надходження може тривати до 3 днів. Менші суми переносяться."
   },
   {
    "question": "Чи можна розмістити кілька GPU?",
    "answer": "Так. Вузол може мати кілька підтримуваних GPU з урахуванням вимог обладнання, ПЗ та сервісів."
   },
   {
    "question": "Чи гарантований дохід?",
    "answer": "Ні. Він залежить від попиту, цін, обладнання, аптайму та завантаження."
   }
  ]
 },
 "ru": {
  "title": "Вопросы о хостинге",
  "items": [
   {
    "question": "Может ли одна машина зарабатывать на нескольких сервисах?",
    "answer": "Да. Вы выбираете сервисы для каждого узла с учётом оборудования и системы. Они не обязательно работают одновременно."
   },
   {
    "question": "Можно ли задать свои цены?",
    "answer": "Да, для почасовой ставки, хранилища и трафика. Цены ИИ-заданий задаёт платформа."
   },
   {
    "question": "Зарабатывает ли GPU, когда его не арендуют?",
    "answer": "Подходящие свободные узлы получают ИИ-задания при спросе. Можно запускать свои задачи, например майнинг. Узел с такой задачей получает только изображения, видео и музыку в часы пик."
   },
   {
    "question": "Нужно ли работать с клиентами или ставить модели?",
    "answer": "Нет. OctaSpace берёт на себя маркетплейс, расчёты, доставку моделей и распределение заданий."
   },
   {
    "question": "Когда платят?",
    "answer": "Еженедельно в USDC в Base, от 1 USDC. Зачисление может занять до 3 дней. Меньшие суммы переносятся."
   },
   {
    "question": "Можно ли разместить несколько GPU?",
    "answer": "Да. В узле может быть несколько поддерживаемых GPU с учётом требований оборудования, ПО и сервисов."
   },
   {
    "question": "Гарантирован ли доход?",
    "answer": "Нет. Он зависит от спроса, цен, оборудования, аптайма и загрузки."
   }
  ]
 },
 "zh": {
  "title": "托管常见问题",
  "items": [
   {
    "question": "一台机器可以靠多种服务赚钱吗？",
    "answer": "可以。您根据硬件和系统为每个节点选择服务，它们不一定同时运行。"
   },
   {
    "question": "可以自己定价吗？",
    "answer": "可以设置每小时、存储和流量价格。AI 任务价格由平台设定。"
   },
   {
    "question": "没人租用时 GPU 能赚钱吗？",
    "answer": "符合条件的空闲节点会在有需求时接收 AI 任务。您也可运行自己的闲时任务，如挖矿。带闲时任务的节点仅在高峰期接收图像、视频和音乐任务。"
   },
   {
    "question": "需要管理客户或安装 AI 模型吗？",
    "answer": "不需要。市场、计费、模型分发和任务分配由 OctaSpace 处理。"
   },
   {
    "question": "什么时候付款？",
    "answer": "每周以 Base 上的 USDC 支付，1 USDC 起。到账最多需 3 天，不足部分顺延。"
   },
   {
    "question": "可以托管多块 GPU 吗？",
    "answer": "可以。一个节点可包含多块受支持的 GPU，需满足硬件、软件和服务要求。"
   },
   {
    "question": "收入有保证吗？",
    "answer": "没有。收入取决于需求、价格、硬件、在线时间和节点使用频率。"
   }
  ]
 }
};
