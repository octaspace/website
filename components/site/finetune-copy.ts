import { type Locale, localePath } from "@/lib/i18n";

const copy = {
 "en": {
  "eyebrow": "GPU compute for AI development",
  "h1": "Fine-tune AI models on powerful cloud GPUs.",
  "intro": "Adapt open-source AI models to your own data, tasks and applications. Run LoRA, QLoRA and other fine-tuning workflows using powerful GPU resources on demand. Choose your hardware, deploy your environment and pay for the compute you use.",
  "explore": "Find my GPU",
  "apps": "Explore AI applications",
  "why": [
   "Your models. Your data. Your training workflow.",
   "Pre-trained AI models are a strong starting point, but they may not understand the terminology, knowledge or behaviour your application needs. Fine-tuning adapts an existing model with your own training data so it performs better on specialised tasks.",
   "You choose the model, dataset, training framework and configuration. OctaSpace provides the compute resources."
  ],
  "benefits": [
   [
    "Adapt existing models",
    "Start with an open-source model and train it for your requirements instead of building from scratch."
   ],
   [
    "Choose your hardware",
    "Pick a GPU configuration to match your model, training method and memory needs."
   ],
   [
    "Pay for the compute you use",
    "Rent GPUs when you need them, without buying and maintaining hardware."
   ]
  ],
  "methodsTitle": "Choose your fine-tuning approach.",
  "methodsIntro": "Different models and objectives need different amounts of compute. Match the approach to your dataset, model size and GPU memory.",
  "methods": [
   [
    "LoRA",
    "Low-Rank Adaptation",
    "Trains lightweight adapter layers instead of updating every parameter. It can significantly reduce training resources and is popular for adapting large language models."
   ],
   [
    "QLoRA",
    "Quantized LoRA",
    "Combines quantization with LoRA to reduce memory use, which can make fine-tuning possible on GPUs with less VRAM."
   ],
   [
    "Full",
    "Full fine-tuning",
    "Updates all trainable parameters. It can need substantially more GPU memory and compute, so match it carefully to your model and hardware."
   ]
  ],
  "weightsKey": "Illustration: bright cells are trained, dim cells stay frozen. Narrower cells show quantized weights.",
  "methodsNote": "Actual GPU requirements depend on model architecture and size, quantization, sequence length, batch size, training configuration and framework. These methods are not interchangeable, and not every model fits every GPU.",
  "gpuTitle": "Powerful GPUs for AI fine-tuning.",
  "gpuIntro": "From parameter-efficient experiments to more demanding training workloads.",
  "gpus": [
   [
    "RTX PRO 6000",
    "NVIDIA RTX PRO 6000 Blackwell",
    "96 GB",
    "GDDR7 ECC",
    "High-memory professional GPU for demanding workflows, larger models and memory-intensive configurations."
   ],
   [
    "H100",
    "NVIDIA H100",
    "80–94 GB",
    "HBM, by edition",
    "Data centre GPU designed for demanding AI and accelerated computing."
   ],
   [
    "RTX 5090",
    "NVIDIA RTX 5090",
    "32 GB",
    "GDDR7",
    "Suits many LoRA and QLoRA workloads, depending on model and configuration."
   ],
   [
    "RTX 4090",
    "NVIDIA RTX 4090",
    "24 GB",
    "GDDR6X",
    "For small and medium models, parameter-efficient fine-tuning and experiments."
   ]
  ],
  "gpuNote": "Availability and prices depend on the machines independent providers currently offer. In multi-GPU setups, VRAM does not automatically combine into one shared pool.",
  "toolsTitle": "Use the tools you already know.",
  "toolsIntro": "Build your workflow with familiar machine learning frameworks and development environments.",
  "tools": [
   [
    "Unsloth Studio",
    "An environment for efficient model fine-tuning."
   ],
   [
    "PyTorch JupyterLab",
    "Python notebooks with GPU-accelerated machine learning tools."
   ],
   [
    "TensorFlow JupyterLab",
    "A familiar environment for experiments and model development."
   ],
   [
    "Custom environments",
    "Deploy your own Docker image with the tools and dependencies you need."
   ]
  ],
  "toolsLink": "Read the docs",
  "stepsTitle": "From dataset to fine-tuned model.",
  "steps": [
   [
    "Choose your GPU",
    "Match it to your model, VRAM needs and training method."
   ],
   [
    "Deploy your environment",
    "Launch Unsloth Studio or PyTorch JupyterLab, or configure your own."
   ],
   [
    "Train your model",
    "Upload your dataset, set your parameters and run the job."
   ],
   [
    "Export your model",
    "Save the trained model or adapter and use it in your own application."
   ]
  ],
  "stepsNote": "Session files are temporary. Save datasets, checkpoints and outputs to persistent storage of your own.",
  "cloudTitle": "Train without buying your own GPU hardware.",
  "cloudIntro": "Training locally can take expensive hardware, power, cooling and upkeep. Renting gives you different configurations when you need more capacity.",
  "cloud": [
   "Use powerful GPUs without purchasing them.",
   "Choose from different configurations.",
   "Run your own training environments.",
   "Experiment with open-source tools.",
   "Pay for the resources and time you use."
  ],
  "cloudNote": "OctaSpace is a marketplace of independently provided compute. Availability, uptime and performance vary by provider, and uninterrupted training is not guaranteed.",
  "faq": {
   "title": "Frequently asked questions.",
   "items": [
    {
     "question": "What is AI fine-tuning?",
     "answer": "Adapting an existing pre-trained model with additional training data so it performs better on a particular task, domain or application."
    },
    {
     "question": "What is the difference between LoRA and QLoRA?",
     "answer": "LoRA adds trainable adapter layers while keeping most original weights frozen. QLoRA combines this with quantization to reduce memory use during training."
    },
    {
     "question": "Which GPU is best for LLM fine-tuning?",
     "answer": "It depends on model size, method, quantization and configuration. More VRAM generally allows more demanding work. OctaSpace offers RTX 4090, RTX 5090, H100 and RTX PRO 6000 configurations, subject to current availability."
    },
    {
     "question": "How much VRAM do I need for fine-tuning?",
     "answer": "There is no universal figure. Small models with quantized LoRA can fit on consumer GPUs, while larger models can need far more. Check your model’s and framework’s requirements."
    },
    {
     "question": "Can I fine-tune Llama models?",
     "answer": "You can deploy a supported training environment and fine-tune compatible open models. Compatibility depends on the model, framework, GPU and configuration."
    },
    {
     "question": "Can I use Unsloth on OctaSpace?",
     "answer": "Unsloth Studio is listed among the applications. Check the current listing for supported configurations."
    },
    {
     "question": "Can I use my own dataset?",
     "answer": "Yes, within your deployed environment, subject to the application’s file handling and storage."
    },
    {
     "question": "Do I need to purchase a GPU?",
     "answer": "No. You rent GPU compute from independent providers."
    },
    {
     "question": "Is GPU availability guaranteed?",
     "answer": "No. Machines are independently operated, so check current listings before starting a job."
    },
    {
     "question": "How much does AI fine-tuning cost?",
     "answer": "It depends on the GPU’s hourly price, training time and any extra resources. Check current marketplace prices first."
    }
   ]
  },
  "endTitle": "Your next model starts with the right GPU.",
  "endText": "Choose your hardware, deploy your environment and start adapting AI models to your needs.",
  "endApps": "Explore OctaSpace applications",
  "ui": {
   "metaTitle": "AI Fine-Tuning on Cloud GPUs | OctaSpace",
   "metaDescription": "Fine-tune open-source AI models using powerful cloud GPUs. Run LoRA and QLoRA workflows with RTX 5090, RTX 4090, H100 and RTX PRO 6000 GPUs on OctaSpace.",
   "from": "From {p}/hr",
   "payg": "Pay as you go",
   "onGpus": "{from} on the GPUs below",
   "noSub": "No subscription",
   "noBuy": "No hardware to buy",
   "start": "A good place to start",
   "available": "{n} available, from {p}/hr"
  }
 },
 "de": {
  "eyebrow": "GPU-Leistung für KI-Entwicklung",
  "h1": "KI-Modelle auf starken Cloud-GPUs feinabstimmen.",
  "intro": "Passe Open-Source-Modelle an deine Daten, Aufgaben und Anwendungen an. Führe LoRA-, QLoRA- und andere Fine-Tuning-Workflows auf GPUs nach Bedarf aus. Wähle die Hardware, richte deine Umgebung ein und zahle für die genutzte Rechenzeit.",
  "explore": "Meine GPU finden",
  "apps": "KI-Anwendungen ansehen",
  "why": [
   "Deine Modelle. Deine Daten. Dein Training.",
   "Vortrainierte Modelle sind ein starker Ausgangspunkt, kennen aber oft nicht die Begriffe, das Wissen oder das Verhalten, das deine Anwendung braucht. Fine-Tuning passt ein Modell mit deinen Trainingsdaten an, damit es Spezialaufgaben besser löst.",
   "Du wählst Modell, Datensatz, Framework und Konfiguration. OctaSpace stellt die Rechenleistung."
  ],
  "benefits": [
   [
    "Bestehende Modelle anpassen",
    "Starte mit einem Open-Source-Modell, statt alles von Grund auf zu bauen."
   ],
   [
    "Hardware wählen",
    "Wähle die GPU passend zu Modell, Methode und Speicherbedarf."
   ],
   [
    "Zahlen, was du nutzt",
    "Miete GPUs bei Bedarf, ohne Hardware zu kaufen und zu warten."
   ]
  ],
  "methodsTitle": "Wähle deine Fine-Tuning-Methode.",
  "methodsIntro": "Modelle und Ziele brauchen unterschiedlich viel Rechenleistung. Richte die Methode nach Datensatz, Modellgröße und GPU-Speicher.",
  "methods": [
   [
    "LoRA",
    "Low-Rank-Adaptation",
    "Trainiert schlanke Adapter-Schichten statt aller Parameter. Das kann den Ressourcenbedarf deutlich senken und ist bei großen Sprachmodellen beliebt."
   ],
   [
    "QLoRA",
    "Quantisiertes LoRA",
    "Kombiniert Quantisierung mit LoRA und spart Speicher, sodass Fine-Tuning auch mit weniger VRAM möglich sein kann."
   ],
   [
    "Voll",
    "Vollständiges Fine-Tuning",
    "Aktualisiert alle trainierbaren Parameter. Das kann deutlich mehr Speicher und Rechenleistung erfordern."
   ]
  ],
  "weightsKey": "Illustration: Helle Zellen werden trainiert, dunkle bleiben eingefroren. Schmale Zellen stehen für quantisierte Gewichte.",
  "methodsNote": "Der tatsächliche GPU-Bedarf hängt von Architektur, Modellgröße, Quantisierung, Sequenzlänge, Batchgröße, Konfiguration und Framework ab. Die Methoden sind nicht austauschbar, und nicht jedes Modell passt auf jede GPU.",
  "gpuTitle": "Starke GPUs für KI-Fine-Tuning.",
  "gpuIntro": "Von parametereffizienten Experimenten bis zu anspruchsvollem Training.",
  "gpus": [
   [
    "RTX PRO 6000",
    "NVIDIA RTX PRO 6000 Blackwell",
    "96 GB",
    "GDDR7 ECC",
    "Professionelle GPU mit viel Speicher für anspruchsvolle Workflows, größere Modelle und speicherintensive Konfigurationen."
   ],
   [
    "H100",
    "NVIDIA H100",
    "80–94 GB",
    "HBM, je nach Variante",
    "Rechenzentrums-GPU für anspruchsvolle KI und beschleunigtes Rechnen."
   ],
   [
    "RTX 5090",
    "NVIDIA RTX 5090",
    "32 GB",
    "GDDR7",
    "Geeignet für viele LoRA- und QLoRA-Aufgaben, je nach Modell und Konfiguration."
   ],
   [
    "RTX 4090",
    "NVIDIA RTX 4090",
    "24 GB",
    "GDDR6X",
    "Für kleine und mittlere Modelle, parametereffizientes Fine-Tuning und Experimente."
   ]
  ],
  "gpuNote": "Verfügbarkeit und Preise hängen von den Angeboten unabhängiger Anbieter ab. Bei mehreren GPUs wird der VRAM nicht automatisch zu einem gemeinsamen Speicher.",
  "toolsTitle": "Nutze die Werkzeuge, die du kennst.",
  "toolsIntro": "Baue deinen Workflow mit vertrauten ML-Frameworks und Entwicklungsumgebungen.",
  "tools": [
   [
    "Unsloth Studio",
    "Eine Umgebung für effizientes Fine-Tuning."
   ],
   [
    "PyTorch JupyterLab",
    "Python-Notebooks mit GPU-beschleunigten ML-Werkzeugen."
   ],
   [
    "TensorFlow JupyterLab",
    "Eine vertraute Umgebung für Experimente und Modellentwicklung."
   ],
   [
    "Eigene Umgebungen",
    "Starte dein eigenes Docker-Image mit den benötigten Werkzeugen und Abhängigkeiten."
   ]
  ],
  "toolsLink": "Zur Dokumentation",
  "stepsTitle": "Vom Datensatz zum angepassten Modell.",
  "steps": [
   [
    "GPU wählen",
    "Passend zu Modell, VRAM-Bedarf und Methode."
   ],
   [
    "Umgebung starten",
    "Starte Unsloth Studio oder PyTorch JupyterLab oder richte deine eigene ein."
   ],
   [
    "Modell trainieren",
    "Lade den Datensatz hoch, setze die Parameter und starte den Lauf."
   ],
   [
    "Modell exportieren",
    "Speichere Modell oder Adapter und nutze es in deiner Anwendung."
   ]
  ],
  "stepsNote": "Dateien einer Sitzung sind temporär. Sichere Datensätze, Checkpoints und Ergebnisse in eigenem dauerhaften Speicher.",
  "cloudTitle": "Trainieren ohne eigene GPU-Hardware.",
  "cloudIntro": "Lokales Training kann teure Hardware, Strom, Kühlung und Wartung erfordern. Mit Miet-GPUs holst du dir mehr Leistung, wenn du sie brauchst.",
  "cloud": [
   "Starke GPUs nutzen, ohne sie zu kaufen.",
   "Zwischen verschiedenen Konfigurationen wählen.",
   "Eigene Trainingsumgebungen betreiben.",
   "Mit Open-Source-Werkzeugen experimentieren.",
   "Für genutzte Ressourcen und Zeit zahlen."
  ],
  "cloudNote": "OctaSpace ist ein Marktplatz für Rechenleistung unabhängiger Anbieter. Verfügbarkeit, Uptime und Leistung variieren, unterbrechungsfreies Training wird nicht garantiert.",
  "faq": {
   "title": "Häufige Fragen.",
   "items": [
    {
     "question": "Was ist KI-Fine-Tuning?",
     "answer": "Die Anpassung eines vortrainierten Modells mit zusätzlichen Daten, damit es eine bestimmte Aufgabe oder Domäne besser beherrscht."
    },
    {
     "question": "Was unterscheidet LoRA und QLoRA?",
     "answer": "LoRA ergänzt trainierbare Adapter-Schichten und friert die meisten Originalgewichte ein. QLoRA kombiniert das mit Quantisierung, um Speicher zu sparen."
    },
    {
     "question": "Welche GPU ist am besten für LLM-Fine-Tuning?",
     "answer": "Das hängt von Modellgröße, Methode, Quantisierung und Konfiguration ab. Mehr VRAM erlaubt meist anspruchsvollere Aufgaben. OctaSpace bietet RTX 4090, RTX 5090, H100 und RTX PRO 6000, je nach Verfügbarkeit."
    },
    {
     "question": "Wie viel VRAM brauche ich?",
     "answer": "Es gibt keinen festen Wert. Kleine Modelle mit quantisiertem LoRA können auf Consumer-GPUs passen, große brauchen weit mehr. Prüfe die Anforderungen von Modell und Framework."
    },
    {
     "question": "Kann ich Llama-Modelle feinabstimmen?",
     "answer": "Du kannst eine passende Trainingsumgebung starten und kompatible offene Modelle anpassen. Das hängt von Modell, Framework, GPU und Konfiguration ab."
    },
    {
     "question": "Kann ich Unsloth auf OctaSpace nutzen?",
     "answer": "Unsloth Studio gehört zu den gelisteten Anwendungen. Prüfe im aktuellen Eintrag die unterstützten Konfigurationen."
    },
    {
     "question": "Kann ich meinen eigenen Datensatz nutzen?",
     "answer": "Ja, in deiner Umgebung, im Rahmen der Dateiverwaltung und des Speichers der Anwendung."
    },
    {
     "question": "Muss ich eine GPU kaufen?",
     "answer": "Nein. Du mietest GPU-Leistung von unabhängigen Anbietern."
    },
    {
     "question": "Ist die GPU-Verfügbarkeit garantiert?",
     "answer": "Nein. Die Maschinen werden unabhängig betrieben, prüfe vor dem Start die aktuellen Angebote."
    },
    {
     "question": "Was kostet KI-Fine-Tuning?",
     "answer": "Das hängt vom Stundenpreis der GPU, der Trainingsdauer und zusätzlichen Ressourcen ab. Prüfe zuerst die aktuellen Preise."
    }
   ]
  },
  "endTitle": "Dein nächstes Modell beginnt mit der richtigen GPU.",
  "endText": "Wähle die Hardware, starte deine Umgebung und passe KI-Modelle an.",
  "endApps": "OctaSpace-Anwendungen ansehen",
  "ui": {
   "metaTitle": "KI-Fine-Tuning auf Cloud-GPUs | OctaSpace",
   "metaDescription": "Stimme Open-Source-Modelle auf starken Cloud-GPUs fein ab. LoRA und QLoRA auf RTX 5090, RTX 4090, H100 und RTX PRO 6000 bei OctaSpace.",
   "from": "Ab {p}/h",
   "payg": "Zahlung nach Nutzung",
   "onGpus": "{from} für die GPUs unten",
   "noSub": "Kein Abo",
   "noBuy": "Keine Hardware kaufen",
   "start": "Ein guter Einstieg",
   "available": "{n} verfügbar, ab {p}/h"
  }
 },
 "zh": {
  "eyebrow": "面向 AI 开发的 GPU 算力",
  "h1": "在强大的云端 GPU 上微调 AI 模型。",
  "intro": "让开源 AI 模型适应您的数据、任务和应用。按需使用强大的 GPU 运行 LoRA、QLoRA 等微调工作流。选择硬件、部署环境，按实际使用的算力付费。",
  "explore": "查找我的 GPU",
  "apps": "浏览 AI 应用",
  "why": [
   "您的模型，您的数据，您的训练流程。",
   "预训练模型是很好的起点，但未必掌握您的应用所需的术语、知识或行为方式。微调用您的训练数据调整现有模型，使其更擅长专门任务。",
   "模型、数据集、训练框架和配置由您决定，OctaSpace 提供算力。"
  ],
  "benefits": [
   [
    "适配现有模型",
    "从开源模型出发，按需训练，无需从零构建。"
   ],
   [
    "自选硬件",
    "根据模型、训练方法和显存需求选择 GPU。"
   ],
   [
    "按用量付费",
    "需要时租用 GPU，无需购买和维护硬件。"
   ]
  ],
  "methodsTitle": "选择适合的微调方式。",
  "methodsIntro": "不同模型和目标所需算力不同。请根据数据集、模型规模和显存选择方法。",
  "methods": [
   [
    "LoRA",
    "低秩适配",
    "只训练轻量的适配器层，而非更新全部参数，可显著降低训练资源需求，常用于大语言模型。"
   ],
   [
    "QLoRA",
    "量化 LoRA",
    "将模型量化与 LoRA 结合以降低显存占用，使显存较小的 GPU 也可能完成微调。"
   ],
   [
    "全量",
    "全量微调",
    "更新全部可训练参数，通常需要多得多的显存和算力。"
   ]
  ],
  "weightsKey": "示意图：亮格为训练中的权重，暗格保持冻结，窄格表示量化权重。",
  "methodsNote": "实际 GPU 需求取决于模型架构和规模、量化方式、序列长度、批大小、训练配置和框架。这些方法不可互换，并非每个模型都能适配每块 GPU。",
  "gpuTitle": "适合 AI 微调的强大 GPU。",
  "gpuIntro": "从参数高效实验到更高要求的训练任务。",
  "gpus": [
   [
    "RTX PRO 6000",
    "NVIDIA RTX PRO 6000 Blackwell",
    "96 GB",
    "GDDR7 ECC",
    "大显存专业 GPU，适合高要求工作流、更大模型和显存密集型配置。"
   ],
   [
    "H100",
    "NVIDIA H100",
    "80–94 GB",
    "HBM，因版本而异",
    "面向高要求 AI 与加速计算的数据中心 GPU。"
   ],
   [
    "RTX 5090",
    "NVIDIA RTX 5090",
    "32 GB",
    "GDDR7",
    "适合许多 LoRA 和 QLoRA 任务，视模型与配置而定。"
   ],
   [
    "RTX 4090",
    "NVIDIA RTX 4090",
    "24 GB",
    "GDDR6X",
    "适合中小模型、参数高效微调和实验。"
   ]
  ],
  "gpuNote": "可用性和价格取决于独立提供商当前提供的机器。多 GPU 的显存不会自动合并为共享内存。",
  "toolsTitle": "使用您熟悉的工具。",
  "toolsIntro": "用熟悉的机器学习框架和开发环境搭建工作流。",
  "tools": [
   [
    "Unsloth Studio",
    "用于高效模型微调的环境。"
   ],
   [
    "PyTorch JupyterLab",
    "带 GPU 加速机器学习工具的 Python 笔记本。"
   ],
   [
    "TensorFlow JupyterLab",
    "用于实验和模型开发的熟悉环境。"
   ],
   [
    "自定义环境",
    "部署您自己的 Docker 镜像，配置所需工具和依赖。"
   ]
  ],
  "toolsLink": "查看文档",
  "stepsTitle": "从数据集到微调模型。",
  "steps": [
   [
    "选择 GPU",
    "根据模型、显存需求和训练方法选择。"
   ],
   [
    "部署环境",
    "启动 Unsloth Studio 或 PyTorch JupyterLab，或配置自己的环境。"
   ],
   [
    "训练模型",
    "上传数据集，设置参数并运行训练。"
   ],
   [
    "导出模型",
    "保存模型或适配器，用于您自己的应用。"
   ]
  ],
  "stepsNote": "会话中的文件是临时的。请将数据集、检查点和训练结果保存到您自己的持久化存储中。",
  "cloudTitle": "无需购买 GPU 硬件即可训练。",
  "cloudIntro": "本地训练可能需要昂贵的硬件、电力、散热和维护。租用云 GPU，需要时即可获得不同配置的算力。",
  "cloud": [
   "无需购买即可使用强大 GPU。",
   "多种配置可选。",
   "运行自己的训练环境。",
   "尝试开源机器学习工具。",
   "按使用的资源和时间付费。"
  ],
  "cloudNote": "OctaSpace 是独立提供商算力的市场。可用性、在线时间和性能因提供商而异，不保证训练不中断。",
  "faq": {
   "title": "常见问题。",
   "items": [
    {
     "question": "什么是 AI 微调？",
     "answer": "用额外的训练数据调整预训练模型，使其在特定任务、领域或应用上表现更好。"
    },
    {
     "question": "LoRA 和 QLoRA 有什么区别？",
     "answer": "LoRA 添加可训练的适配器层，并冻结大部分原始权重。QLoRA 在此基础上结合量化，降低训练时的显存占用。"
    },
    {
     "question": "哪款 GPU 最适合大模型微调？",
     "answer": "取决于模型规模、方法、量化和配置。显存越大，通常能承担越高要求的任务。OctaSpace 提供 RTX 4090、RTX 5090、H100 和 RTX PRO 6000，视市场供应而定。"
    },
    {
     "question": "微调需要多少显存？",
     "answer": "没有统一标准。小模型配合量化 LoRA 可在消费级 GPU 上运行，大模型则需要多得多。请查看模型和框架的要求。"
    },
    {
     "question": "可以微调 Llama 模型吗？",
     "answer": "您可以部署支持的训练环境，微调兼容的开源模型。兼容性取决于模型、框架、GPU 和配置。"
    },
    {
     "question": "可以在 OctaSpace 上使用 Unsloth 吗？",
     "answer": "应用列表中包含 Unsloth Studio。请查看当前页面了解支持的配置。"
    },
    {
     "question": "可以使用自己的数据集吗？",
     "answer": "可以，在您部署的环境中使用，受应用的文件处理和存储配置限制。"
    },
    {
     "question": "需要购买 GPU 吗？",
     "answer": "不需要，您向独立提供商租用 GPU 算力。"
    },
    {
     "question": "GPU 一定有货吗？",
     "answer": "不保证。机器由各提供商独立运营，开始任务前请查看当前列表。"
    },
    {
     "question": "AI 微调要花多少钱？",
     "answer": "取决于 GPU 小时价格、训练时长和额外资源。请先查看市场当前价格。"
    }
   ]
  },
  "endTitle": "下一个模型，从合适的 GPU 开始。",
  "endText": "选择硬件，部署环境，让 AI 模型满足您的需求。",
  "endApps": "浏览 OctaSpace 应用",
  "ui": {
   "metaTitle": "云端 GPU 上的 AI 微调 | OctaSpace",
   "metaDescription": "使用强大的云端 GPU 微调开源 AI 模型，在 OctaSpace 的 RTX 5090、RTX 4090、H100 和 RTX PRO 6000 上运行 LoRA 与 QLoRA。",
   "from": "{p}/小时起",
   "payg": "按用量付费",
   "onGpus": "以下 GPU {from}",
   "noSub": "无需订阅",
   "noBuy": "无需购买硬件",
   "start": "适合入门",
   "available": "可用 {n} 个，{p}/小时起"
  }
 },
 "it": {
  "eyebrow": "Potenza GPU per lo sviluppo IA",
  "h1": "Fai il fine-tuning di modelli IA su potenti GPU cloud.",
  "intro": "Adatta modelli open source ai tuoi dati, compiti e applicazioni. Esegui LoRA, QLoRA e altri workflow su GPU on demand. Scegli l’hardware, avvia il tuo ambiente e paga il calcolo che usi.",
  "explore": "Trova la mia GPU",
  "apps": "Esplora le applicazioni IA",
  "why": [
   "I tuoi modelli. I tuoi dati. Il tuo addestramento.",
   "I modelli pre-addestrati sono un’ottima base, ma possono non conoscere termini, contenuti o comportamenti richiesti dalla tua applicazione. Il fine-tuning li adatta con i tuoi dati per compiti specialistici.",
   "Scegli tu modello, dataset, framework e configurazione. OctaSpace fornisce il calcolo."
  ],
  "benefits": [
   [
    "Adatta modelli esistenti",
    "Parti da un modello open source invece di costruire tutto da zero."
   ],
   [
    "Scegli l’hardware",
    "Scegli la GPU in base a modello, metodo e memoria necessaria."
   ],
   [
    "Paghi ciò che usi",
    "Noleggia GPU quando servono, senza comprare né mantenere hardware."
   ]
  ],
  "methodsTitle": "Scegli il metodo di fine-tuning.",
  "methodsIntro": "Modelli e obiettivi richiedono risorse diverse. Scegli in base a dataset, dimensione del modello e memoria GPU.",
  "methods": [
   [
    "LoRA",
    "Adattamento a basso rango",
    "Addestra leggeri strati adattatori invece di tutti i parametri. Riduce molto le risorse necessarie ed è diffuso per i grandi modelli linguistici."
   ],
   [
    "QLoRA",
    "LoRA quantizzato",
    "Unisce quantizzazione e LoRA per ridurre la memoria, rendendo possibile il fine-tuning con meno VRAM."
   ],
   [
    "Completo",
    "Fine-tuning completo",
    "Aggiorna tutti i parametri addestrabili. Può richiedere molta più memoria e calcolo."
   ]
  ],
  "weightsKey": "Illustrazione: le celle chiare vengono addestrate, quelle scure restano congelate. Le celle strette indicano pesi quantizzati.",
  "methodsNote": "I requisiti GPU dipendono da architettura e dimensione del modello, quantizzazione, lunghezza delle sequenze, batch, configurazione e framework. I metodi non sono intercambiabili e non ogni modello entra in ogni GPU.",
  "gpuTitle": "GPU potenti per il fine-tuning.",
  "gpuIntro": "Dagli esperimenti efficienti agli addestramenti più impegnativi.",
  "gpus": [
   [
    "RTX PRO 6000",
    "NVIDIA RTX PRO 6000 Blackwell",
    "96 GB",
    "GDDR7 ECC",
    "GPU professionale con molta memoria per workflow impegnativi e modelli più grandi."
   ],
   [
    "H100",
    "NVIDIA H100",
    "80–94 GB",
    "HBM, secondo la versione",
    "GPU da data center per IA e calcolo accelerato impegnativi."
   ],
   [
    "RTX 5090",
    "NVIDIA RTX 5090",
    "32 GB",
    "GDDR7",
    "Adatta a molti lavori LoRA e QLoRA, secondo modello e configurazione."
   ],
   [
    "RTX 4090",
    "NVIDIA RTX 4090",
    "24 GB",
    "GDDR6X",
    "Per modelli piccoli e medi, fine-tuning efficiente ed esperimenti."
   ]
  ],
  "gpuNote": "Disponibilità e prezzi dipendono dalle macchine offerte da fornitori indipendenti. Con più GPU, la VRAM non si unisce automaticamente.",
  "toolsTitle": "Usa gli strumenti che conosci.",
  "toolsIntro": "Costruisci il workflow con framework e ambienti di sviluppo familiari.",
  "tools": [
   [
    "Unsloth Studio",
    "Un ambiente per un fine-tuning efficiente."
   ],
   [
    "PyTorch JupyterLab",
    "Notebook Python con strumenti di machine learning accelerati da GPU."
   ],
   [
    "TensorFlow JupyterLab",
    "Un ambiente familiare per esperimenti e sviluppo di modelli."
   ],
   [
    "Ambienti personalizzati",
    "Avvia la tua immagine Docker con gli strumenti e le dipendenze necessari."
   ]
  ],
  "toolsLink": "Leggi la documentazione",
  "stepsTitle": "Dal dataset al modello adattato.",
  "steps": [
   [
    "Scegli la GPU",
    "In base a modello, VRAM necessaria e metodo."
   ],
   [
    "Avvia l’ambiente",
    "Usa Unsloth Studio o PyTorch JupyterLab, oppure configura il tuo."
   ],
   [
    "Addestra il modello",
    "Carica il dataset, imposta i parametri ed esegui il lavoro."
   ],
   [
    "Esporta il modello",
    "Salva modello o adattatore e usalo nella tua applicazione."
   ]
  ],
  "stepsNote": "I file della sessione sono temporanei. Salva dataset, checkpoint e risultati in un tuo archivio persistente.",
  "cloudTitle": "Addestra senza comprare GPU.",
  "cloudIntro": "Addestrare in locale può richiedere hardware costoso, energia, raffreddamento e manutenzione. Il noleggio offre altre configurazioni quando serve più capacità.",
  "cloud": [
   "Usa GPU potenti senza acquistarle.",
   "Scegli tra diverse configurazioni.",
   "Esegui i tuoi ambienti di addestramento.",
   "Sperimenta strumenti open source.",
   "Paga risorse e tempo utilizzati."
  ],
  "cloudNote": "OctaSpace è un marketplace di calcolo di fornitori indipendenti. Disponibilità, uptime e prestazioni variano; l’addestramento senza interruzioni non è garantito.",
  "faq": {
   "title": "Domande frequenti.",
   "items": [
    {
     "question": "Cos’è il fine-tuning IA?",
     "answer": "È l’adattamento di un modello pre-addestrato con nuovi dati per migliorarlo su un compito, settore o applicazione."
    },
    {
     "question": "Che differenza c’è tra LoRA e QLoRA?",
     "answer": "LoRA aggiunge strati adattatori addestrabili e congela quasi tutti i pesi originali. QLoRA aggiunge la quantizzazione per usare meno memoria."
    },
    {
     "question": "Qual è la GPU migliore per il fine-tuning di un LLM?",
     "answer": "Dipende da dimensione, metodo, quantizzazione e configurazione. Più VRAM consente lavori più impegnativi. OctaSpace offre RTX 4090, RTX 5090, H100 e RTX PRO 6000, secondo disponibilità."
    },
    {
     "question": "Quanta VRAM serve?",
     "answer": "Non esiste un valore universale. Modelli piccoli con LoRA quantizzato possono stare su GPU consumer; quelli grandi richiedono molto di più. Controlla i requisiti di modello e framework."
    },
    {
     "question": "Posso adattare modelli Llama?",
     "answer": "Puoi avviare un ambiente supportato e adattare modelli aperti compatibili. Dipende da modello, framework, GPU e configurazione."
    },
    {
     "question": "Posso usare Unsloth su OctaSpace?",
     "answer": "Unsloth Studio è tra le applicazioni elencate. Controlla nella scheda le configurazioni supportate."
    },
    {
     "question": "Posso usare il mio dataset?",
     "answer": "Sì, nel tuo ambiente, nei limiti della gestione file e dello storage dell’applicazione."
    },
    {
     "question": "Devo comprare una GPU?",
     "answer": "No. Noleggi calcolo GPU da fornitori indipendenti."
    },
    {
     "question": "La disponibilità è garantita?",
     "answer": "No. Le macchine sono gestite in modo indipendente: controlla le offerte prima di iniziare."
    },
    {
     "question": "Quanto costa il fine-tuning?",
     "answer": "Dipende dal prezzo orario della GPU, dalla durata e da eventuali risorse aggiuntive. Controlla prima i prezzi."
    }
   ]
  },
  "endTitle": "Il tuo prossimo modello parte dalla GPU giusta.",
  "endText": "Scegli l’hardware, avvia l’ambiente e adatta i modelli IA alle tue esigenze.",
  "endApps": "Esplora le applicazioni OctaSpace",
  "ui": {
   "metaTitle": "Fine-tuning IA su GPU cloud | OctaSpace",
   "metaDescription": "Adatta modelli open source su GPU cloud. LoRA e QLoRA con RTX 5090, RTX 4090, H100 e RTX PRO 6000 su OctaSpace.",
   "from": "Da {p}/h",
   "payg": "Paghi a consumo",
   "onGpus": "{from} sulle GPU qui sotto",
   "noSub": "Nessun abbonamento",
   "noBuy": "Nessun hardware da comprare",
   "start": "Un buon punto di partenza",
   "available": "{n} disponibili, da {p}/h"
  }
 },
 "ru": {
  "eyebrow": "GPU-мощности для разработки ИИ",
  "h1": "Дообучайте ИИ-модели на мощных облачных GPU.",
  "intro": "Адаптируйте открытые модели под свои данные, задачи и приложения. Запускайте LoRA, QLoRA и другие сценарии на GPU по запросу. Выберите оборудование, разверните среду и платите за использованные вычисления.",
  "explore": "Подобрать мой GPU",
  "apps": "Посмотреть ИИ-приложения",
  "why": [
   "Ваши модели. Ваши данные. Ваше обучение.",
   "Предобученные модели — сильная основа, но они могут не знать терминов, фактов или поведения, нужных вашему приложению. Дообучение адаптирует модель на ваших данных под специальные задачи.",
   "Модель, датасет, фреймворк и настройки выбираете вы. OctaSpace даёт вычислительные ресурсы."
  ],
  "benefits": [
   [
    "Адаптируйте готовые модели",
    "Начните с открытой модели вместо создания с нуля."
   ],
   [
    "Выбирайте оборудование",
    "Подберите GPU под модель, метод и объём памяти."
   ],
   [
    "Платите за использованное",
    "Арендуйте GPU по необходимости, не покупая и не обслуживая оборудование."
   ]
  ],
  "methodsTitle": "Выберите способ дообучения.",
  "methodsIntro": "Разным моделям и целям нужны разные ресурсы. Выбирайте по датасету, размеру модели и памяти GPU.",
  "methods": [
   [
    "LoRA",
    "Низкоранговая адаптация",
    "Обучает лёгкие адаптерные слои вместо всех параметров. Заметно снижает требования к ресурсам и популярна для больших языковых моделей."
   ],
   [
    "QLoRA",
    "Квантованный LoRA",
    "Сочетает квантование с LoRA и экономит память, позволяя дообучать на GPU с меньшим объёмом VRAM."
   ],
   [
    "Полное",
    "Полное дообучение",
    "Обновляет все обучаемые параметры. Может требовать значительно больше памяти и вычислений."
   ]
  ],
  "weightsKey": "Иллюстрация: яркие ячейки обучаются, тёмные заморожены. Узкие ячейки обозначают квантованные веса.",
  "methodsNote": "Требования к GPU зависят от архитектуры и размера модели, квантования, длины последовательности, размера батча, настроек и фреймворка. Методы не взаимозаменяемы, и не каждая модель помещается на любой GPU.",
  "gpuTitle": "Мощные GPU для дообучения.",
  "gpuIntro": "От экономных экспериментов до требовательных задач обучения.",
  "gpus": [
   [
    "RTX PRO 6000",
    "NVIDIA RTX PRO 6000 Blackwell",
    "96 GB",
    "GDDR7 ECC",
    "Профессиональный GPU с большой памятью для требовательных задач и крупных моделей."
   ],
   [
    "H100",
    "NVIDIA H100",
    "80–94 GB",
    "HBM, зависит от версии",
    "GPU для дата-центров под требовательные ИИ-задачи и ускоренные вычисления."
   ],
   [
    "RTX 5090",
    "NVIDIA RTX 5090",
    "32 GB",
    "GDDR7",
    "Подходит для многих задач LoRA и QLoRA в зависимости от модели и настроек."
   ],
   [
    "RTX 4090",
    "NVIDIA RTX 4090",
    "24 GB",
    "GDDR6X",
    "Для малых и средних моделей, экономного дообучения и экспериментов."
   ]
  ],
  "gpuNote": "Наличие и цены зависят от машин независимых поставщиков. Память нескольких GPU не объединяется автоматически.",
  "toolsTitle": "Используйте знакомые инструменты.",
  "toolsIntro": "Стройте процесс на привычных фреймворках и средах разработки.",
  "tools": [
   [
    "Unsloth Studio",
    "Среда для эффективного дообучения моделей."
   ],
   [
    "PyTorch JupyterLab",
    "Ноутбуки Python с инструментами машинного обучения на GPU."
   ],
   [
    "TensorFlow JupyterLab",
    "Знакомая среда для экспериментов и разработки моделей."
   ],
   [
    "Свои окружения",
    "Разверните собственный Docker-образ с нужными инструментами и зависимостями."
   ]
  ],
  "toolsLink": "Читать документацию",
  "stepsTitle": "От датасета к дообученной модели.",
  "steps": [
   [
    "Выберите GPU",
    "Под модель, потребность в VRAM и метод."
   ],
   [
    "Разверните среду",
    "Запустите Unsloth Studio или PyTorch JupyterLab либо настройте свою."
   ],
   [
    "Обучите модель",
    "Загрузите датасет, задайте параметры и запустите задачу."
   ],
   [
    "Экспортируйте модель",
    "Сохраните модель или адаптер и используйте в своём приложении."
   ]
  ],
  "stepsNote": "Файлы сессии временные. Сохраняйте датасеты, чекпоинты и результаты в собственном постоянном хранилище.",
  "cloudTitle": "Обучайте без покупки своих GPU.",
  "cloudIntro": "Локальное обучение может требовать дорогого оборудования, электричества, охлаждения и обслуживания. Аренда даёт другие конфигурации, когда нужно больше мощности.",
  "cloud": [
   "Мощные GPU без покупки.",
   "Выбор разных конфигураций.",
   "Собственные среды обучения.",
   "Эксперименты с открытыми инструментами.",
   "Оплата за использованные ресурсы и время."
  ],
  "cloudNote": "OctaSpace — маркетплейс вычислений от независимых поставщиков. Доступность, аптайм и производительность различаются; обучение без перерывов не гарантируется.",
  "faq": {
   "title": "Частые вопросы.",
   "items": [
    {
     "question": "Что такое дообучение ИИ?",
     "answer": "Это адаптация предобученной модели на дополнительных данных, чтобы она лучше справлялась с конкретной задачей или областью."
    },
    {
     "question": "Чем отличаются LoRA и QLoRA?",
     "answer": "LoRA добавляет обучаемые адаптерные слои и замораживает большинство весов. QLoRA добавляет квантование, чтобы расходовать меньше памяти."
    },
    {
     "question": "Какой GPU лучше для дообучения LLM?",
     "answer": "Зависит от размера модели, метода, квантования и настроек. Больше VRAM позволяет более тяжёлые задачи. OctaSpace предлагает RTX 4090, RTX 5090, H100 и RTX PRO 6000 при наличии на рынке."
    },
    {
     "question": "Сколько нужно VRAM?",
     "answer": "Единой цифры нет. Небольшие модели с квантованным LoRA помещаются на потребительских GPU, крупным нужно намного больше. Проверьте требования модели и фреймворка."
    },
    {
     "question": "Можно ли дообучать модели Llama?",
     "answer": "Вы можете развернуть поддерживаемую среду и дообучать совместимые открытые модели. Это зависит от модели, фреймворка, GPU и настроек."
    },
    {
     "question": "Можно ли использовать Unsloth на OctaSpace?",
     "answer": "Unsloth Studio есть в списке приложений. Проверьте поддерживаемые конфигурации в его карточке."
    },
    {
     "question": "Можно ли использовать свой датасет?",
     "answer": "Да, в вашей среде, с учётом работы приложения с файлами и хранилищем."
    },
    {
     "question": "Нужно ли покупать GPU?",
     "answer": "Нет. Вы арендуете вычисления у независимых поставщиков."
    },
    {
     "question": "Гарантировано ли наличие GPU?",
     "answer": "Нет. Машины управляются независимо, поэтому проверьте предложения перед запуском."
    },
    {
     "question": "Сколько стоит дообучение?",
     "answer": "Зависит от почасовой цены GPU, длительности и дополнительных ресурсов. Сначала проверьте цены."
    }
   ]
  },
  "endTitle": "Следующая модель начинается с правильного GPU.",
  "endText": "Выберите оборудование, разверните среду и адаптируйте модели под свои задачи.",
  "endApps": "Посмотреть приложения OctaSpace",
  "ui": {
   "metaTitle": "Дообучение ИИ на облачных GPU | OctaSpace",
   "metaDescription": "Дообучайте открытые ИИ-модели на облачных GPU. LoRA и QLoRA на RTX 5090, RTX 4090, H100 и RTX PRO 6000 в OctaSpace.",
   "from": "От {p}/ч",
   "payg": "Оплата по факту",
   "onGpus": "{from} за GPU ниже",
   "noSub": "Без подписки",
   "noBuy": "Не нужно покупать железо",
   "start": "Хорошо для старта",
   "available": "Доступно: {n}, от {p}/ч"
  }
 },
 "uk": {
  "eyebrow": "GPU-потужності для розробки ШІ",
  "h1": "Донавчайте ШІ-моделі на потужних хмарних GPU.",
  "intro": "Адаптуйте відкриті моделі під власні дані, завдання й застосунки. Запускайте LoRA, QLoRA та інші сценарії на GPU за потреби. Оберіть обладнання, розгорніть середовище та платіть за використані обчислення.",
  "explore": "Підібрати мій GPU",
  "apps": "Переглянути ШІ-застосунки",
  "why": [
   "Ваші моделі. Ваші дані. Ваше навчання.",
   "Попередньо навчені моделі — сильна основа, але вони можуть не знати термінів, фактів чи поведінки, потрібних вашому застосунку. Донавчання адаптує модель на ваших даних під спеціальні завдання.",
   "Модель, датасет, фреймворк і налаштування обираєте ви. OctaSpace надає обчислювальні ресурси."
  ],
  "benefits": [
   [
    "Адаптуйте готові моделі",
    "Почніть з відкритої моделі замість створення з нуля."
   ],
   [
    "Обирайте обладнання",
    "Підберіть GPU під модель, метод і обсяг пам’яті."
   ],
   [
    "Платіть за використане",
    "Орендуйте GPU за потреби, не купуючи й не обслуговуючи обладнання."
   ]
  ],
  "methodsTitle": "Оберіть спосіб донавчання.",
  "methodsIntro": "Різним моделям і цілям потрібні різні ресурси. Обирайте за датасетом, розміром моделі та пам’яттю GPU.",
  "methods": [
   [
    "LoRA",
    "Низькорангова адаптація",
    "Навчає легкі адаптерні шари замість усіх параметрів. Помітно знижує потребу в ресурсах і популярна для великих мовних моделей."
   ],
   [
    "QLoRA",
    "Квантований LoRA",
    "Поєднує квантування з LoRA та заощаджує пам’ять, даючи змогу донавчати на GPU з меншим обсягом VRAM."
   ],
   [
    "Повне",
    "Повне донавчання",
    "Оновлює всі навчувані параметри. Може потребувати значно більше пам’яті та обчислень."
   ]
  ],
  "weightsKey": "Ілюстрація: яскраві комірки навчаються, темні заморожені. Вузькі комірки позначають квантовані ваги.",
  "methodsNote": "Вимоги до GPU залежать від архітектури та розміру моделі, квантування, довжини послідовності, розміру батча, налаштувань і фреймворку. Методи не взаємозамінні, і не кожна модель вміщується на будь-який GPU.",
  "gpuTitle": "Потужні GPU для донавчання.",
  "gpuIntro": "Від ощадливих експериментів до вимогливих завдань навчання.",
  "gpus": [
   [
    "RTX PRO 6000",
    "NVIDIA RTX PRO 6000 Blackwell",
    "96 GB",
    "GDDR7 ECC",
    "Професійний GPU з великою пам’яттю для вимогливих завдань і великих моделей."
   ],
   [
    "H100",
    "NVIDIA H100",
    "80–94 GB",
    "HBM, залежно від версії",
    "GPU для дата-центрів під вимогливі ШІ-завдання та прискорені обчислення."
   ],
   [
    "RTX 5090",
    "NVIDIA RTX 5090",
    "32 GB",
    "GDDR7",
    "Підходить для багатьох завдань LoRA і QLoRA залежно від моделі та налаштувань."
   ],
   [
    "RTX 4090",
    "NVIDIA RTX 4090",
    "24 GB",
    "GDDR6X",
    "Для малих і середніх моделей, ощадливого донавчання та експериментів."
   ]
  ],
  "gpuNote": "Наявність і ціни залежать від машин незалежних постачальників. Пам’ять кількох GPU не об’єднується автоматично.",
  "toolsTitle": "Використовуйте знайомі інструменти.",
  "toolsIntro": "Будуйте процес на звичних фреймворках і середовищах розробки.",
  "tools": [
   [
    "Unsloth Studio",
    "Середовище для ефективного донавчання моделей."
   ],
   [
    "PyTorch JupyterLab",
    "Ноутбуки Python з інструментами машинного навчання на GPU."
   ],
   [
    "TensorFlow JupyterLab",
    "Знайоме середовище для експериментів і розробки моделей."
   ],
   [
    "Власні середовища",
    "Розгорніть власний Docker-образ із потрібними інструментами та залежностями."
   ]
  ],
  "toolsLink": "Читати документацію",
  "stepsTitle": "Від датасету до донавченої моделі.",
  "steps": [
   [
    "Оберіть GPU",
    "Під модель, потребу у VRAM і метод."
   ],
   [
    "Розгорніть середовище",
    "Запустіть Unsloth Studio чи PyTorch JupyterLab або налаштуйте власне."
   ],
   [
    "Навчіть модель",
    "Завантажте датасет, задайте параметри та запустіть завдання."
   ],
   [
    "Експортуйте модель",
    "Збережіть модель чи адаптер і використовуйте у своєму застосунку."
   ]
  ],
  "stepsNote": "Файли сесії тимчасові. Зберігайте датасети, чекпоінти та результати у власному постійному сховищі.",
  "cloudTitle": "Навчайте без купівлі власних GPU.",
  "cloudIntro": "Локальне навчання може потребувати дорогого обладнання, електрики, охолодження та обслуговування. Оренда дає інші конфігурації, коли потрібно більше потужності.",
  "cloud": [
   "Потужні GPU без купівлі.",
   "Вибір різних конфігурацій.",
   "Власні середовища навчання.",
   "Експерименти з відкритими інструментами.",
   "Оплата за використані ресурси та час."
  ],
  "cloudNote": "OctaSpace — маркетплейс обчислень від незалежних постачальників. Доступність, аптайм і продуктивність різняться; навчання без перерв не гарантується.",
  "faq": {
   "title": "Поширені запитання.",
   "items": [
    {
     "question": "Що таке донавчання ШІ?",
     "answer": "Це адаптація попередньо навченої моделі на додаткових даних, щоб вона краще виконувала конкретне завдання."
    },
    {
     "question": "Чим відрізняються LoRA і QLoRA?",
     "answer": "LoRA додає навчувані адаптерні шари та заморожує більшість ваг. QLoRA додає квантування, щоб витрачати менше пам’яті."
    },
    {
     "question": "Який GPU найкращий для донавчання LLM?",
     "answer": "Залежить від розміру моделі, методу, квантування та налаштувань. Більше VRAM дає змогу виконувати важчі завдання. OctaSpace пропонує RTX 4090, RTX 5090, H100 і RTX PRO 6000 за наявності на ринку."
    },
    {
     "question": "Скільки потрібно VRAM?",
     "answer": "Єдиної цифри немає. Невеликі моделі з квантованим LoRA вміщуються на споживчих GPU, великим потрібно набагато більше. Перевірте вимоги моделі та фреймворку."
    },
    {
     "question": "Чи можна донавчати моделі Llama?",
     "answer": "Ви можете розгорнути підтримуване середовище та донавчати сумісні відкриті моделі. Це залежить від моделі, фреймворку, GPU та налаштувань."
    },
    {
     "question": "Чи можна використовувати Unsloth на OctaSpace?",
     "answer": "Unsloth Studio є у списку застосунків. Перевірте підтримувані конфігурації в його картці."
    },
    {
     "question": "Чи можна використати власний датасет?",
     "answer": "Так, у вашому середовищі, з урахуванням роботи застосунку з файлами та сховищем."
    },
    {
     "question": "Чи треба купувати GPU?",
     "answer": "Ні. Ви орендуєте обчислення в незалежних постачальників."
    },
    {
     "question": "Чи гарантована наявність GPU?",
     "answer": "Ні. Машинами керують незалежно, тож перевірте пропозиції перед запуском."
    },
    {
     "question": "Скільки коштує донавчання?",
     "answer": "Залежить від погодинної ціни GPU, тривалості та додаткових ресурсів. Спершу перевірте ціни."
    }
   ]
  },
  "endTitle": "Наступна модель починається з правильного GPU.",
  "endText": "Оберіть обладнання, розгорніть середовище та адаптуйте моделі під свої завдання.",
  "endApps": "Переглянути застосунки OctaSpace",
  "ui": {
   "metaTitle": "Донавчання ШІ на хмарних GPU | OctaSpace",
   "metaDescription": "Донавчайте відкриті ШІ-моделі на хмарних GPU. LoRA і QLoRA на RTX 5090, RTX 4090, H100 та RTX PRO 6000 в OctaSpace.",
   "from": "Від {p}/год",
   "payg": "Оплата за фактом",
   "onGpus": "{from} за GPU нижче",
   "noSub": "Без підписки",
   "noBuy": "Не треба купувати обладнання",
   "start": "Добре для старту",
   "available": "Доступно: {n}, від {p}/год"
  }
 }
};

type Translated = keyof typeof copy;

// Languages with a complete translation. Add the others here as they land.
export const finetuneLocales = Object.keys(copy) as Translated[];
export const finetuneCopy = (locale: Locale) => copy[locale as Translated] ?? copy.en;

export const finetunePath = (locale: Locale) =>
  locale in copy ? `${localePath(locale).replace(/\/$/, "")}/ai-fine-tuning` : "/ai-fine-tuning";
