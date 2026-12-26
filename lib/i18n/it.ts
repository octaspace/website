import type { Dictionary } from "./en";

const it: Dictionary = {
  meta: {
    title: "OctaSpace: noleggia GPU per IA e rendering, paghi al minuto",
    description:
      "Noleggia RTX 4090, RTX 5090 e RTX PRO 6000 da fornitori indipendenti in tutto il mondo. Container Docker o VM, oltre 50 app IA pronte, prezzi in tempo reale, nessun abbonamento.",
  },
  nav: {
    gpuPrices: "Prezzi GPU",
    earn: "Guadagna con la tua GPU",
    render: "OctaRender",
    docs: "Documentazione",
    blog: "Blog",
    getStarted: "Inizia",
    console: "OctaSpace Console",
    menu: "Apri il menu di navigazione",
  },
  hero: {
    title: "Noleggia GPU per IA e rendering. Paghi al minuto.",
    description:
      "Container Docker o VM con GPU passthrough, oltre 50 app IA pronte e accesso SSH, su GPU di fornitori indipendenti in tutto il mondo. Nessun abbonamento.",
    offer: "{model} da ${price}/ora",
    online: "{gpus} GPU online in {countries} paesi",
    rent: "Noleggia una GPU",
    earn: "Guadagna con la tua GPU",
    screenshots: {
      vpn: "Screenshot del marketplace OctaVPN",
      nodes: "Screenshot del marketplace dei nodi OctaSpace",
      apps: "Screenshot del marketplace delle app OctaSpace",
    },
  },
  stats: {
    title: "La potenza che ti serve. Quando ti serve.",
    description:
      "Dall'addestramento di modelli IA alle simulazioni complesse, migliaia di utenti si affidano alla nostra infrastruttura di calcolo decentralizzata. La nostra rete in crescita ti dà sempre accesso a un enorme pool di risorse di calcolo in tutto il mondo.",
    gpus: { label: "GPU totali:", description: "Online nella rete" },
    sessions: {
      label: "Sessioni avviate:",
      description: "{count} nelle ultime 24 ore",
    },
    running: {
      label: "In esecuzione ora:",
      description: "Sessioni attive",
    },
    tokens: {
      label: "Token IA elaborati:",
      description: "Dai modelli su OctaSpace",
    },
    tflops: {
      label: "Potenza pura",
      description: "TFLOPS globali su richiesta",
    },
    countries: { label: "Presenza globale", description: "Paesi" },
    frames: { label: "Frame renderizzati", description: "Con OctaRender" },
    cores: { label: "Core CPU", description: "Online nella rete" },
    memory: { label: "Memoria", description: "RAM di tutti i nodi" },
    disk: { label: "Archiviazione", description: "Spazio su disco di tutti i nodi" },
    fallback: {
      gpus: {
        value: "Globale",
        label: "Rete GPU:",
        description: "Per IA, rendering e carichi cloud",
      },
      nodes: {
        value: "P2P",
        label: "Marketplace dei nodi:",
        description: "I fornitori offrono potenza di calcolo direttamente",
      },
      access: {
        value: "A consumo",
        label: "Modello di accesso:",
        description: "Nessun abbonamento",
      },
      power: {
        value: "On demand",
        label: "Potenza pura",
        description: "Calcolo GPU globale quando ti serve",
      },
      reach: {
        value: "In tutto il mondo",
        label: "Presenza globale",
        description: "Sedi di calcolo decentralizzate",
      },
      frames: {
        value: "Distribuito",
        label: "Frame renderizzati",
        description: "Rendering sulla rete globale",
      },
    },
  },
  platform: {
    title: "La tua piattaforma decentralizzata tutto in uno.",
    description:
      "Accedi subito a un'intera gamma di servizi decentralizzati: esegui IA, crea render, gioca e altro ancora, tutto da un'unica piattaforma.",
    marketplace: {
      title: "Un nuovo tipo di marketplace.",
      description:
        "Tutti dovrebbero avere accesso a una potenza di calcolo elevata. Il nostro marketplace aperto favorisce l'innovazione e rende le risorse ad alte prestazioni accessibili a chiunque, ovunque.",
    },
    apps: {
      title: "Avvia qualsiasi cosa. Subito.",
      description:
        "Dalla scelta all'esecuzione con un clic. Il nostro marketplace offre applicazioni preconfigurate per IA, machine learning e altro, così salti la configurazione manuale e vai dritto al lavoro.",
    },
    containers: {
      title: "Container o VM, scegli tu",
      description:
        "Esegui il deploy come preferisci. Avvia container Docker preconfigurati con un clic per partire subito, oppure un ambiente completamente virtualizzato con GPU passthrough per il pieno controllo. Accedi via SSH tradizionale o con il comodo WebSSH.",
    },
    render: {
      title: "Rendering che cresce con te",
      description:
        "Devi renderizzare? OctaRender è una piattaforma di rendering distribuito moderna e flessibile, veloce e semplice da usare. Grazie alla nostra rete globale di nodi offre prestazioni elevate e il supporto di più motori di rendering, ideale per artisti e creativi.",
    },
    vpn: {
      title: "OctaVPN. Vera privacy, nessun abbonamento.",
      description:
        "OctaVPN è un servizio VPN decentralizzato per libertà, sicurezza e privacy online. App per desktop, mobile ed estensioni del browser proteggono tutti i tuoi dispositivi insieme. Paghi solo quello che usi, senza abbonamento.",
    },
    p2p: {
      title: "Il principio P2P. Equo e diretto.",
      description:
        "La nostra piattaforma collega direttamente i fornitori di hardware agli utenti, senza intermediari. I fornitori fissano prezzi competitivi e gli utenti accedono direttamente a un vasto pool di risorse di calcolo globali a una frazione del costo.",
    },
  },
  boundaries: {
    title: "Limiti? Noi li superiamo.",
    description: "Capacità senza compromessi, oltre il cloud che conosci.",
  },
  videoFallback: "Il tuo browser non supporta il tag video.",
  workflow: {
    title: "Dal clic al calcolo.",
    description:
      "La potenza di calcolo che ti serve, subito, con un flusso di lavoro intuitivo.",
    choose: {
      title: "Scegli l'applicazione",
      description:
        "Scopri applicazioni pronte all'uso per ogni carico di lavoro, in molte categorie.",
      alt: "Screenshot: scelta di un'applicazione nel marketplace OctaSpace",
    },
    select: {
      title: "Seleziona il nodo",
      description:
        "Filtra i nodi in base a esigenze e budget, poi scegli la potenza di calcolo giusta per il tuo lavoro.",
      alt: "Screenshot: scelta di un nodo di calcolo su OctaSpace",
    },
    deploy: {
      title: "Configura e avvia",
      description: "Personalizza le impostazioni e avvia con un clic.",
      alt: "Screenshot: configurazione di un deploy su OctaSpace",
    },
  },
  agents: {
    title: "Lascia che sia il tuo agente AI a noleggiare la GPU",
    description:
      "Collega una volta il tuo agente a OctaSpace tramite MCP, poi chiedi con parole semplici. Trova una macchina, esegue il lavoro via SSH, riporta i risultati e ferma la macchina.",
    points: [
      {
        title: "Descrivi il risultato",
        description:
          "Trascrivere registrazioni, fare il fine-tuning di un modello, eseguire test CUDA. Al noleggio, alla configurazione e alla pulizia pensa l'agente.",
      },
      {
        title: "Ogni noleggio ha dei limiti",
        description:
          "Prezzo orario, tempo e costo totale. Una macchina dimenticata si ferma da sola, anche se il tuo portatile è in standby.",
      },
      {
        title: "Niente da installare",
        description:
          "Aggiungi un indirizzo e la tua chiave API alle impostazioni dell'agente. Bastano circa cinque minuti.",
      },
    ],
    worksWith: "Funziona con",
    connect: "Collega il tuo agente",
    prompts: "Esempi di prompt",
    example: {
      prompt: "Trascrivi ./recordings su una GPU a noleggio. Spendi al massimo 1 $.",
      found: "RTX 4090, 24 GB, Germania, 0,47 $ all'ora",
      rented: "Limiti: 60 minuti, 1 $",
      work: "Copia le registrazioni via SSH, esegue Whisper, riporta le trascrizioni",
      stopped: "La macchina è ferma",
      done: "Fatto: 12 registrazioni, 12 trascrizioni. La macchina è rimasta attiva 25 minuti ed è costata 0,21 $.",
      note: "Un esempio. I prezzi dipendono dalla macchina.",
    },
  },
  features: {
    title:
      "Le funzionalità del marketplace OctaSpace per IA, GPU e cloud computing",
    items: [
      {
        title: "App pronte all'uso",
        description:
          "Oltre 50 applicazioni preconfigurate per addestramento IA, generazione di immagini e video e cloud computing, pronte in pochi minuti.",
      },
      {
        title: "Istanze Docker",
        description:
          "Avvia container Docker da Docker Hub e Hugging Face per qualsiasi attività di calcolo.",
      },
      {
        title: "App personalizzate",
        description:
          "Integra, crea e avvia le tue applicazioni direttamente nel nostro marketplace.",
      },
      {
        title: "Rete globale di nodi",
        description:
          "Scala i tuoi progetti in tutto il mondo eseguendo modelli IA su nodi GPU in ogni continente.",
      },
      {
        title: "Gestione semplice",
        description:
          "La OctaSpace Console offre una gestione completa dell'account, dalla fatturazione dettagliata alla gestione dei nodi e alla risoluzione dei problemi.",
      },
      {
        title: "Log e monitoraggio",
        description:
          "Informazioni dettagliate grazie ai log dei container e delle app per un monitoraggio efficace.",
      },
      {
        title: "Ampia scelta di nodi",
        description:
          "Un'ampia selezione di nodi di calcolo con filtri automatici, anche con GPU passthrough per macchine virtuali (VM).",
      },
      {
        title: "Più architetture",
        description:
          "Supporto per diverse architetture CPU e GPU, tra cui Nvidia, Intel e AMD. Scegli nodi solo CPU o nodi con architetture miste in base alle tue esigenze.",
      },
    ],
  },
  pricing: {
    title: "Noleggio GPU per ogni carico di lavoro",
    description:
      "Scegli tra le GPU NVIDIA e AMD più recenti, con prezzi orari in tempo reale.",
    available: "{count} disponibili",
    from: "Da",
    perHour: "all'ora",
    rent: "Noleggia ora",
    details: "Prezzi e storico",
    more: "Tutti i prezzi GPU, la disponibilità e lo storico",
  },
  host: {
    title: "Guadagna con la tua GPU",
    description:
      "Noleggia le tue GPU inattive a chi ne ha bisogno. Tu fissi i prezzi, chi noleggia paga a ore e tu tieni l'85% di quanto paga.",
    steps: [
      {
        title: "Installa con un comando",
        description:
          "Crea una chiave di registrazione nella console (Hosting → Add a node) ed esegui l'installer. Sono supportati Ubuntu da 22.04 a 26.04, HiveOS e WSL.",
      },
      {
        title: "Fissa i tuoi prezzi",
        description:
          "Scegli i servizi e i prezzi del tuo nodo. Esegue i suoi controlli e benchmark ed entra nel marketplace da solo.",
      },
      {
        title: "Vieni pagato per ogni noleggio",
        description:
          "Chi noleggia paga ogni ora di sessione. La piattaforma trattiene una commissione del 15%, il restante 85% è tuo.",
      },
    ],
    earningsTitle: "Quanto guadagna una GPU noleggiata",
    perDay: "${amount} al giorno",
    earningsNote:
      "Per giorno di noleggio, al prezzo mediano pagato negli ultimi 30 giorni, al netto della commissione del 15% e prima dell'elettricità. Il tuo guadagno dipende da quanto spesso la tua GPU viene noleggiata.",
    calculator: "Stima i tuoi guadagni",
    guide: "Guida all'installazione",
  },
  render: {
    title: "Le tue animazioni, subito pronte.",
    description:
      "OctaRender è una piattaforma di rendering distribuito all'avanguardia che offre ad artisti e creativi velocità ed efficienza. Sfrutta la nostra rete globale di nodi per renderizzare scene 3D complesse in una frazione del tempo, in modo semplice.",
    more: "Scopri di più su OctaRender",
  },
  vpn: {
    title: "Libertà totale. Ovunque.",
    description:
      "La tua privacy è una priorità. La nostra VPN decentralizzata offre un nuovo livello di sicurezza per tutti i tuoi dispositivi, dallo smartphone al desktop, con un modello flessibile a consumo.",
    imageAlt: "Screenshot dell'app OctaVPN",
  },
  faq: {
    title: "Domande frequenti",
    items: [
      {
        question: "Come pago?",
        answer:
          "Ricarica il saldo con USDC sulla rete Base. Il deposito minimo è di 5 USDC. Non ci sono abbonamenti: le sessioni attive vengono addebitate sul tuo saldo.",
      },
      {
        question: "Come viene calcolato il consumo?",
        answer:
          "Ogni proprietario di nodo fissa un prezzo orario. L'addebito è continuo finché la sessione è attiva e il saldo si aggiorna circa una volta al minuto. Lo spazio su disco si paga per GB all'ora, il traffico per GB. Il download dell'immagine e la preparazione della sessione non vengono addebitati. Il proprietario del nodo può fissare un noleggio minimo fino a 60 minuti.",
      },
      {
        question: "Posso prelevare il saldo non utilizzato?",
        answer:
          "No. I fondi depositati sono crediti per i servizi OctaSpace: non possono essere prelevati, rimborsati o trasferiti.",
      },
      {
        question: "Cosa posso eseguire?",
        answer:
          "Qualsiasi immagine Docker, da Docker Hub o Hugging Face, oppure una delle oltre 50 app pronte. I nodi con GPU passthrough eseguono anche macchine virtuali complete. Ti colleghi via SSH o con WebSSH dal browser.",
      },
      {
        question: "Su quale hardware gira il mio lavoro?",
        answer:
          "Le GPU su OctaSpace appartengono a fornitori indipendenti in tutto il mondo. Ogni sessione gira nel proprio container, isolata dalle altre sessioni sulla stessa macchina. Trattala come qualsiasi hardware condiviso: non mettere segreti nelle immagini e cifra i dati sensibili.",
      },
      {
        question: "C'è un'API?",
        answer:
          "Sì. Tutto ciò che fai nella console è disponibile tramite l'API REST, la CLI e gli SDK per Go e JavaScript. Trovi i dettagli nella documentazione.",
      },
      {
        question: "Un agente AI può noleggiare GPU per me?",
        answer:
          "Sì. Aggiungi il server MCP di OctaSpace, con la tua chiave API, a Claude Code, Codex, opencode, Cursor o a un altro agente che supporta MCP. L'agente può cercare, noleggiare, prolungare e fermare le macchine. Ogni suo noleggio ha un limite di tempo e uno di costo. I limiti proteggono dagli errori; l'unico tetto assoluto è il tuo saldo, quindi tieni sul conto solo quanto sei disposto a spendere.",
      },
      {
        question: "Come offro le mie GPU?",
        answer:
          "Crea una chiave di registrazione nella console (Hosting → Add a node) ed esegui l'installer con un solo comando sulla tua macchina. Un nodo di calcolo dovrebbe avere 8 core CPU, 32 GB di RAM, 500 GB di spazio libero e una GPU NVIDIA serie RTX 30 o più recente. Tu fissi i prezzi e tieni l'85% di quanto pagano i clienti.",
      },
    ],
  },
  cta: {
    title: "Pronto a rivoluzionare il tuo calcolo?",
    start: "Inizia",
    docs: "Vedi la documentazione",
    earn: "Guadagna con la tua GPU",
  },
  footer: {
    product: "Prodotto",
    compute: "Marketplace di calcolo",
    gpuPrices: "Prezzi GPU",
    earn: "Guadagna con la tua GPU",
    vpn: "VPN",
    render: "OctaRender",
    agents: "Agenti AI (MCP)",
    resources: "Risorse",
    docs: "Documentazione",
    developers: "API, CLI e SDK",
    blog: "Blog",
    support: "Supporto",
    contact: "Contatti",
    legal: "Note legali",
    privacy: "Informativa sulla privacy",
    terms: "Termini di servizio",
    cookies: "Impostazioni cookie",
    language: "Lingua",
    rights: "Tutti i diritti riservati.",
  },
  consent: {
    label: "Consenso ai cookie",
    text: "Con il tuo consenso usiamo i cookie di Google Analytics per capire quali pagine sono utili ai visitatori. Maggiori dettagli nella nostra",
    privacy: "Informativa sulla privacy",
    reject: "Rifiuta",
    accept: "Accetta",
  },
};

export default it;
