// Every text of the landing page. The other languages (de.ts, it.ts, uk.ts, ru.ts, zh.ts)
// have the same shape (`Dictionary`), so a missing string fails the build.
// "{name}" is a placeholder filled by `format` (lib/i18n).
//
// Facts about billing, payments and hosting come from docs.octa.space
// (Billing, Pricing and billing, Node Installation, Node Security, Overview,
// OctaSpace for AI agents):
// keep them in step with the docs, not with the code.

const en = {
  meta: {
    title: "OctaSpace: Rent GPUs for AI & Rendering, Pay by the Minute",
    description:
      "Rent RTX 4090, RTX 5090 and RTX PRO 6000 GPUs from independent providers worldwide. Docker containers or VMs, 50+ ready-made AI apps, live prices, no subscriptions.",
  },
  nav: {
    gpuPrices: "GPU Prices",
    earn: "Earn with your GPU",
    render: "OctaRender",
    docs: "Docs",
    blog: "Blog",
    getStarted: "Get Started",
    console: "OctaSpace Console",
    menu: "Toggle navigation menu",
  },
  hero: {
    title: "Rent GPUs for AI and rendering. Pay by the minute.",
    description:
      "Docker containers or VMs with GPU passthrough, 50+ ready-made AI apps and SSH access, on GPUs from independent providers worldwide. No subscriptions.",
    offer: "{model} from ${price}/hr",
    online: "{gpus} GPUs online in {countries} countries",
    rent: "Rent a GPU",
    earn: "Earn with your GPU",
    screenshots: {
      vpn: "OctaVPN marketplace screenshot",
      nodes: "OctaSpace node marketplace screenshot",
      apps: "OctaSpace application marketplace screenshot",
    },
  },
  stats: {
    title: "The Scale You Need. Ready When You Need It.",
    description:
      "From AI model training to complex simulations, thousands of users trust our decentralized compute infrastructure to provide the power they need. Our robust and growing system ensures you always have access to a massive pool of global compute resources.",
    gpus: { label: "Total GPUs:", description: "Online in the network" },
    sessions: {
      label: "Sessions launched:",
      description: "{count} in the last 24 hours",
    },
    running: {
      label: "Running now:",
      description: "Active sessions",
    },
    tokens: {
      label: "AI tokens served:",
      description: "By models on OctaSpace",
    },
    tflops: {
      label: "Raw Power Unleashed",
      description: "Global TFLOPS on Demand",
    },
    countries: { label: "Global Reach", description: "Countries" },
    frames: { label: "Frames Rendered", description: "By OctaRender" },
    cores: { label: "CPU Cores", description: "Online in the network" },
    memory: { label: "Memory", description: "RAM across all nodes" },
    disk: { label: "Storage", description: "Disk space across all nodes" },
    fallback: {
      gpus: {
        value: "Global",
        label: "GPU network:",
        description: "Available for AI, rendering, and cloud workloads",
      },
      nodes: {
        value: "P2P",
        label: "Node marketplace:",
        description: "Providers offering compute power directly",
      },
      access: {
        value: "Pay as you go",
        label: "Access model:",
        description: "No subscriptions required",
      },
      power: {
        value: "On demand",
        label: "Raw Power Unleashed",
        description: "Global GPU compute when your workload needs it",
      },
      reach: {
        value: "Worldwide",
        label: "Global Reach",
        description: "Decentralized compute locations",
      },
      frames: {
        value: "Distributed",
        label: "Frames Rendered",
        description: "Rendering across the global network",
      },
    },
  },
  platform: {
    title: "Your All-in-One Decentralized Platform.",
    description:
      "Gain instant access to a full range of decentralized services, giving you the power to run AI, create renders, play games, and more, all from a single platform.",
    marketplace: {
      title: "A New Kind of Marketplace.",
      description:
        "Everyone should have access to powerful computing. Our open marketplace fosters innovation and levels the playing field, making high-performance resources available to anyone, anywhere.",
    },
    apps: {
      title: "Launch Anything. Instantly.",
      description:
        "Go from selection to execution in a single click. Our marketplace provides pre-configured applications for AI, machine learning, and more, so you can skip manual setup and get straight to work.",
    },
    containers: {
      title: "Containers & VMs, Your Choice",
      description:
        "Our platform empowers you to deploy any way you want. Launch pre-configured Docker containers with a single click for a quick start, or spin up a fully virtualized environment with GPU-passthrough for total control. Access your environment via traditional SSH or our convenient WebSSH, giving you the flexibility to work how you want.",
    },
    render: {
      title: "Rendering built to scale",
      description:
        "Looking to render? OctaRender is one of the most advanced and flexible platforms currently on the market. It's a cutting-edge distributed rendering platform that delivers lightning-fast renders with simplicity in mind. By leveraging our global network of nodes, OctaRender offers unmatched performance and multi-render engine support, making it an ideal solution for artists and creators.",
    },
    vpn: {
      title: "OctaVPN. True Privacy, No Subscriptions.",
      description:
        "OctaVPN is a decentralized VPN service that offers true online freedom, security, and privacy. We provide multi-platform apps for desktop, mobile, and browser extensions, allowing you to secure all your devices simultaneously. With our flexible pay-as-you-go model, you only pay for what you use, without the commitment of a subscription.",
    },
    p2p: {
      title: "The P2P Principle. Fair & Direct.",
      description:
        "Our platform is built on a simple principle: connecting hardware providers directly with users, cutting out the middleman and creating a fair, efficient ecosystem. This decentralized approach allows providers to set competitive prices while users get direct access to a vast pool of global compute resources at a fraction of the cost.",
    },
  },
  boundaries: {
    title: "Boundaries? We break them.",
    description: "Uncompromising capability beyond the cloud you know.",
  },
  videoFallback: "Your browser does not support the video tag.",
  workflow: {
    title: "From Click to Compute.",
    description:
      "The compute power you need, delivered instantly through an intuitive workflow.",
    choose: {
      title: "Choose your application",
      description:
        "Discover ready to run applications for every workload from a wide range of categories.",
      alt: "OctaSpace marketplace application selection screenshot",
    },
    select: {
      title: "Select your node",
      description:
        "Filter nodes by your needs and budget, then choose the perfect compute to power your workload.",
      alt: "OctaSpace compute node selection screenshot",
    },
    deploy: {
      title: "Configure and deploy",
      description: "Customize your settings and deploy with a single click.",
      alt: "OctaSpace deployment configuration screenshot",
    },
  },
  agents: {
    title: "Let your AI agent rent the GPU",
    description:
      "Connect your agent to OctaSpace once, over MCP, then ask in plain words. It finds a machine, runs the job over SSH, brings the results back and stops the machine.",
    points: [
      {
        title: "Describe the result",
        description:
          "Transcribe recordings, fine-tune a model, run CUDA tests. The agent does the renting, the setup and the cleaning up.",
      },
      {
        title: "Every rental has limits",
        description:
          "A price per hour, a time and a total cost. A forgotten machine stops by itself, even if your laptop is asleep.",
      },
      {
        title: "Nothing to install",
        description:
          "Add one address and your API key to your agent's settings. It takes about five minutes.",
      },
    ],
    worksWith: "Works with",
    connect: "Connect your agent",
    prompts: "Example prompts",
    example: {
      prompt: "Transcribe ./recordings on a rented GPU. Spend at most $1.",
      found: "RTX 4090, 24 GB, Germany, $0.47 an hour",
      rented: "Limits: 60 minutes, $1",
      work: "Copies the recordings over SSH, runs Whisper, copies the transcripts back",
      stopped: "The machine is stopped",
      done: "Done: 12 recordings, 12 transcripts. The machine ran for 25 minutes and cost $0.21.",
      note: "An example. Prices depend on the machine.",
    },
  },
  features: {
    title: "OctaSpace Marketplace Features for AI, GPU & Cloud Computing",
    items: [
      {
        title: "Launch-Ready Apps",
        description:
          "Access over 50 pre-configured AI training, image generation, video generation, and cloud computing applications, ready to deploy in minutes.",
      },
      {
        title: "Dockerized Instances",
        description:
          "Our platform offers unparalleled flexibility, allowing you to launch Docker containers from DockerHub and HuggingFace for any computing task.",
      },
      {
        title: "Custom App Integration",
        description:
          "Easily integrate, create, and launch your own custom applications directly in our marketplace.",
      },
      {
        title: "Global Node Network",
        description:
          "Scale your projects globally by running AI models on GPU nodes located around the world.",
      },
      {
        title: "Simplified Management",
        description:
          "The OctaSpace Console provides comprehensive account management, from extensive billing to managing node providers and identifying issues.",
      },
      {
        title: "Logging & Monitoring",
        description:
          "Get detailed insights with advanced container logs and app logs for effective monitoring.",
      },
      {
        title: "Extensive node support",
        description:
          "Our marketplace offers a diverse selection of compute nodes with automated filtering, including options with GPU passthrough for direct virtual machine (VM) use cases.",
      },
      {
        title: "Multi-Architecture Support",
        description:
          "Our platform is built for flexibility, supporting various CPU and GPU architectures, including Nvidia, Intel, and AMD. You can choose CPU-only nodes or nodes with a mix of architectures to fit your specific needs.",
      },
    ],
  },
  pricing: {
    title: "GPU rental plans for all workloads",
    description:
      "Choose from the latest NVIDIA and AMD GPUs with live hourly pricing.",
    available: "{count} available",
    from: "From",
    perHour: "per hour",
    rent: "Rent now",
    details: "Prices & history",
    more: "All GPU prices, availability and history",
  },
  host: {
    title: "Earn with your GPU",
    description:
      "Rent out your idle GPUs to people who need them. You set the prices, renters pay by the hour, and you keep 85% of what they pay.",
    steps: [
      {
        title: "Install with one command",
        description:
          "Create an enrollment key in the console (Hosting → Add a node) and run the installer. Ubuntu 22.04 to 26.04, HiveOS and WSL are supported.",
      },
      {
        title: "Set your prices",
        description:
          "Choose the services and prices your node offers. It runs its checks and benchmarks and goes on the marketplace by itself.",
      },
      {
        title: "Get paid for every rental",
        description:
          "Renters pay for every hour of a session. The platform keeps a 15% fee, the remaining 85% is yours.",
      },
    ],
    earningsTitle: "What a rented GPU earns",
    perDay: "${amount} a day",
    earningsNote:
      "Per day of rental, at the median price renters paid over the last 30 days, after the 15% platform fee and before electricity. Your income depends on how often your GPU is rented.",
    calculator: "Estimate your earnings",
    guide: "Installation guide",
  },
  render: {
    title: "Your Animations, Made Instant.",
    description:
      "OctaRender is a cutting edge distributed rendering platform that gives artists and creators unparalleled speed and efficiency. Leverage our global network of nodes to render complex 3D scenes in a fraction of the time, all with simplicity in mind.",
    more: "Learn more about OctaRender",
  },
  vpn: {
    title: "Total Freedom. Anywhere.",
    description:
      "Your privacy is a priority. Our decentralized VPN provides a new level of security for all your devices. Go from mobile to desktop with seamless access, securing your connection with a flexible pay as you go model.",
    imageAlt: "OctaVPN mobile app screenshot",
  },
  
faq: {
  title: "Frequently asked questions",
  items: [
    {
      question: "How do I pay?",
      answer:
        "Add funds to your OctaSpace balance using USDC on the Base network. The minimum deposit is 5 USDC. There are no subscriptions or fixed commitments: you pay for the resources you use while your sessions are running.",
    },
    {
      question: "How is usage billed?",
      answer:
        "Each node owner sets an hourly rental price. Compute usage is charged continuously while your session is running, with your balance updated approximately once per minute. Storage is billed per GB per hour, and network traffic per GB. Downloading container images and initial session setup are not billed. Some node owners may require a minimum rental period of up to 60 minutes.",
    },
    {
      question: "Can I withdraw my unused balance?",
      answer:
        "Deposited funds are added to your OctaSpace service balance and can be used for future rentals. They cannot be withdrawn, refunded or transferred. Please deposit only the amount you intend to use.",
    },
    {
      question: "What can I run?",
      answer:
        "Run almost any workload using Docker images from Docker Hub or Hugging Face, or choose from more than 50 ready-made applications. Nodes with GPU passthrough can also run full virtual machines. Connect to your machines using SSH or WebSSH directly in your browser.",
    },
    {
      question: "Whose hardware runs my workload?",
      answer:
        "OctaSpace connects you to GPUs and CPUs operated by independent hardware providers around the world. Your workloads run in isolated containers or virtual machines, depending on the node configuration. Because hardware is operated by third parties, we recommend avoiding storing sensitive credentials or unencrypted confidential data in your workloads.",
    },
    {
      question: "Can I rent multiple GPUs or machines at once?",
      answer:
        "Yes. You can rent multiple GPU and CPU nodes simultaneously, allowing you to distribute workloads across machines and scale your computing capacity as needed. Each machine can be configured and managed independently.",
    },
    {
      question: "Where are the machines located?",
      answer:
        "OctaSpace connects you to independent hardware providers in different locations around the world. You can browse available machines, compare their specifications and pricing, and choose the hardware that best fits your requirements. Availability depends on providers currently online.",
    },
    {
      question: "Can I access my rented machine remotely?",
      answer:
        "Yes. Connect to your machine using SSH or WebSSH directly through your browser. You can also expose application ports to access services running inside your workload.",
    },
    {
      question: "Is there an API?",
      answer:
        "Yes. Everything you can do in the console is available through the REST API, CLI, and Go and JavaScript SDKs. This makes it easy to automate rentals, manage workloads and integrate OctaSpace into your own applications. See the documentation for details.",
    },
    {
      question: "Can an AI agent rent GPUs for me?",
      answer:
        "Yes. Connect the OctaSpace MCP server to Claude Code, Codex, opencode, Cursor or another MCP-compatible agent using your API key. Your agent can search for machines, create rentals, extend sessions and stop them. Rental time and cost limits help prevent unexpected spending, but you should always keep your API key secure and maintain enough balance for the usage you authorize.",
    },
    {
      question: "How do I offer my own GPUs?",
      answer:
        "Create an enrollment key in the console under Hosting → Add a node, then run the one-line installer on your machine. Recommended hardware includes at least 8 CPU cores, 32 GB RAM, 500 GB of free disk space and an NVIDIA RTX 30-series GPU or newer. You set your own rental prices and receive 85% of the revenue generated by your hardware.",
    },
  ],
},

  cta: {
    title: "Ready to Revolutionize Your Computing?",
    start: "Get Started",
    docs: "View documentation",
    earn: "Earn with your GPU",
  },
  footer: {
    product: "Product",
    compute: "Compute Marketplace",
    gpuPrices: "GPU Prices",
    earn: "Earn with your GPU",
    vpn: "VPN",
    render: "OctaRender",
    agents: "AI Agents (MCP)",
    resources: "Resources",
    docs: "Documentation",
    developers: "API, CLI & SDKs",
    blog: "Blog",
    support: "Support",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie settings",
    language: "Language",
    rights: "All rights reserved.",
  },
  consent: {
    label: "Cookie consent",
    text: "We use Google Analytics cookies to learn which pages help our visitors, only if you agree. See our",
    privacy: "Privacy Policy",
    reject: "Reject",
    accept: "Accept",
  },
};

export type Dictionary = typeof en;
export default en;
