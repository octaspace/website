import { storageCopy, storagePath } from "@/components/site/storage-copy";
import { ArrowRight, HardDrive, Server } from "lucide-react";

import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

// Facts checked against https://docs.octa.space/compute/volumes. Update both together.
const copy: Record<Locale, { title: string; text: string; a: string; v: string; b: string; note: string; link: string }> = {
  en: { title: "Train on one node. Keep your work across sessions.", text: "Persistent volumes let you retain datasets, model weights and checkpoints independently of the rented GPU node. Stop one session and continue on another compatible node without starting from scratch.", a: "Session on one node", v: "Your volume", b: "Next session, another node", note: "Volumes are 10 to 500 GB, fixed at creation, and cost $0.10 per GB a month even when idle. They attach to one container session at a time, not to virtual machines. Heavy repeated writing is slowed, so keep frequent checkpoints on the container disk and copy the ones to keep. If your balance reaches zero, volumes are deleted after a warning.", link: "Read the volume documentation" },
  de: { title: "Auf einem Node trainieren. Die Arbeit bleibt erhalten.", text: "Mit persistenten Volumes behältst du Datensätze, Modellgewichte und Checkpoints unabhängig vom gemieteten GPU-Node. Beende eine Sitzung und mach auf einem anderen kompatiblen Node weiter, ohne von vorn zu beginnen.", a: "Sitzung auf einem Node", v: "Dein Volume", b: "Nächste Sitzung, anderer Node", note: "Volumes haben 10 bis 500 GB, fest ab Erstellung, und kosten 0,10 $ pro GB und Monat, auch ungenutzt. Sie hängen an jeweils einer Container-Sitzung, nicht an virtuellen Maschinen. Häufiges Überschreiben wird gedrosselt: halte häufige Checkpoints auf der Container-Disk und kopiere die wichtigen. Bei Guthaben null werden Volumes nach einer Warnung gelöscht.", link: "Volume-Dokumentation lesen" },
  it: { title: "Addestra su un nodo. Conserva il lavoro tra le sessioni.", text: "I volumi persistenti conservano dataset, pesi del modello e checkpoint indipendentemente dal nodo GPU noleggiato. Ferma una sessione e continua su un altro nodo compatibile senza ripartire da zero.", a: "Sessione su un nodo", v: "Il tuo volume", b: "Sessione successiva, altro nodo", note: "I volumi vanno da 10 a 500 GB, fissi alla creazione, e costano 0,10 $ per GB al mese anche se inattivi. Si collegano a una sola sessione container alla volta, non alle macchine virtuali. Le scritture ripetute e intense vengono rallentate: tieni i checkpoint frequenti sul disco del container e copia quelli da conservare. A saldo zero i volumi vengono eliminati dopo un avviso.", link: "Leggi la documentazione sui volumi" },
  uk: { title: "Навчайте на одному вузлі. Зберігайте роботу між сесіями.", text: "Постійні томи зберігають набори даних, ваги моделей і чекпойнти незалежно від орендованого GPU-вузла. Зупиніть сесію й продовжіть на іншому сумісному вузлі, не починаючи з нуля.", a: "Сесія на одному вузлі", v: "Ваш том", b: "Наступна сесія, інший вузол", note: "Томи мають 10–500 ГБ, розмір задається при створенні, і коштують $0,10 за ГБ на місяць навіть без використання. Том підключається лише до однієї контейнерної сесії, не до віртуальних машин. Інтенсивний повторний запис сповільнюється: тримайте часті чекпойнти на диску контейнера й копіюйте потрібні. За нульового балансу томи видаляються після попередження.", link: "Документація про томи" },
  ru: { title: "Обучайте на одном узле. Сохраняйте работу между сессиями.", text: "Постоянные тома сохраняют наборы данных, веса моделей и чекпойнты независимо от арендованного GPU-узла. Остановите сессию и продолжите на другом совместимом узле, не начиная с нуля.", a: "Сессия на одном узле", v: "Ваш том", b: "Следующая сессия, другой узел", note: "Тома от 10 до 500 ГБ, размер задаётся при создании, и стоят $0,10 за ГБ в месяц даже без использования. Том подключается только к одной контейнерной сессии, не к виртуальным машинам. Интенсивная повторная запись замедляется: держите частые чекпойнты на диске контейнера и копируйте нужные. При нулевом балансе тома удаляются после предупреждения.", link: "Документация по томам" },
  zh: { title: "在一个节点上训练，工作跨会话保留。", text: "持久卷让数据集、模型权重和检查点独立于租用的 GPU 节点保存。停止当前会话，即可在另一个兼容节点上继续，无需从头开始。", a: "某节点上的会话", v: "您的持久卷", b: "下一会话，另一节点", note: "持久卷大小为 10 至 500 GB，创建时确定，每 GB 每月 0.10 美元，闲置也计费。同一时间只能挂载到一个容器会话，不支持虚拟机。频繁重复写入会被限速，请将频繁的检查点保存在容器磁盘，只复制需要保留的部分。余额归零后，持久卷会在提醒后删除。", link: "查看持久卷文档" },
};

// ComfyUI wording. There "checkpoint" means a model file, so the limits are worded differently.
const comfy: Record<Locale, { title: string; text: string; note: string }> = {
  en: { title: "Download your models once. Keep them between sessions.", text: "Keep checkpoints, LoRAs, ControlNet models and outputs on a persistent volume. Attach it when you start your next compatible session, even on another node, and point ComfyUI at it.", note: "Volumes are 10 to 500 GB, fixed at creation, and cost $0.10 per GB a month even when idle. They attach to one container session at a time, not to virtual machines. Set the mount point when you configure the session: only files saved there are kept. If your balance reaches zero, volumes are deleted after a warning." },
  de: { title: "Modelle einmal laden. Zwischen Sitzungen behalten.", text: "Speichere Checkpoints, LoRAs, ControlNet-Modelle und Ergebnisse auf einem persistenten Volume. Hänge es an die nächste kompatible Sitzung an, auch auf einem anderen Node, und verweise ComfyUI darauf.", note: "Volumes haben 10 bis 500 GB, fest ab Erstellung, und kosten 0,10 $ pro GB und Monat, auch ungenutzt. Sie hängen an jeweils einer Container-Sitzung, nicht an virtuellen Maschinen. Lege beim Konfigurieren den Mount-Punkt fest: nur dort gespeicherte Dateien bleiben. Bei Guthaben null werden Volumes nach einer Warnung gelöscht." },
  it: { title: "Scarica i modelli una volta. Conservali tra le sessioni.", text: "Tieni checkpoint, LoRA, modelli ControlNet e risultati su un volume persistente. Collegalo alla prossima sessione compatibile, anche su un altro nodo, e indicalo a ComfyUI.", note: "I volumi vanno da 10 a 500 GB, fissi alla creazione, e costano 0,10 $ per GB al mese anche se inattivi. Si collegano a una sola sessione container alla volta, non alle macchine virtuali. Imposta il punto di montaggio in configurazione: restano solo i file salvati lì. A saldo zero i volumi vengono eliminati dopo un avviso." },
  uk: { title: "Завантажте моделі один раз. Зберігайте їх між сесіями.", text: "Тримайте чекпойнти, LoRA, моделі ControlNet і результати на постійному томі. Підключіть його до наступної сумісної сесії, навіть на іншому вузлі, і вкажіть його в ComfyUI.", note: "Томи мають 10–500 ГБ, розмір задається при створенні, і коштують $0,10 за ГБ на місяць навіть без використання. Том підключається лише до однієї контейнерної сесії, не до віртуальних машин. Під час налаштування вкажіть точку монтування: зберігаються лише файли там. За нульового балансу томи видаляються після попередження." },
  ru: { title: "Скачайте модели один раз. Храните их между сессиями.", text: "Держите чекпойнты, LoRA, модели ControlNet и результаты на постоянном томе. Подключите его к следующей совместимой сессии, даже на другом узле, и укажите его в ComfyUI.", note: "Тома от 10 до 500 ГБ, размер задаётся при создании, и стоят $0,10 за ГБ в месяц даже без использования. Том подключается только к одной контейнерной сессии, не к виртуальным машинам. При настройке задайте точку монтирования: сохраняются только файлы там. При нулевом балансе тома удаляются после предупреждения." },
  zh: { title: "模型下载一次，跨会话保留。", text: "将检查点、LoRA、ControlNet 模型和生成结果保存在持久卷上。启动下一个兼容会话时挂载它（即使在另一节点），并让 ComfyUI 指向该目录。", note: "持久卷大小为 10 至 500 GB，创建时确定，每 GB 每月 0.10 美元，闲置也计费。同一时间只能挂载到一个容器会话，不支持虚拟机。配置会话时设置挂载点：只有保存在该目录的文件会保留。余额归零后，持久卷会在提醒后删除。" },
};

export default function FinetuneVolumes({ locale, topic }: { locale: Locale; topic?: "comfy" }) {
  const base = copy[locale] ?? copy.en;
  const t = topic === "comfy" ? { ...base, ...(comfy[locale] ?? comfy.en) } : base;
  const steps = [
    { label: t.a, Icon: Server },
    { label: t.v, Icon: HardDrive },
    { label: t.b, Icon: Server },
  ];
  return (
    <Section id="volumes">
      <div className="max-w-container mx-auto flex flex-col items-center gap-8 text-center">
        <h2 className="max-w-3xl text-3xl font-semibold text-balance sm:text-5xl">{t.title}</h2>
        <p className="text-muted-foreground max-w-2xl text-lg">{t.text}</p>
        <ol className="flex w-full flex-col items-center gap-3 md:flex-row">
          {steps.map(({ label, Icon }, i) => (
            <li key={label} className="contents">
              {i > 0 && <ArrowRight aria-hidden className="text-brand size-6 shrink-0 rotate-90 md:rotate-0" />}
              <div className={`flex w-full flex-1 flex-col items-center gap-3 rounded-2xl border p-6 ${i === 1 ? "border-brand bg-brand/10 shadow-[0_0_50px_-15px_var(--brand)]" : "border-border/15 glass-1"}`}>
                <Icon aria-hidden className="text-brand size-8" strokeWidth={1.5} />
                <span className="font-semibold">{label}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-muted-foreground max-w-2xl text-sm">{t.note}</p>
        <a href="https://docs.octa.space/compute/volumes" target="_blank" rel="noopener" className="underline underline-offset-4">{t.link}</a>
        <a href={storagePath(locale)} className="underline underline-offset-4">{storageCopy[locale].at(-1)}</a>
      </div>
    </Section>
  );
}
