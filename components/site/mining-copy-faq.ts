import type { Locale } from "@/lib/i18n";

type Faq = { title: string; items: { question: string; answer: string }[] };

export const miningFaq: Record<Locale, Faq> = {
 "en": {
  "title": "Mining questions",
  "items": [
   {
    "question": "Can I mine on rented GPUs?",
    "answer": "Yes. Rent nodes from the marketplace and deploy a miner on them. GPU mining needs an NVIDIA card."
   },
   {
    "question": "Which algorithms are supported?",
    "answer": "The bundled miners cover more than a hundred, including KawPow, Autolykos2, Ethash, Etchash, kHeavyHash and RandomX. The mining form lists them all."
   },
   {
    "question": "Can I use my own pool and wallet?",
    "answer": "Yes. Type any pool address and your own payout address. The pool pays your wallet directly."
   },
   {
    "question": "Does OctaSpace take a share of mined coins?",
    "answer": "No. You pay for the rental, and your pool charges its own fee."
   },
   {
    "question": "Can I mine on several GPUs, or GPU and CPU together?",
    "answer": "Yes to both. You can deploy to several nodes, and one session can run a GPU miner and a CPU miner side by side."
   },
   {
    "question": "How do I rent a GPU for mining?",
    "answer": "Create an account, add funds, open Marketplace then Mining in the console, set your miner, pool and payout address, pick nodes and deploy."
   },
   {
    "question": "Do I need to own a mining rig?",
    "answer": "No. You rent hardware run by independent providers. You need an OctaSpace balance, a pool and a wallet."
   },
   {
    "question": "Can I use my own mining software?",
    "answer": "The mining form offers bundled miners. For other software, deploy your own workload on a rented machine and configure it yourself."
   },
   {
    "question": "How much does GPU rental cost?",
    "answer": "Prices are set per node and change with supply. Rentals are billed by the minute, and disk and traffic are charged separately. The marketplace shows each node's current price."
   },
   {
    "question": "Can I stop a rental whenever I want?",
    "answer": "You can stop a session from the console. Some nodes have a minimum rental time, so check it before you deploy."
   },
   {
    "question": "Which GPUs are suitable for mining?",
    "answer": "The bundled GPU miners need an NVIDIA card. Which card suits you depends on the algorithm, its memory needs and the rental price."
   },
   {
    "question": "Do I need technical experience to start?",
    "answer": "Basic mining knowledge helps. You choose an algorithm, pool and wallet address yourself; the mining guide and video show how."
   }
  ]
 },
 "de": {
  "title": "Fragen zum Mining",
  "items": [
   {
    "question": "Kann ich auf gemieteten GPUs minen?",
    "answer": "Ja. Miete Nodes im Marketplace und starte dort einen Miner. GPU-Mining erfordert eine NVIDIA-Karte."
   },
   {
    "question": "Welche Algorithmen werden unterstützt?",
    "answer": "Die enthaltenen Miner decken über hundert ab, darunter KawPow, Autolykos2, Ethash, Etchash, kHeavyHash und RandomX. Das Mining-Formular listet alle auf."
   },
   {
    "question": "Kann ich eigenen Pool und eigene Wallet nutzen?",
    "answer": "Ja. Gib eine beliebige Pool-Adresse und deine Auszahlungsadresse ein. Der Pool zahlt direkt auf deine Wallet."
   },
   {
    "question": "Behält OctaSpace einen Teil der Coins?",
    "answer": "Nein. Du zahlst die Miete, und dein Pool erhebt seine eigene Gebühr."
   },
   {
    "question": "Kann ich mit mehreren GPUs oder mit GPU und CPU zugleich minen?",
    "answer": "Beides geht. Du kannst mehrere Nodes nutzen, und eine Sitzung kann GPU- und CPU-Miner parallel ausführen."
   },
   {
    "question": "Wie miete ich eine GPU zum Minen?",
    "answer": "Konto erstellen, Guthaben aufladen, in der Konsole Marketplace und dann Mining öffnen, Miner, Pool und Auszahlungsadresse festlegen, Nodes wählen und starten."
   },
   {
    "question": "Brauche ich ein eigenes Mining-Rig?",
    "answer": "Nein. Du mietest Hardware unabhängiger Anbieter. Du brauchst OctaSpace-Guthaben, einen Pool und eine Wallet."
   },
   {
    "question": "Kann ich eigene Mining-Software nutzen?",
    "answer": "Das Mining-Formular bietet enthaltene Miner. Für andere Software starte eine eigene Workload auf einer gemieteten Maschine und konfiguriere sie selbst."
   },
   {
    "question": "Was kostet die GPU-Miete?",
    "answer": "Preise gelten pro Node und ändern sich mit dem Angebot. Abgerechnet wird minutengenau, Speicher und Traffic kosten extra. Der Marketplace zeigt den aktuellen Preis jedes Nodes."
   },
   {
    "question": "Kann ich die Miete jederzeit beenden?",
    "answer": "Du kannst eine Sitzung in der Konsole stoppen. Manche Nodes haben eine Mindestmietdauer, prüfe sie vor dem Start."
   },
   {
    "question": "Welche GPUs eignen sich zum Mining?",
    "answer": "Die enthaltenen GPU-Miner benötigen eine NVIDIA-Karte. Die passende hängt von Algorithmus, Speicherbedarf und Mietpreis ab."
   },
   {
    "question": "Brauche ich technische Erfahrung?",
    "answer": "Grundkenntnisse im Mining helfen. Algorithmus, Pool und Wallet-Adresse wählst du selbst; Anleitung und Video zeigen, wie."
   }
  ]
 },
 "it": {
  "title": "Domande sul mining",
  "items": [
   {
    "question": "Posso minare con GPU a noleggio?",
    "answer": "Sì. Noleggia nodi dal marketplace e avvia un miner. Il mining GPU richiede una scheda NVIDIA."
   },
   {
    "question": "Quali algoritmi sono supportati?",
    "answer": "I miner inclusi ne coprono oltre cento, tra cui KawPow, Autolykos2, Ethash, Etchash, kHeavyHash e RandomX. Il modulo di mining li elenca tutti."
   },
   {
    "question": "Posso usare il mio pool e il mio wallet?",
    "answer": "Sì. Inserisci l’indirizzo di un pool e il tuo indirizzo di pagamento. Il pool paga direttamente sul tuo wallet."
   },
   {
    "question": "OctaSpace trattiene parte delle monete minate?",
    "answer": "No. Paghi il noleggio e il pool applica la sua commissione."
   },
   {
    "question": "Posso usare più GPU, o GPU e CPU insieme?",
    "answer": "Sì, entrambe le cose. Puoi distribuire su più nodi e una sessione può eseguire un miner GPU e uno CPU insieme."
   },
   {
    "question": "Come noleggio una GPU per minare?",
    "answer": "Crea un account, ricarica, apri Marketplace e poi Mining nella console, imposta miner, pool e indirizzo, scegli i nodi e avvia."
   },
   {
    "question": "Devo possedere un rig?",
    "answer": "No. Noleggi hardware di fornitori indipendenti. Ti servono un saldo OctaSpace, un pool e un wallet."
   },
   {
    "question": "Posso usare il mio software di mining?",
    "answer": "Il modulo offre miner inclusi. Per altro software, avvia un tuo carico su una macchina noleggiata e configuralo tu."
   },
   {
    "question": "Quanto costa noleggiare una GPU?",
    "answer": "Il prezzo è fissato per nodo e varia con l’offerta. Si paga al minuto; disco e traffico sono a parte. Il marketplace mostra il prezzo attuale di ogni nodo."
   },
   {
    "question": "Posso interrompere il noleggio quando voglio?",
    "answer": "Puoi fermare la sessione dalla console. Alcuni nodi hanno una durata minima: controllala prima di avviare."
   },
   {
    "question": "Quali GPU sono adatte al mining?",
    "answer": "I miner GPU inclusi richiedono una scheda NVIDIA. La scelta dipende da algoritmo, memoria necessaria e prezzo di noleggio."
   },
   {
    "question": "Serve esperienza tecnica?",
    "answer": "Le basi del mining aiutano. Scegli tu algoritmo, pool e indirizzo del wallet; guida e video mostrano come."
   }
  ]
 },
 "uk": {
  "title": "Запитання про майнінг",
  "items": [
   {
    "question": "Чи можна майнити на орендованих GPU?",
    "answer": "Так. Орендуйте вузли на маркетплейсі та запустіть на них майнер. Для майнінгу на GPU потрібна карта NVIDIA."
   },
   {
    "question": "Які алгоритми підтримуються?",
    "answer": "Вбудовані майнери охоплюють понад сотню, зокрема KawPow, Autolykos2, Ethash, Etchash, kHeavyHash і RandomX. Усі вони є у формі майнінгу."
   },
   {
    "question": "Чи можна використати свій пул і гаманець?",
    "answer": "Так. Введіть адресу будь-якого пулу та свою адресу виплат. Пул платить прямо на ваш гаманець."
   },
   {
    "question": "Чи забирає OctaSpace частину монет?",
    "answer": "Ні. Ви платите за оренду, а пул бере власну комісію."
   },
   {
    "question": "Чи можна майнити на кількох GPU або на GPU і CPU разом?",
    "answer": "Так, і те й інше. Можна задіяти кілька вузлів, а в одній сесії запустити майнери GPU та CPU."
   },
   {
    "question": "Як орендувати GPU для майнінгу?",
    "answer": "Створіть акаунт, поповніть баланс, відкрийте в консолі Marketplace, потім Mining, задайте майнер, пул і адресу, оберіть вузли й запустіть."
   },
   {
    "question": "Чи потрібна власна ферма?",
    "answer": "Ні. Ви орендуєте обладнання незалежних постачальників. Потрібні баланс OctaSpace, пул і гаманець."
   },
   {
    "question": "Чи можна використати свою програму для майнінгу?",
    "answer": "Форма майнінгу пропонує вбудовані майнери. Для іншої програми запустіть власне завдання на орендованій машині та налаштуйте самостійно."
   },
   {
    "question": "Скільки коштує оренда GPU?",
    "answer": "Ціна встановлена для кожного вузла та залежить від пропозиції. Тарифікація похвилинна, диск і трафік оплачуються окремо. Поточні ціни є на маркетплейсі."
   },
   {
    "question": "Чи можна зупинити оренду будь-коли?",
    "answer": "Сесію можна зупинити з консолі. Деякі вузли мають мінімальний час оренди, перевірте його перед запуском."
   },
   {
    "question": "Які GPU підходять для майнінгу?",
    "answer": "Вбудованим GPU-майнерам потрібна карта NVIDIA. Вибір залежить від алгоритму, потреб у пам’яті та ціни оренди."
   },
   {
    "question": "Чи потрібен технічний досвід?",
    "answer": "Базові знання майнінгу допоможуть. Алгоритм, пул і гаманець ви обираєте самі; посібник і відео показують, як це зробити."
   }
  ]
 },
 "ru": {
  "title": "Вопросы о майнинге",
  "items": [
   {
    "question": "Можно ли майнить на арендованных GPU?",
    "answer": "Да. Арендуйте узлы на маркетплейсе и запустите на них майнер. Для майнинга на GPU нужна карта NVIDIA."
   },
   {
    "question": "Какие алгоритмы поддерживаются?",
    "answer": "Встроенные майнеры охватывают более сотни, включая KawPow, Autolykos2, Ethash, Etchash, kHeavyHash и RandomX. Все они есть в форме майнинга."
   },
   {
    "question": "Можно ли использовать свой пул и кошелёк?",
    "answer": "Да. Введите адрес любого пула и свой адрес для выплат. Пул платит прямо на ваш кошелёк."
   },
   {
    "question": "Забирает ли OctaSpace часть монет?",
    "answer": "Нет. Вы платите за аренду, а пул берёт свою комиссию."
   },
   {
    "question": "Можно ли майнить на нескольких GPU или на GPU и CPU вместе?",
    "answer": "Да, и то и другое. Можно задействовать несколько узлов, а в одной сессии запустить майнеры GPU и CPU."
   },
   {
    "question": "Как арендовать GPU для майнинга?",
    "answer": "Создайте аккаунт, пополните баланс, откройте в консоли Marketplace, затем Mining, задайте майнер, пул и адрес, выберите узлы и запустите."
   },
   {
    "question": "Нужна ли своя ферма?",
    "answer": "Нет. Вы арендуете оборудование независимых поставщиков. Нужны баланс OctaSpace, пул и кошелёк."
   },
   {
    "question": "Можно ли использовать свою программу для майнинга?",
    "answer": "Форма майнинга предлагает встроенные майнеры. Для другой программы запустите свою задачу на арендованной машине и настройте самостоятельно."
   },
   {
    "question": "Сколько стоит аренда GPU?",
    "answer": "Цена задаётся для каждого узла и зависит от предложения. Тарификация поминутная, диск и трафик оплачиваются отдельно. Текущие цены есть на маркетплейсе."
   },
   {
    "question": "Можно ли остановить аренду в любой момент?",
    "answer": "Сессию можно остановить из консоли. У некоторых узлов есть минимальное время аренды, проверьте его перед запуском."
   },
   {
    "question": "Какие GPU подходят для майнинга?",
    "answer": "Встроенным GPU-майнерам нужна карта NVIDIA. Выбор зависит от алгоритма, требований к памяти и цены аренды."
   },
   {
    "question": "Нужен ли технический опыт?",
    "answer": "Базовые знания майнинга помогут. Алгоритм, пул и кошелёк вы выбираете сами; руководство и видео показывают, как это сделать."
   }
  ]
 },
 "zh": {
  "title": "挖矿常见问题",
  "items": [
   {
    "question": "可以用租来的 GPU 挖矿吗？",
    "answer": "可以。在市场租用节点并部署矿工软件。GPU 挖矿需要 NVIDIA 显卡。"
   },
   {
    "question": "支持哪些算法？",
    "answer": "内置矿工软件支持一百多种算法，包括 KawPow、Autolykos2、Ethash、Etchash、kHeavyHash 和 RandomX。挖矿表单中列出了全部算法。"
   },
   {
    "question": "可以使用自己的矿池和钱包吗？",
    "answer": "可以。填写任意矿池地址和您的收款地址，矿池会直接付款到您的钱包。"
   },
   {
    "question": "OctaSpace 会抽取挖到的币吗？",
    "answer": "不会。您支付租金，矿池另收手续费。"
   },
   {
    "question": "可以多 GPU 挖矿，或同时使用 GPU 和 CPU 吗？",
    "answer": "都可以。您可以部署到多个节点，一个会话可同时运行 GPU 和 CPU 矿工。"
   },
   {
    "question": "如何租 GPU 挖矿？",
    "answer": "创建账户并充值，在控制台打开 Marketplace 再进入 Mining，设置矿工软件、矿池和收款地址，选择节点并部署。"
   },
   {
    "question": "需要自己有矿机吗？",
    "answer": "不需要。您租用独立提供商的硬件，只需 OctaSpace 余额、矿池和钱包。"
   },
   {
    "question": "可以使用自己的挖矿软件吗？",
    "answer": "挖矿表单提供内置矿工软件。其他软件需在租用的机器上部署自己的任务并自行配置。"
   },
   {
    "question": "租 GPU 要多少钱？",
    "answer": "价格按节点设定，随供应变化。按分钟计费，磁盘和流量另计。市场会显示每个节点的当前价格。"
   },
   {
    "question": "可以随时停止租用吗？",
    "answer": "可在控制台停止会话。部分节点有最短租用时间，部署前请先确认。"
   },
   {
    "question": "哪些 GPU 适合挖矿？",
    "answer": "内置 GPU 矿工需要 NVIDIA 显卡。具体选择取决于算法、显存需求和租金。"
   },
   {
    "question": "新手需要技术经验吗？",
    "answer": "了解挖矿基础会有帮助。算法、矿池和钱包地址由您选择；指南和视频会演示步骤。"
   }
  ]
 }
};
