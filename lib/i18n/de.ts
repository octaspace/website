import type { Dictionary } from "./en";

const de: Dictionary = {
  meta: {
    title: "OctaSpace: GPUs für KI & Rendering mieten, minutengenau zahlen",
    description:
      "Miete RTX 4090, RTX 5090 und RTX PRO 6000 von unabhängigen Anbietern weltweit. Docker-Container oder VMs, über 50 fertige KI-Apps, Live-Preise, kein Abo.",
  },
  nav: {
    gpuPrices: "GPU-Preise",
    earn: "Mit deiner GPU verdienen",
    render: "OctaRender",
    docs: "Doku",
    blog: "Blog",
    getStarted: "Loslegen",
    console: "OctaSpace Console",
    menu: "Navigationsmenü öffnen",
  },
  hero: {
    title: "GPUs für KI und Rendering mieten. Minutengenau zahlen.",
    description:
      "Docker-Container oder VMs mit GPU-Passthrough, über 50 fertige KI-Apps und SSH-Zugang, auf GPUs unabhängiger Anbieter weltweit. Kein Abo.",
    offer: "{model} ab ${price}/Std.",
    online: "{gpus} GPUs online in {countries} Ländern",
    rent: "GPU mieten",
    earn: "Mit deiner GPU verdienen",
    screenshots: {
      vpn: "Screenshot des OctaVPN-Marktplatzes",
      nodes: "Screenshot des OctaSpace-Node-Marktplatzes",
      apps: "Screenshot des OctaSpace-App-Marktplatzes",
    },
  },
  stats: {
    title: "Die Leistung, die du brauchst. Sofort verfügbar.",
    description:
      "Vom Training von KI-Modellen bis zu komplexen Simulationen: Tausende Nutzer vertrauen auf unsere dezentrale Recheninfrastruktur. Unser wachsendes Netzwerk gibt dir jederzeit Zugriff auf einen großen, weltweiten Pool an Rechenleistung.",
    gpus: { label: "GPUs gesamt:", description: "Online im Netzwerk" },
    sessions: {
      label: "Gestartete Sessions:",
      description: "{count} in den letzten 24 Stunden",
    },
    running: {
      label: "Laufen gerade:",
      description: "Aktive Sessions",
    },
    tokens: {
      label: "KI-Tokens verarbeitet:",
      description: "Von Modellen auf OctaSpace",
    },
    tflops: {
      label: "Rohe Rechenleistung",
      description: "TFLOPS weltweit auf Abruf",
    },
    countries: { label: "Weltweite Präsenz", description: "Länder" },
    frames: { label: "Gerenderte Frames", description: "Mit OctaRender" },
    cores: { label: "CPU-Kerne", description: "Online im Netzwerk" },
    memory: { label: "Arbeitsspeicher", description: "RAM aller Nodes" },
    disk: { label: "Speicherplatz", description: "Festplatten aller Nodes" },
    fallback: {
      gpus: {
        value: "Global",
        label: "GPU-Netzwerk:",
        description: "Für KI, Rendering und Cloud-Workloads",
      },
      nodes: {
        value: "P2P",
        label: "Node-Marktplatz:",
        description: "Anbieter stellen Rechenleistung direkt bereit",
      },
      access: {
        value: "Pay as you go",
        label: "Abrechnung:",
        description: "Kein Abo nötig",
      },
      power: {
        value: "On demand",
        label: "Rohe Rechenleistung",
        description: "GPU-Leistung weltweit, wenn du sie brauchst",
      },
      reach: {
        value: "Weltweit",
        label: "Weltweite Präsenz",
        description: "Dezentrale Standorte",
      },
      frames: {
        value: "Verteilt",
        label: "Gerenderte Frames",
        description: "Rendering im globalen Netzwerk",
      },
    },
  },
  platform: {
    title: "Deine dezentrale All-in-One-Plattform.",
    description:
      "Sofortiger Zugriff auf eine ganze Reihe dezentraler Dienste: KI ausführen, rendern, spielen und mehr, alles auf einer Plattform.",
    marketplace: {
      title: "Ein Marktplatz neuer Art.",
      description:
        "Jeder sollte Zugang zu leistungsstarker Rechenkraft haben. Unser offener Marktplatz fördert Innovation und schafft faire Bedingungen: Hochleistungsressourcen für alle, überall.",
    },
    apps: {
      title: "Alles starten. Sofort.",
      description:
        "Von der Auswahl zur Ausführung mit einem Klick. Unser Marktplatz bietet vorkonfigurierte Anwendungen für KI, Machine Learning und mehr, damit du ohne manuelle Einrichtung direkt loslegen kannst.",
    },
    containers: {
      title: "Container oder VMs, du entscheidest",
      description:
        "Deploye so, wie du willst. Starte vorkonfigurierte Docker-Container mit einem Klick oder eine vollständig virtualisierte Umgebung mit GPU-Passthrough für volle Kontrolle. Zugriff per klassischem SSH oder bequem per WebSSH im Browser.",
    },
    render: {
      title: "Rendering, das mitwächst",
      description:
        "Du willst rendern? OctaRender ist eine moderne, verteilte Rendering-Plattform, die blitzschnelle Ergebnisse liefert und einfach zu bedienen ist. Dank unseres weltweiten Node-Netzwerks bietet OctaRender hohe Leistung und Unterstützung mehrerer Render-Engines, ideal für Artists und Kreative.",
    },
    vpn: {
      title: "OctaVPN. Echte Privatsphäre, kein Abo.",
      description:
        "OctaVPN ist ein dezentraler VPN-Dienst für Freiheit, Sicherheit und Privatsphäre im Netz. Apps für Desktop, Mobilgeräte und Browser schützen alle deine Geräte gleichzeitig. Du zahlst nur, was du nutzt, ganz ohne Abo.",
    },
    p2p: {
      title: "Das P2P-Prinzip. Fair und direkt.",
      description:
        "Unsere Plattform verbindet Hardware-Anbieter direkt mit Nutzern, ohne Zwischenhändler. So legen Anbieter wettbewerbsfähige Preise fest, und Nutzer erhalten direkten Zugang zu einem großen, weltweiten Pool an Rechenleistung zu einem Bruchteil der Kosten.",
    },
  },
  boundaries: {
    title: "Grenzen? Die sprengen wir.",
    description: "Kompromisslose Leistung jenseits der Cloud, die du kennst.",
  },
  videoFallback: "Dein Browser unterstützt das Video-Tag nicht.",
  workflow: {
    title: "Vom Klick zur Rechenleistung.",
    description:
      "Die Rechenleistung, die du brauchst, sofort verfügbar in einem einfachen Ablauf.",
    choose: {
      title: "Anwendung wählen",
      description:
        "Entdecke sofort einsatzbereite Anwendungen für jeden Workload aus vielen Kategorien.",
      alt: "Screenshot: Auswahl einer Anwendung im OctaSpace-Marktplatz",
    },
    select: {
      title: "Node auswählen",
      description:
        "Filtere Nodes nach Bedarf und Budget und wähle die passende Rechenleistung für deinen Workload.",
      alt: "Screenshot: Auswahl eines Compute-Nodes bei OctaSpace",
    },
    deploy: {
      title: "Konfigurieren und starten",
      description: "Passe die Einstellungen an und starte mit einem Klick.",
      alt: "Screenshot: Konfiguration eines Deployments bei OctaSpace",
    },
  },
  agents: {
    title: "Lass deinen KI-Agenten die GPU mieten",
    description:
      "Verbinde deinen Agenten einmal per MCP mit OctaSpace und beschreibe die Aufgabe in einfachen Worten. Er findet eine Maschine, erledigt den Job über SSH, holt die Ergebnisse zurück und stoppt die Maschine.",
    points: [
      {
        title: "Beschreibe das Ergebnis",
        description:
          "Aufnahmen transkribieren, ein Modell feintunen, CUDA-Tests ausführen. Mieten, Einrichten und Aufräumen übernimmt der Agent.",
      },
      {
        title: "Jede Miete hat Limits",
        description:
          "Preis pro Stunde, Zeit und Gesamtkosten. Eine vergessene Maschine stoppt von selbst, auch wenn dein Laptop schläft.",
      },
      {
        title: "Nichts zu installieren",
        description:
          "Trage eine Adresse und deinen API-Schlüssel in die Einstellungen deines Agenten ein. Das dauert etwa fünf Minuten.",
      },
    ],
    worksWith: "Funktioniert mit",
    connect: "Agenten verbinden",
    prompts: "Beispiel-Prompts",
    example: {
      prompt: "Transkribiere ./recordings auf einer gemieteten GPU. Gib höchstens 1 $ aus.",
      found: "RTX 4090, 24 GB, Deutschland, 0,47 $ pro Stunde",
      rented: "Limits: 60 Minuten, 1 $",
      work: "Kopiert die Aufnahmen über SSH, startet Whisper, kopiert die Transkripte zurück",
      stopped: "Die Maschine ist gestoppt",
      done: "Fertig: 12 Aufnahmen, 12 Transkripte. Die Maschine lief 25 Minuten und kostete 0,21 $.",
      note: "Ein Beispiel. Die Preise hängen von der Maschine ab.",
    },
  },
  features: {
    title:
      "Funktionen des OctaSpace-Marktplatzes für KI, GPU und Cloud Computing",
    items: [
      {
        title: "Startklare Apps",
        description:
          "Über 50 vorkonfigurierte Anwendungen für KI-Training, Bild- und Videogenerierung und Cloud Computing, in Minuten einsatzbereit.",
      },
      {
        title: "Docker-Instanzen",
        description:
          "Starte Docker-Container von Docker Hub und Hugging Face für jede Rechenaufgabe.",
      },
      {
        title: "Eigene Apps integrieren",
        description:
          "Integriere, erstelle und starte deine eigenen Anwendungen direkt in unserem Marktplatz.",
      },
      {
        title: "Weltweites Node-Netzwerk",
        description:
          "Skaliere deine Projekte weltweit mit KI-Modellen auf GPU-Nodes rund um den Globus.",
      },
      {
        title: "Einfache Verwaltung",
        description:
          "Die OctaSpace Console bietet umfassende Kontoverwaltung, von detaillierter Abrechnung bis zur Verwaltung von Nodes und der Fehlersuche.",
      },
      {
        title: "Logging & Monitoring",
        description:
          "Detaillierte Einblicke dank Container- und App-Logs für effektives Monitoring.",
      },
      {
        title: "Große Node-Auswahl",
        description:
          "Eine vielfältige Auswahl an Compute-Nodes mit automatischen Filtern, auch mit GPU-Passthrough für virtuelle Maschinen (VMs).",
      },
      {
        title: "Mehrere Architekturen",
        description:
          "Unterstützung für verschiedene CPU- und GPU-Architekturen, darunter Nvidia, Intel und AMD. Wähle reine CPU-Nodes oder Nodes mit gemischten Architekturen, ganz nach Bedarf.",
      },
    ],
  },
  pricing: {
    title: "GPU-Mietpreise für jeden Workload",
    description:
      "Wähle aus aktuellen NVIDIA- und AMD-GPUs mit Live-Stundenpreisen.",
    available: "{count} verfügbar",
    from: "Ab",
    perHour: "pro Stunde",
    rent: "Jetzt mieten",
    details: "Preise & Verlauf",
    more: "Alle GPU-Preise, Verfügbarkeit und Verlauf",
  },
  host: {
    title: "Mit deiner GPU verdienen",
    description:
      "Vermiete deine ungenutzten GPUs an Menschen, die sie brauchen. Du legst die Preise fest, Mieter zahlen pro Stunde, und du behältst 85 % dessen, was sie zahlen.",
    steps: [
      {
        title: "Installation mit einem Befehl",
        description:
          "Erstelle in der Console einen Enrollment-Key (Hosting → Add a node) und starte den Installer. Unterstützt werden Ubuntu 22.04 bis 26.04, HiveOS und WSL.",
      },
      {
        title: "Preise festlegen",
        description:
          "Wähle die Dienste und Preise deines Nodes. Er durchläuft seine Prüfungen und Benchmarks und erscheint von selbst auf dem Marktplatz.",
      },
      {
        title: "Für jede Vermietung bezahlt werden",
        description:
          "Mieter zahlen für jede Stunde einer Session. Die Plattform behält 15 % Gebühr, die übrigen 85 % gehören dir.",
      },
    ],
    earningsTitle: "Was eine vermietete GPU einbringt",
    perDay: "${amount} pro Tag",
    earningsNote:
      "Pro Miettag, zum Medianpreis, den Mieter in den letzten 30 Tagen gezahlt haben, nach 15 % Plattformgebühr und vor Stromkosten. Dein Einkommen hängt davon ab, wie oft deine GPU vermietet wird.",
    calculator: "Einnahmen berechnen",
    guide: "Installationsanleitung",
  },
  render: {
    title: "Deine Animationen, sofort fertig.",
    description:
      "OctaRender ist eine moderne, verteilte Rendering-Plattform, die Artists und Kreativen Tempo und Effizienz bietet. Nutze unser weltweites Node-Netzwerk, um komplexe 3D-Szenen in einem Bruchteil der Zeit zu rendern, ganz einfach.",
    more: "Mehr über OctaRender",
  },
  vpn: {
    title: "Volle Freiheit. Überall.",
    description:
      "Deine Privatsphäre hat Priorität. Unser dezentrales VPN bietet ein neues Sicherheitsniveau für alle deine Geräte, vom Smartphone bis zum Desktop, mit flexibler Abrechnung nach Nutzung.",
    imageAlt: "Screenshot der OctaVPN-App",
  },
  faq: {
    title: "Häufige Fragen",
    items: [
      {
        question: "Wie bezahle ich?",
        answer:
          "Lade dein Guthaben mit USDC im Base-Netzwerk auf. Die Mindesteinzahlung beträgt 5 USDC. Es gibt kein Abo: Laufende Sessions werden von deinem Guthaben abgebucht.",
      },
      {
        question: "Wie wird abgerechnet?",
        answer:
          "Jeder Node-Besitzer legt einen Stundenpreis fest. Abgebucht wird fortlaufend, solange eine Session läuft, und dein Guthaben wird etwa einmal pro Minute aktualisiert. Speicherplatz wird pro GB und Stunde berechnet, Traffic pro GB. Das Herunterladen des Images und die Einrichtung der Session sind kostenlos. Ein Node-Besitzer kann eine Mindestmietdauer von bis zu 60 Minuten festlegen.",
      },
      {
        question: "Kann ich ungenutztes Guthaben auszahlen lassen?",
        answer:
          "Nein. Eingezahlte Beträge sind Guthaben für OctaSpace-Dienste: Sie können nicht ausgezahlt, erstattet oder übertragen werden.",
      },
      {
        question: "Was kann ich ausführen?",
        answer:
          "Jedes Docker-Image von Docker Hub oder Hugging Face oder eine von über 50 fertigen Apps. Nodes mit GPU-Passthrough führen auch vollständige virtuelle Maschinen aus. Du verbindest dich per SSH oder per WebSSH im Browser.",
      },
      {
        question: "Auf wessen Hardware läuft mein Workload?",
        answer:
          "Die GPUs bei OctaSpace gehören unabhängigen Anbietern weltweit. Jede Session läuft in einem eigenen Container, isoliert von anderen Sessions auf derselben Maschine. Behandle sie wie jede geteilte Hardware: Halte Geheimnisse aus deinen Images heraus und verschlüssle sensible Daten.",
      },
      {
        question: "Gibt es eine API?",
        answer:
          "Ja. Alles, was du in der Console tust, geht auch über die REST-API, die CLI und die SDKs für Go und JavaScript. Details in der Dokumentation.",
      },
      {
        question: "Kann ein KI-Agent für mich GPUs mieten?",
        answer:
          "Ja. Füge den MCP-Server von OctaSpace mit deinem API-Schlüssel zu Claude Code, Codex, opencode, Cursor oder einem anderen Agenten mit MCP-Unterstützung hinzu. Der Agent kann Maschinen suchen, mieten, verlängern und stoppen. Jede seiner Mieten hat ein Zeit- und ein Kostenlimit. Limits schützen vor Fehlern; die einzige feste Obergrenze ist dein Guthaben. Halte dort nur so viel, wie du ausgeben möchtest.",
      },
      {
        question: "Wie biete ich meine eigenen GPUs an?",
        answer:
          "Erstelle in der Console einen Enrollment-Key (Hosting → Add a node) und starte den einzeiligen Installer auf deiner Maschine. Ein Compute-Node sollte 8 CPU-Kerne, 32 GB RAM, 500 GB freien Speicher und eine NVIDIA-GPU der RTX-30-Serie oder neuer haben. Du legst die Preise fest und behältst 85 % dessen, was Mieter zahlen.",
      },
    ],
  },
  cta: {
    title: "Bereit für die nächste Stufe des Computings?",
    start: "Loslegen",
    docs: "Dokumentation ansehen",
    earn: "Mit deiner GPU verdienen",
  },
  footer: {
    product: "Produkt",
    compute: "Compute-Marktplatz",
    gpuPrices: "GPU-Preise",
    earn: "Mit deiner GPU verdienen",
    vpn: "VPN",
    render: "OctaRender",
    agents: "KI-Agenten (MCP)",
    resources: "Ressourcen",
    docs: "Dokumentation",
    developers: "API, CLI und SDKs",
    blog: "Blog",
    support: "Support",
    contact: "Kontakt",
    legal: "Rechtliches",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    cookies: "Cookie-Einstellungen",
    language: "Sprache",
    rights: "Alle Rechte vorbehalten.",
  },
  consent: {
    label: "Cookie-Einwilligung",
    text: "Mit deiner Zustimmung nutzen wir Cookies von Google Analytics, um zu sehen, welche Seiten unseren Besuchern helfen. Mehr dazu in unserer",
    privacy: "Datenschutzerklärung",
    reject: "Ablehnen",
    accept: "Akzeptieren",
  },
};

export default de;
