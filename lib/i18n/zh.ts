import type { Dictionary } from "./en";

// Simplified Chinese. The terms are the console's (cube docs/LOCALIZATION.md):
// 您, node 节点, session 会话, rent 租用, top up 充值, marketplace 资源市场, a space
// between Han and Latin words or numbers.
const zh: Dictionary = {
  meta: {
    title: "OctaSpace：租用 GPU，用于 AI 与渲染，按分钟计费",
    description:
      "从全球独立提供方租用 RTX 4090、RTX 5090 和 RTX PRO 6000 GPU。支持 Docker 容器或虚拟机，50 多款现成 AI 应用，实时价格，无需订阅。",
  },
  nav: {
    gpuPrices: "GPU 价格",
    earn: "用 GPU 赚取收益",
    render: "OctaRender",
    docs: "文档",
    blog: "博客",
    getStarted: "开始使用",
    console: "OctaSpace 控制台",
    menu: "打开或关闭导航菜单",
  },
  hero: {
    title: "租用 GPU，用于 AI 与渲染。按分钟计费。",
    description:
      "Docker 容器或 GPU 直通虚拟机，50 多款现成 AI 应用，支持 SSH 访问，GPU 来自全球独立提供方。无需订阅。",
    offer: "{model} 低至 ${price}/小时",
    online: "{countries} 个国家的 {gpus} 个 GPU 在线",
    rent: "租用 GPU",
    earn: "用 GPU 赚取收益",
    screenshots: {
      vpn: "OctaVPN 资源市场截图",
      nodes: "OctaSpace 节点市场截图",
      apps: "OctaSpace 应用市场截图",
    },
  },
  stats: {
    title: "所需算力，随时就绪。",
    description:
      "从 AI 模型训练到复杂仿真，成千上万的用户信赖我们的去中心化计算基础设施。网络稳健且持续扩展，让您随时都能使用庞大的全球算力资源。",
    gpus: { label: "GPU 总数：", description: "网络在线" },
    sessions: {
      label: "已启动会话：",
      description: "过去 24 小时 {count} 个",
    },
    running: {
      label: "正在运行：",
      description: "活跃会话",
    },
    tokens: {
      label: "已处理 AI Token：",
      description: "由 OctaSpace 上的模型处理",
    },
    tflops: {
      label: "强劲算力",
      description: "全球按需 TFLOPS",
    },
    countries: { label: "覆盖全球", description: "个国家" },
    frames: { label: "已渲染帧数", description: "由 OctaRender 完成" },
    cores: { label: "CPU 核心", description: "网络在线" },
    memory: { label: "内存", description: "所有节点的内存总量" },
    disk: { label: "存储", description: "所有节点的磁盘空间" },
    fallback: {
      gpus: {
        value: "全球",
        label: "GPU 网络：",
        description: "可用于 AI、渲染和云端任务",
      },
      nodes: {
        value: "P2P",
        label: "节点市场：",
        description: "提供方直接提供算力",
      },
      access: {
        value: "按量付费",
        label: "使用方式：",
        description: "无需订阅",
      },
      power: {
        value: "按需使用",
        label: "强劲算力",
        description: "任务需要时，随时调用全球 GPU",
      },
      reach: {
        value: "全球",
        label: "覆盖全球",
        description: "去中心化的计算节点",
      },
      frames: {
        value: "分布式",
        label: "已渲染帧数",
        description: "在全球网络上渲染",
      },
    },
  },
  platform: {
    title: "一站式去中心化平台。",
    description:
      "即刻使用一整套去中心化服务：运行 AI、渲染、玩游戏等，全部在同一个平台完成。",
    marketplace: {
      title: "全新的资源市场。",
      description:
        "每个人都应能用上强大的算力。我们的开放市场鼓励创新、促进公平，让任何人在任何地方都能获得高性能资源。",
    },
    apps: {
      title: "想运行什么，立即启动。",
      description:
        "从选择到运行，只需一次点击。资源市场提供预先配置好的 AI、机器学习等应用，省去手动设置，直接开始工作。",
    },
    containers: {
      title: "容器或虚拟机，由您选择",
      description:
        "按您喜欢的方式部署。一键启动预先配置的 Docker 容器，快速上手；或启动支持 GPU 直通的完整虚拟化环境，全面掌控。您可以通过传统 SSH 或便捷的 WebSSH 访问环境。",
    },
    render: {
      title: "为规模而生的渲染",
      description:
        "需要渲染？OctaRender 是先进而灵活的分布式渲染平台，速度快，操作简单。它依托我们的全球节点网络，性能出色，并支持多种渲染引擎，是艺术家和创作者的理想选择。",
    },
    vpn: {
      title: "OctaVPN：真正的隐私，无需订阅。",
      description:
        "OctaVPN 是去中心化的 VPN 服务，带来自由、安全与隐私。我们提供桌面端、移动端应用和浏览器扩展，可同时保护您的所有设备。按量付费，用多少付多少，无需订阅。",
    },
    p2p: {
      title: "P2P 原则：公平、直接。",
      description:
        "我们的平台基于一个简单的原则：让硬件提供方与用户直接对接，省去中间商，建立公平高效的生态。提供方可以设定有竞争力的价格，用户则能以低得多的成本直接使用庞大的全球算力资源。",
    },
  },
  boundaries: {
    title: "界限？由我们打破。",
    description: "超越您所熟悉的云，能力毫不妥协。",
  },
  videoFallback: "您的浏览器不支持 video 标签。",
  workflow: {
    title: "从点击到计算。",
    description: "流程直观，所需算力即刻到位。",
    choose: {
      title: "选择应用",
      description: "多种类别的现成应用，适合各类任务。",
      alt: "在 OctaSpace 资源市场中选择应用的截图",
    },
    select: {
      title: "选择节点",
      description: "按需求和预算筛选节点，为您的任务选出合适的算力。",
      alt: "在 OctaSpace 中选择计算节点的截图",
    },
    deploy: {
      title: "配置并部署",
      description: "调整设置，一键部署。",
      alt: "OctaSpace 部署配置截图",
    },
  },
  agents: {
    // \u2060 (word joiner) keeps 智能体 on one line.
    title: "让您的 AI 智\u2060能\u2060体自己租用 GPU",
    description:
      "通过 MCP 将智能体接入 OctaSpace，只需一次，之后用日常语言提出要求即可。它会找到机器，通过 SSH 完成任务，取回结果，然后停止机器。",
    points: [
      {
        title: "只需描述结果",
        description:
          "转写录音、微调模型、运行 CUDA 测试。租用、配置和清理都由智能体完成。",
      },
      {
        title: "每次租用都有限额",
        description:
          "每小时价格、时长和总费用。被遗忘的机器会自动停止，即使您的笔记本电脑处于睡眠状态。",
      },
      {
        title: "无需安装",
        description:
          "在智能体的设置中添加一个地址和您的 API 密钥，大约需要五分钟。",
      },
    ],
    worksWith: "支持",
    connect: "接入智能体",
    prompts: "提示词示例",
    example: {
      prompt: "在租用的 GPU 上转写 ./recordings，最多花费 $1。",
      found: "RTX 4090，24 GB，德国，每小时 $0.47",
      rented: "限额：60 分钟，$1",
      work: "通过 SSH 复制录音，运行 Whisper，取回转写文本",
      stopped: "机器已停止",
      done: "完成：12 段录音，12 份转写文本。机器运行了 25 分钟，费用为 $0.21。",
      note: "此为示例，价格因机器而异。",
    },
  },
  features: {
    title: "OctaSpace 资源市场：面向 AI、GPU 与云计算的功能",
    items: [
      {
        title: "即开即用的应用",
        description:
          "50 多款预先配置的应用，涵盖 AI 训练、图像生成、视频生成和云计算，几分钟即可部署。",
      },
      {
        title: "Docker 实例",
        description:
          "灵活运行来自 DockerHub 和 HuggingFace 的 Docker 容器，胜任任何计算任务。",
      },
      {
        title: "自定义应用",
        description: "直接在资源市场中轻松接入、创建和启动您自己的应用。",
      },
      {
        title: "全球节点网络",
        description: "在世界各地的 GPU 节点上运行 AI 模型，将项目扩展到全球。",
      },
      {
        title: "简化管理",
        description:
          "OctaSpace 控制台提供全面的账户管理：从详细账单到节点管理和问题排查。",
      },
      {
        title: "日志与监控",
        description: "通过详细的容器日志和应用日志，深入了解运行情况。",
      },
      {
        title: "丰富的节点选择",
        description:
          "资源市场提供多种计算节点并支持自动筛选，其中包括支持 GPU 直通、可直接运行虚拟机（VM）的节点。",
      },
      {
        title: "多架构支持",
        description:
          "支持多种 CPU 和 GPU 架构，包括 Nvidia、Intel 和 AMD。您可以选择纯 CPU 节点或混合架构节点，满足具体需求。",
      },
    ],
  },
  pricing: {
    title: "适合各类任务的 GPU 租用价格",
    description: "选择最新的 NVIDIA 和 AMD GPU，每小时价格实时更新。",
    available: "{count} 个可用",
    from: "低至",
    perHour: "每小时",
    rent: "立即租用",
    details: "价格与历史",
    more: "全部 GPU 的价格、可用情况与历史",
  },
  host: {
    title: "用您的 GPU 赚取收益",
    description:
      "把闲置的 GPU 出租给需要的人。价格由您设定，租用者按小时付费，您可获得其付款的 85%。",
    steps: [
      {
        title: "一条命令完成安装",
        description:
          "在控制台中创建注册密钥（Hosting → Add a node），然后运行安装程序。支持 Ubuntu 22.04 至 26.04、HiveOS 和 WSL。",
      },
      {
        title: "设定价格",
        description:
          "选择节点提供的服务和价格。节点会自动完成检查和基准测试，并上架资源市场。",
      },
      {
        title: "每次租用都有收入",
        description:
          "租用者为会话的每个小时付费。平台收取 15% 的费用，其余 85% 归您。",
      },
    ],
    earningsTitle: "一个出租中的 GPU 能赚多少",
    perDay: "每天 ${amount}",
    earningsNote:
      "按出租一整天计算，采用过去 30 天租用者所付价格的中位数，已扣除 15% 的平台费用，未扣除电费。您的收入取决于 GPU 被租用的频率。",
    calculator: "估算收益",
    guide: "安装指南",
  },
  render: {
    title: "您的动画，即刻呈现。",
    description:
      "OctaRender 是领先的分布式渲染平台，为艺术家和创作者带来出色的速度与效率。借助我们的全球节点网络，在极短时间内渲染复杂 3D 场景，操作简单。",
    more: "进一步了解 OctaRender",
  },
  vpn: {
    title: "完全自由，无处不在。",
    description:
      "您的隐私至关重要。我们的去中心化 VPN 为您的所有设备带来更高水平的安全保护。从手机到电脑无缝使用，按量付费，灵活便捷。",
    imageAlt: "OctaVPN 移动应用截图",
  },
  faq: {
    title: "常见问题",
    items: [
      {
        question: "如何付款？",
        answer:
          "使用 Base 网络上的 USDC 为余额充值，最低充值 5 USDC。没有订阅：运行中的会话从您的余额中扣费。",
      },
      {
        question: "如何计费？",
        answer:
          "每个节点的所有者自行设定每小时价格。会话运行期间持续计费，余额大约每分钟更新一次。磁盘空间按每 GB 每小时计费，流量按 GB 计费。下载镜像和准备会话不收费。节点所有者可以设定最长 60 分钟的最低租用时长。",
      },
      {
        question: "未使用的余额可以提现吗？",
        answer:
          "不可以。充入的资金是用于 OctaSpace 服务的额度，不能提现、退款或转让。",
      },
      {
        question: "我可以运行什么？",
        answer:
          "来自 Docker Hub 或 Hugging Face 的任何 Docker 镜像，或 50 多款现成应用中的任意一款。支持 GPU 直通的节点还可以运行完整的虚拟机。您可以通过 SSH 或浏览器中的 WebSSH 连接。",
      },
      {
        question: "我的任务在谁的硬件上运行？",
        answer:
          "OctaSpace 上的 GPU 属于世界各地的独立提供方。每个会话都在自己的容器中运行，与同一台机器上的其他会话隔离。请像对待任何共享硬件一样对待它：不要把机密信息放进镜像，并加密敏感数据。",
      },
      {
        question: "有 API 吗？",
        answer:
          "有。您在控制台中的所有操作都可以通过 REST API、CLI 以及 Go 和 JavaScript SDK 完成。详见文档。",
      },
      {
        question: "AI 智能体可以替我租用 GPU 吗？",
        answer:
          "可以。使用您的 API 密钥，将 OctaSpace 的 MCP 服务器添加到 Claude Code、Codex、opencode、Cursor 或其他支持 MCP 的智能体。智能体可以搜索、租用、延长和停止机器。它的每次租用都有时长限额和费用限额。限额可以防止失误，但唯一的硬性上限是您的余额，因此请只在余额中保留您愿意花费的金额。",
      },
      {
        question: "如何出租我自己的 GPU？",
        answer:
          "在控制台中创建注册密钥（Hosting → Add a node），然后在您的机器上运行一行安装命令。计算节点应配备 8 个 CPU 核心、32 GB 内存、500 GB 可用磁盘空间，以及 NVIDIA RTX 30 系列或更新的 GPU。价格由您设定，您可获得租用者付款的 85%。",
      },
    ],
  },
  cta: {
    title: "准备好革新您的计算方式了吗？",
    start: "开始使用",
    docs: "查看文档",
    earn: "用 GPU 赚取收益",
  },
  footer: {
    product: "产品",
    compute: "算力市场",
    gpuPrices: "GPU 价格",
    earn: "用 GPU 赚取收益",
    vpn: "VPN",
    render: "OctaRender",
    agents: "AI 智能体 (MCP)",
    resources: "资源",
    docs: "文档",
    developers: "API、CLI 与 SDK",
    blog: "博客",
    support: "支持",
    contact: "联系我们",
    legal: "法律信息",
    privacy: "隐私政策",
    terms: "服务条款",
    cookies: "Cookie 设置",
    language: "语言",
    rights: "保留所有权利。",
  },
  consent: {
    label: "Cookie 许可",
    text: "经您同意，我们会使用 Google Analytics 的 Cookie 来了解哪些页面对访问者有帮助。详见我们的",
    privacy: "隐私政策",
    reject: "拒绝",
    accept: "接受",
  },
};

export default zh;
