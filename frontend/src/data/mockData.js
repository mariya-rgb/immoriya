// Mock-Daten für immoriya Website
// Diese Daten werden später durch Backend-Anbindung ersetzt

export const companyInfo = {
  name: "immoriya Projektentwicklung GmbH",
  shortName: "immoriya",
  tagline: "Immobilienwerte entwickeln. Sanieren. Verwalten. In Osnabrück.",
  description: "immoriya vereint als Holding strategische Projektentwicklung, energetische Sanierung und professionelle Bestandsverwaltung unter einem Dach. Mit lokaler Marktkenntnis und unternehmerischer Entscheidungskraft schaffen wir nachhaltige Immobilienwerte in Osnabrück und Umgebung.",
  phone: "+49 541 XXX XXXX",
  email: "kontakt@immoriya.de",
  address: {
    street: "Musterstraße XX",
    city: "49074 Osnabrück",
    country: "Deutschland"
  },
  socialMedia: {
    linkedin: "",
    facebook: "",
    instagram: ""
  }
};

export const services = [
  {
    id: "projektentwicklung",
    title: "Projektentwicklung",
    slug: "projektentwicklung-osnabrueck",
    shortDescription: "Von der Standortanalyse bis zur schlüsselfertigen Übergabe",
    icon: "Building2",
    features: [
      "Standortbewertung und Machbarkeitsstudien",
      "Baugenehmigungsverfahren",
      "Projektsteuerung und Bauüberwachung",
      "Vermarktung und Verkauf"
    ],
    longDescription: "Als erfahrene Projektentwickler begleiten wir Sie von der ersten Idee bis zur erfolgreichen Realisierung. Wir analysieren Standorte, entwickeln Konzepte, koordinieren alle Beteiligten und steuern den gesamten Bauprozess professionell.",
    image: "https://images.unsplash.com/photo-1698949042517-875f7493ffe2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "neubau",
    title: "Neubau",
    slug: "neubau-osnabrueck",
    shortDescription: "Moderne Wohnraum- und Gewerbekonzepte",
    icon: "Home",
    features: [
      "Mehrfamilienhäuser und Wohnkomplexe",
      "Gewerbeimmobilien nach Maß",
      "Energieeffiziente Bauweise",
      "Individuelle Planungslösungen"
    ],
    longDescription: "Wir realisieren moderne Neubauprojekte mit höchsten Qualitätsansprüchen. Ob Mehrfamilienhaus oder Gewerbeimmobilie – wir entwickeln zukunftsfähige Konzepte, die ökonomisch und ökologisch überzeugen.",
    image: "https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "sanierung",
    title: "Sanierung",
    slug: "sanierung-osnabrueck",
    shortDescription: "Werterhalt und Wertsteigerung bestehender Immobilien",
    icon: "Wrench",
    features: [
      "Kernsanierung von Altbauten",
      "Modernisierung und Umbau",
      "Barrierefreie Umgestaltung",
      "Denkmalschutzkonzepte"
    ],
    longDescription: "Mit jahrelanger Erfahrung sanieren wir Bestandsimmobilien fachgerecht und werterhaltend. Von der Teilsanierung bis zur kompletten Kernsanierung entwickeln wir individuelle Lösungen für Ihr Objekt.",
    image: "https://images.unsplash.com/photo-1636163232015-7be35ebf9be7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHw0fHxidWlsZGluZyUyMHJlbm92YXRpb258ZW58MHx8fHwxNzc1MjQ2OTU3fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "energetische-sanierung",
    title: "Energetische Sanierung",
    slug: "energetische-sanierung-osnabrueck",
    shortDescription: "Nachhaltige Modernisierung für die Zukunft",
    icon: "Zap",
    features: [
      "Dämmung und Fassadengestaltung",
      "Heizungsmodernisierung",
      "Fenster- und Türenerneuerung",
      "KfW-Förderung und Energieberatung"
    ],
    longDescription: "Unsere Spezialeinheit Energiya realisiert energetische Sanierungen nach neuesten Standards. Wir senken Ihre Energiekosten, steigern den Wohnkomfort und sichern staatliche Förderungen.",
    image: "https://images.unsplash.com/photo-1585082645979-47c2d05bd159?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "dachausbau",
    title: "Dachausbau & Innenausbau",
    slug: "dachausbau-innenausbau-osnabrueck",
    shortDescription: "Zusätzlichen Wohnraum intelligent nutzen",
    icon: "Triangle",
    features: [
      "Dachgeschossausbau",
      "Kellerausbau und -sanierung",
      "Grundrissoptimierung",
      "Hochwertige Innenraumgestaltung"
    ],
    longDescription: "Wir schaffen zusätzlichen Wohnraum durch professionellen Dach- und Innenausbau. Ungenutztes Potenzial wird zu wertvollen Quadratmetern – mit durchdachten Konzepten und hochwertiger Umsetzung.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHx8MTc3NTI0MDU5M3ww&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "immobilienhandel",
    title: "Immobilienhandel",
    slug: "immobilienhandel-osnabrueck",
    shortDescription: "An- und Verkauf mit strategischem Weitblick",
    icon: "TrendingUp",
    features: [
      "Objektbewertung und Marktanalyse",
      "Fix & Flip Projekte",
      "Investorenbetreuung",
      "Entwicklungspotenzial-Analyse"
    ],
    longDescription: "Über unsere Beteiligung MYNAH GmbH handeln wir mit Immobilien und entwickeln diese weiter. Wir erkennen Potenziale, bewerten realistisch und entscheiden schnell.",
    image: "https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHx8MTc3NTI0MDU5M3ww&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "immobilienverwaltung",
    title: "Immobilienverwaltung",
    slug: "immobilienverwaltung-osnabrueck",
    shortDescription: "Professionelle Betreuung eigener und fremder Bestände",
    icon: "Building",
    features: [
      "Verwaltung von Wohn- und Gewerbeimmobilien",
      "Mieterbetreuung und -akquise",
      "Instandhaltungsmanagement",
      "Objektoptimierung"
    ],
    longDescription: "Die MK Immobilienverwaltung vv GmbH verwaltet unsere eigenen Bestände sowie Objekte Dritter. Professionell, zuverlässig und mit dem Blick für langfristige Wertentwicklung.",
    image: "https://images.unsplash.com/photo-1698949042371-65ca368e0a6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: "monteurvermietung",
    title: "Monteurvermietung",
    slug: "monteurvermietung-osnabrueck",
    shortDescription: "Komfortable Unterkünfte für Fachkräfte",
    icon: "Users",
    features: [
      "Voll ausgestattete Monteurzimmer",
      "Kurz- und Langzeitmiete",
      "Flexible Buchungsmöglichkeiten",
      "Service und Betreuung vor Ort"
    ],
    longDescription: "Wir bieten komfortable, voll ausgestattete Unterkünfte für Monteure und Fachkräfte in Osnabrück. Flexibel buchbar, fair kalkuliert und professionell betreut.",
    image: "https://images.pexels.com/photos/5563473/pexels-photo-5563473.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  }
];

export const companyStructure = {
  holding: {
    name: "immoriya Projektentwicklung GmbH",
    description: "Holding und strategische Führung der Unternehmensgruppe",
    operations: [
      "Monteursvermietung",
      "Vermietung eigener und angemieteter Einheiten"
    ]
  },
  subsidiaries: [
    {
      name: "Energiya GmbH",
      ownership: "100%",
      focus: "Sanierungen für Dritte, energetische Sanierung und hochwertiger Ausbau",
      services: [
        "Energetische Sanierung",
        "Dach- und Innenausbau",
        "Modernisierung",
        "KfW-Förderberatung"
      ]
    },
    {
      name: "MK Immobilienverwaltung vv GmbH",
      ownership: "100%",
      focus: "Verwaltung eigener Wohn- und Gewerbeimmobilien sowie Kurzzeitvermietung",
      services: [
        "Immobilienverwaltung",
        "Mieterbetreuung",
        "Kurzzeitvermietung",
        "Objektoptimierung"
      ]
    },
    {
      name: "MYNAH GmbH",
      ownership: "51%",
      focus: "Immobilienhandel und Fix & Flip Projekte",
      services: [
        "Immobilienankauf",
        "Fix & Flip",
        "Objektbewertung",
        "Investorenbetreuung"
      ]
    }
  ]
};

export const whyImmoriya = [
  {
    title: "Unternehmerischer Weitblick",
    description: "Wir denken und handeln langfristig. Jede Investitionsentscheidung wird aus strategischer Sicht bewertet – für nachhaltigen Wertzuwachs und stabile Erträge.",
    icon: "Target"
  },
  {
    title: "Lokale Marktkenntnis",
    description: "Osnabrück ist unser Zuhause. Wir kennen die Stadtteile, Entwicklungspotenziale und Marktmechanismen aus jahrelanger Erfahrung vor Ort.",
    icon: "MapPin"
  },
  {
    title: "Schnelle Entscheidungswege",
    description: "Als inhabergeführte Gruppe können wir schnell und pragmatisch entscheiden. Keine langen Abstimmungsschleifen – dafür direkte Kommunikation und zügige Umsetzung.",
    icon: "Zap"
  },
  {
    title: "Gesamtkompetenz aus einer Hand",
    description: "Von der ersten Projektidee bis zur laufenden Verwaltung – unsere Holding-Struktur deckt alle Phasen des Immobilien-Lebenszyklus ab.",
    icon: "Layers"
  },
  {
    title: "Vertrauensvolle Zusammenarbeit",
    description: "Immobilien sind Vertrauenssache. Wir setzen auf persönliche Beziehungen, transparente Kommunikation und verlässliche Partnerschaft auf Augenhöhe.",
    icon: "Handshake"
  }
];

export const projects = [
  {
    id: 1,
    title: "Neubau Mehrfamilienhaus",
    location: "Osnabrück-Innenstadt",
    type: "Neubau",
    status: "In Planung",
    description: "Modernes Mehrfamilienhaus mit 12 Wohneinheiten und energieeffizienter Bauweise im Herzen von Osnabrück.",
    image: "https://images.unsplash.com/photo-1698949042517-875f7493ffe2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85",
    year: "2025"
  },
  {
    id: 2,
    title: "Altbausanierung",
    location: "Osnabrück-Haste",
    type: "Sanierung",
    status: "In Umsetzung",
    description: "Kernsanierung eines denkmalgeschützten Altbaus mit 8 Wohneinheiten unter Berücksichtigung historischer Bausubstanz.",
    image: "https://images.unsplash.com/photo-1636163232015-7be35ebf9be7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHw0fHxidWlsZGluZyUyMHJlbm92YXRpb258ZW58MHx8fHwxNzc1MjQ2OTU3fDA&ixlib=rb-4.1.0&q=85",
    year: "2024-2025"
  },
  {
    id: 3,
    title: "Energetische Modernisierung",
    location: "Georgsmarienhütte",
    type: "Energetische Sanierung",
    status: "Abgeschlossen",
    description: "Vollständige energetische Sanierung mit neuer Dämmung, Heizungsanlage und Fenstern. KfW-gefördert.",
    image: "https://images.unsplash.com/photo-1585082645979-47c2d05bd159?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85",
    year: "2024"
  },
  {
    id: 4,
    title: "Gewerbeimmobilie",
    location: "Osnabrück-Nahne",
    type: "Projektentwicklung",
    status: "In Planung",
    description: "Entwicklung einer modernen Gewerbeimmobilie mit flexiblen Büro- und Lagerflächen.",
    image: "https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85",
    year: "2025"
  },
  {
    id: 5,
    title: "Dachgeschossausbau",
    location: "Bad Iburg",
    type: "Ausbau",
    status: "Abgeschlossen",
    description: "Hochwertiger Ausbau eines ungenutzten Dachgeschosses zu drei modernen Wohnungen.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHx8MTc3NTI0MDU5M3ww&ixlib=rb-4.1.0&q=85",
    year: "2024"
  },
  {
    id: 6,
    title: "Wohnkomplex",
    location: "Melle",
    type: "Neubau",
    status: "In Planung",
    description: "Neubau eines Wohnkomplexes mit 24 Einheiten und gemeinschaftlichen Außenanlagen.",
    image: "https://images.unsplash.com/photo-1698949042371-65ca368e0a6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGdlcm1hbnl8ZW58MHx8fHwxNzc1MjQ2OTQ0fDA&ixlib=rb-4.1.0&q=85",
    year: "2025-2026"
  }
];

export const faqs = {
  projektentwicklung: [
    {
      question: "Wie läuft eine Projektentwicklung bei immoriya ab?",
      answer: "Wir begleiten Sie von der ersten Standortanalyse über die Baugenehmigung bis zur schlüsselfertigen Übergabe. Unser Prozess umfasst Machbarkeitsstudien, Finanzierungskonzepte, Planungskoordination und Projektsteuerung."
    },
    {
      question: "Übernehmen Sie auch die Vermarktung entwickelter Objekte?",
      answer: "Ja, die Vermarktung ist integraler Bestandteil unserer Projektentwicklung. Wir entwickeln zielgruppengerechte Vermarktungskonzepte und begleiten den Verkauf bis zur Übergabe."
    },
    {
      question: "Welche Objekttypen entwickeln Sie?",
      answer: "Wir konzentrieren uns auf Wohnimmobilien (Mehrfamilienhäuser, Wohnkomplexe) und Gewerbeimmobilien in Osnabrück und Umgebung."
    }
  ],
  sanierung: [
    {
      question: "Führen Sie auch Teilsanierungen durch?",
      answer: "Ja, von der kompletten Kernsanierung bis zur gezielten Teilmodernisierung – wir passen unser Leistungsspektrum an Ihre Anforderungen an."
    },
    {
      question: "Arbeiten Sie mit Denkmalschutz-Auflagen?",
      answer: "Unsere Erfahrung umfasst auch denkmalgeschützte Objekte. Wir kennen die besonderen Anforderungen und haben bewährte Partnerschaften mit Spezialhandwerkern."
    },
    {
      question: "Wie lange dauert eine Sanierung?",
      answer: "Die Dauer hängt vom Umfang ab. Eine Teilsanierung kann wenige Wochen dauern, eine Kernsanierung mehrere Monate. Wir erstellen realistische Zeitpläne und halten Sie über den Fortschritt auf dem Laufenden."
    }
  ],
  immobilienhandel: [
    {
      question: "Kaufen Sie jede Immobilie an?",
      answer: "Wir bewerten jedes Objekt individuell auf Entwicklungspotenzial, Lage und Marktchancen. Nicht jede Immobilie passt zu unserer Strategie."
    },
    {
      question: "Wie schnell können Sie eine Kaufentscheidung treffen?",
      answer: "Dank unserer schlanken Entscheidungsstrukturen können wir oft innerhalb weniger Tage eine verbindliche Zusage geben."
    },
    {
      question: "Arbeiten Sie auch mit privaten Investoren zusammen?",
      answer: "Ja, wir vermitteln auch geeignete Objekte an private Investoren und begleiten diese bei der Kaufabwicklung."
    }
  ]
};

export const testimonials = [
  {
    name: "Michael Schmidt",
    role: "Eigentümer",
    text: "Die energetische Sanierung unseres Mehrfamilienhauses wurde von Energiya professionell und termingerecht umgesetzt. Die Energiekosten sind deutlich gesunken.",
    rating: 5
  },
  {
    name: "Petra Müller",
    role: "Investorin",
    text: "Immoriya hat unser Objekt schnell bewertet und ein faires Angebot gemacht. Die Abwicklung war unkompliziert und transparent.",
    rating: 5
  },
  {
    name: "Thomas Weber",
    role: "Bauherr",
    text: "Von der Planung bis zur Übergabe – das Team von immoriya hat unser Neubauprojekt professionell begleitet. Jederzeit wieder.",
    rating: 5
  }
];
