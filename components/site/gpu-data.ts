import type { GpuInfo } from "@/components/site/gpu-page";

export const gpuData: Record<string, GpuInfo> = {
"rtx-pro-6000": {
  name: "RTX PRO 6000",
  match: "RTX PRO 6000",
  intro:
    "NVIDIA’s Blackwell workstation and server GPU with 96 GB of memory, rented from independent providers and billed by the minute.",
  stats: [
    ["96 GB", "GDDR7 ECC memory"],
    ["24,064", "CUDA cores"],
    ["Up to 1,792 GB/s", "memory bandwidth"],
    ["By the minute", "rental billing"],
  ],
  usesTitle: "What 96 GB is good for",
  closing: "96 GB, when you need it",
  columns: ["Workstation", "Max-Q Workstation", "Server"],
  specs: [
    ["Memory", "96 GB GDDR7 ECC", "96 GB GDDR7 ECC", "96 GB GDDR7 ECC"],
    ["Architecture", "Blackwell", "Blackwell", "Blackwell"],
    ["CUDA cores", "24,064", "24,064", "24,064"],
    ["Tensor cores", "752", "752", "752"],
    ["RT cores", "188", "188", "188"],
    ["Memory bus", "512-bit", "512-bit", "512-bit"],
    ["Interface", "PCIe 5.0 x16", "PCIe 5.0 x16", "PCIe 5.0 x16"],
    ["Memory bandwidth", "1,792 GB/s", "1,792 GB/s", "1,597 GB/s"],
    ["Max power", "600 W", "300 W", "Up to 600 W"],
  ],
  uses: [
    ["Large language models", "Room for larger models or longer context on one card. What fits depends on quantization, context length and your software."],
    ["Fine-tuning", "More memory for bigger batches and adapter training before you need to split work across GPUs."],
    ["Rendering and 3D", "Heavy scenes, large textures and high-resolution video work that outgrow 24 or 32 GB cards."],
  ],
  compare: [
    ["RTX PRO 6000", "RTX PRO 6000", "96 GB GDDR7", "Up to 1,792 GB/s", "24,064"],
    ["RTX 5090", "RTX 5090", "32 GB GDDR7", "1,792 GB/s", "21,760"],
    ["RTX 4090", "RTX 4090", "24 GB GDDR6X", "1,008 GB/s", "16,384"],
  ],
  memory: 96,
  model3d: "/pro_graphics_card.glb",
  models: [
    ["8B parameters", 8],
    ["32B parameters", 32],
    ["70B parameters", 70],
  ],
  faq: {
    title: "RTX PRO 6000 questions",
    items: [
      { question: "Can an RTX PRO 6000 run a 70B model?", answer: "The weights of a 70B model take about 70 GB at 8-bit or 35 GB at 4-bit, so they fit in 96 GB. At 16-bit they need about 140 GB, which takes more than one card." },
      { question: "Should I rent an RTX PRO 6000 or an RTX 5090?", answer: "Choose by memory. If your model and context fit in 32 GB, a 5090 is usually the cheaper option. The RTX PRO 6000 is for work that needs up to 96 GB on one GPU." },
      { question: "How is an RTX PRO 6000 rental billed?", answer: "By the minute, at the rate set by the node you pick. Disk and traffic are charged separately." },
      { question: "How much does it cost to rent an RTX PRO 6000?", answer: "Each provider sets the price. The live table on this page shows current offers per GPU-hour; disk and traffic are charged separately." },
      { question: "Is this the same card as the RTX 6000 Ada or RTX A6000?", answer: "No. Those are earlier generations with 48 GB of memory. The RTX PRO 6000 is Blackwell with 96 GB." },
      { question: "Which edition should I choose?", answer: "All three have 96 GB and 24,064 CUDA cores. They differ mainly in power limit, cooling and, for the Server Edition, memory bandwidth." },
      { question: "Can I stop a rental whenever I want?", answer: "You can stop a session from the console. Some nodes have a minimum rental time, so check it before you deploy." },
    ],
  },
},
"h100": {
  name: "H100",
  match: "H100",
  intro:
    "NVIDIA’s Hopper data center GPU for training and serving AI models, rented from independent providers and billed by the minute.",
  stats: [
    ["80–94 GB", "memory, by edition"],
    ["Up to 16,896", "CUDA cores"],
    ["Up to 3.9 TB/s", "memory bandwidth"],
    ["By the minute", "rental billing"],
  ],
  usesTitle: "What the H100 is good for",
  closing: "H100 power, by the minute",
  columns: ["SXM", "PCIe", "NVL"],
  specs: [
    ["Memory", "80 GB HBM3", "80 GB HBM2e", "94 GB HBM3"],
    ["Architecture", "Hopper", "Hopper", "Hopper"],
    ["CUDA cores", "16,896", "14,592", "16,896"],
    ["Tensor cores", "528", "456", "528"],
    ["Memory bus", "5120-bit", "5120-bit", "6016-bit"],
    ["Interface", "SXM5", "PCIe 5.0 x16", "PCIe 5.0 x16"],
    ["Memory bandwidth", "3.35 TB/s", "2 TB/s", "3.9 TB/s"],
    ["Max power", "700 W", "350 W", "400 W"],
  ],
  uses: [
    ["Training", "High memory bandwidth and Tensor Cores with FP8 support for training and large fine-tuning runs."],
    ["Inference", "Serve language models with room for context. Throughput depends on the model, precision and your software."],
    ["Scientific computing", "Strong double-precision performance for simulation and research workloads."],
  ],
  compare: [
    ["H100", "H100", "80–94 GB", "Up to 3.9 TB/s", "Up to 16,896"],
    ["H200", "H200", "141 GB HBM3e", "4.8 TB/s", "16,896"],
    ["RTX PRO 6000", "RTX PRO 6000", "96 GB GDDR7", "Up to 1,792 GB/s", "24,064"],
    ["RTX 4090", "RTX 4090", "24 GB GDDR6X", "1,008 GB/s", "16,384"],
  ],
  memory: 80,
  model3d: "/h100.glb",
  modelCredit: { title: "GPU", author: "SCAYLE", source: "https://sketchfab.com/3d-models/gpu-a18beb963ad1434db56bad6d911daedb" },
  models: [
    ["8B parameters", 8],
    ["32B parameters", 32],
    ["70B parameters", 70],
  ],
  faq: {
    title: "H100 questions",
    items: [
      { question: "Can an H100 run a 70B model?", answer: "The weights take about 70 GB at 8-bit or 35 GB at 4-bit, so they fit in 80 GB, with little headroom at 8-bit. At 16-bit they need about 140 GB, which takes more than one card." },
      { question: "What is the difference between SXM, PCIe and NVL?", answer: "SXM has the highest power limit and sits on a dedicated server board. PCIe is a standard add-in card with fewer cores and less bandwidth. NVL is a PCIe card with 94 GB of memory." },
      { question: "How much does it cost to rent an H100?", answer: "Each provider sets the price. This page shows current offers per GPU-hour when H100 nodes are listed. Disk and traffic are charged separately." },
      { question: "How is an H100 rental billed?", answer: "By the minute, at the rate set by the node you pick." },
      { question: "Can I stop a rental whenever I want?", answer: "You can stop a session from the console. Some nodes have a minimum rental time, so check it before you deploy." },
    ],
  },
},
"rtx-5090": {
  "name": "RTX 5090",
  "match": "RTX 5090",
  "intro": "NVIDIA’s Blackwell GeForce flagship with 32 GB of memory, rented from independent providers and billed by the minute.",
  "stats": [
    [
      "32 GB",
      "GDDR7 memory"
    ],
    [
      "21,760",
      "CUDA cores"
    ],
    [
      "1,792 GB/s",
      "memory bandwidth"
    ],
    [
      "By the minute",
      "rental billing"
    ]
  ],
  "usesTitle": "What the RTX 5090 is good for",
  "closing": "RTX 5090, by the minute",
  "columns": [
    "RTX 5090"
  ],
  "specs": [
    [
      "Memory",
      "32 GB GDDR7"
    ],
    [
      "Architecture",
      "Blackwell"
    ],
    [
      "CUDA cores",
      "21,760"
    ],
    [
      "Tensor cores",
      "680"
    ],
    [
      "RT cores",
      "170"
    ],
    [
      "Memory bus",
      "512-bit"
    ],
    [
      "Interface",
      "PCIe 5.0 x16"
    ],
    [
      "Memory bandwidth",
      "1,792 GB/s"
    ],
    [
      "Max power",
      "575 W"
    ]
  ],
  "uses": [
    [
      "Language models",
      "Run small and mid-size models. What fits depends on quantization, context length and your software."
    ],
    [
      "Image and video generation",
      "Extra memory and bandwidth for larger images, batches and video workflows."
    ],
    [
      "Rendering and 3D",
      "GPU rendering for scenes that fit within 32 GB."
    ]
  ],
  "compare": [
    [
      "RTX 5090",
      "RTX 5090",
      "32 GB GDDR7",
      "1,792 GB/s",
      "21,760"
    ],
    [
      "RTX 4090",
      "RTX 4090",
      "24 GB GDDR6X",
      "1,008 GB/s",
      "16,384"
    ],
    [
      "RTX 3090",
      "RTX 3090",
      "24 GB GDDR6X",
      "936 GB/s",
      "10,496"
    ],
    [
      "RTX PRO 6000",
      "RTX PRO 6000",
      "96 GB GDDR7",
      "Up to 1,792 GB/s",
      "24,064"
    ]
  ],
  "memory": 32,
  "models": [
    [
      "8B parameters",
      8
    ],
    [
      "32B parameters",
      32
    ],
    [
      "70B parameters",
      70
    ]
  ],
  "faq": {
    "title": "RTX 5090 questions",
    "items": [
      {
        "question": "Can an RTX 5090 run a 70B model?",
        "answer": "Not on one card at 16-bit, 8-bit or 4-bit: even the 4-bit weights take about 35 GB, more than its 32 GB."
      },
      {
        "question": "Should I rent an RTX 5090 or an RTX 4090?",
        "answer": "The 5090 has 8 GB more memory and much higher bandwidth. If your work fits in 24 GB and cost matters most, compare the live 4090 price."
      },
      {
        "question": "How much does it cost to rent an RTX 5090?",
        "answer": "Each provider sets the price. The live table on this page shows current offers per GPU-hour; disk and traffic are charged separately."
      },
      {
        "question": "How is an RTX 5090 rental billed?",
        "answer": "By the minute, at the rate set by the node you pick."
      },
      {
        "question": "Can I stop a rental whenever I want?",
        "answer": "You can stop a session from the console. Some nodes have a minimum rental time, so check it before you deploy."
      }
    ]
  }
},
"rtx-4090": {
  "name": "RTX 4090",
  "match": "RTX 4090",
  "intro": "NVIDIA’s Ada Lovelace GeForce GPU with 24 GB of memory, rented from independent providers and billed by the minute.",
  "stats": [
    [
      "24 GB",
      "GDDR6X memory"
    ],
    [
      "16,384",
      "CUDA cores"
    ],
    [
      "1,008 GB/s",
      "memory bandwidth"
    ],
    [
      "By the minute",
      "rental billing"
    ]
  ],
  "usesTitle": "What the RTX 4090 is good for",
  "closing": "RTX 4090, by the minute",
  "columns": [
    "RTX 4090"
  ],
  "specs": [
    [
      "Memory",
      "24 GB GDDR6X"
    ],
    [
      "Architecture",
      "Ada Lovelace"
    ],
    [
      "CUDA cores",
      "16,384"
    ],
    [
      "Tensor cores",
      "512"
    ],
    [
      "RT cores",
      "128"
    ],
    [
      "Memory bus",
      "384-bit"
    ],
    [
      "Interface",
      "PCIe 4.0 x16"
    ],
    [
      "Memory bandwidth",
      "1,008 GB/s"
    ],
    [
      "Max power",
      "450 W"
    ]
  ],
  "uses": [
    [
      "Language models",
      "Run smaller models, or larger ones with quantization if the weights and context fit."
    ],
    [
      "Image generation",
      "A common choice for image generation and adapter training."
    ],
    [
      "Rendering and 3D",
      "GPU rendering for scenes that fit within 24 GB."
    ]
  ],
  "compare": [
    [
      "RTX 4090",
      "RTX 4090",
      "24 GB GDDR6X",
      "1,008 GB/s",
      "16,384"
    ],
    [
      "RTX 5090",
      "RTX 5090",
      "32 GB GDDR7",
      "1,792 GB/s",
      "21,760"
    ],
    [
      "RTX 3090",
      "RTX 3090",
      "24 GB GDDR6X",
      "936 GB/s",
      "10,496"
    ],
    [
      "RTX PRO 6000",
      "RTX PRO 6000",
      "96 GB GDDR7",
      "Up to 1,792 GB/s",
      "24,064"
    ]
  ],
  "memory": 24,
  "models": [
    [
      "8B parameters",
      8
    ],
    [
      "32B parameters",
      32
    ],
    [
      "70B parameters",
      70
    ]
  ],
  "faq": {
    "title": "RTX 4090 questions",
    "items": [
      {
        "question": "Can an RTX 4090 run a 32B model?",
        "answer": "At 4-bit the weights take about 16 GB, so they fit. At 8-bit they need about 32 GB, more than one card holds."
      },
      {
        "question": "Should I rent an RTX 4090 or an RTX 5090?",
        "answer": "Choose the 4090 if your work fits in 24 GB and it is cheaper on the day. The 5090 adds 8 GB of memory and more bandwidth."
      },
      {
        "question": "How much does it cost to rent an RTX 4090?",
        "answer": "Each provider sets the price. The live table on this page shows current offers per GPU-hour; disk and traffic are charged separately."
      },
      {
        "question": "How is an RTX 4090 rental billed?",
        "answer": "By the minute, at the rate set by the node you pick."
      },
      {
        "question": "Can I stop a rental whenever I want?",
        "answer": "You can stop a session from the console. Some nodes have a minimum rental time, so check it before you deploy."
      }
    ]
  }
},
};
