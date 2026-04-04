// Updated Mock-Daten mit klarer Holding-Struktur

export const companyInfo = {
  holding: {
    name: "immoriya Projektentwicklung GmbH",
    shortName: "immoriya",
    role: "Holding & Strategische Führung",
    tagline: "Immobilienwerte entwickeln. In Osnabrück.",
    description: "Die immoriya Projektentwicklung GmbH ist die Muttergesellschaft und strategische Holding der Unternehmensgruppe. Wir führen die operative Vermietung eigener Einheiten und Monteurzimmer durch.",
    address: {
      street: "Mindener Straße 336",
      zip: "49086",
      city: "Osnabrück",
      country: "Deutschland"
    },
    contact: {
      phone: "+49 172 560 66 23",
      email: "mariya@immoriya.de"
    },
    legal: {
      ceo: "Mariya Kurska",
      registerCourt: "Amtsgericht Osnabrück",
      registerNumber: "HRB 213031",
      vatId: "DE [Nummer folgt]",
      capital: "25.000 €"
    },
    directOperations: [
      {
        title: "Monteursvermietung",
        description: "Komfortable Unterkünfte für Fachkräfte und Monteure in Osnabrück"
      },
      {
        title: "Vermietung eigener Einheiten",
        description: "Private Vermietung von eigenen und angemieteten Wohn- und Gewerbeimmobilien"
      }
    ]
  },
  
  subsidiaries: [
    {
      id: "energiya",
      name: "Energiya GmbH",
      ownership: "100%",
      slug: "energiya",
      tagline: "Energetische Sanierung & Modernisierung",
      focus: "Spezialisiert auf Sanierungen für Dritte, energetische Sanierung und hochwertigen Ausbau",
      description: "Energiya ist die spezialisierte Einheit für alle energetischen Modernisierungen und Sanierungsvorhaben. Wir realisieren KfW-geförderte Projekte und hochwertige Ausbauten.",
      address: {
        street: "Pagenstecherstraße 65 A",
        zip: "49090",
        city: "Osnabrück",
        country: "Deutschland"
      },
      contact: {
        phone: "+49 172 560 66 23",
        email: "kontakt@energiya.immoriya.de"
      },
      legal: {
        ceo: "Mariya Düselder",
        registerCourt: "Amtsgericht Osnabrück",
        registerNumber: "HRB 222340",
        established: "2021"
      },
      services: [
        "Energetische Sanierung",
        "Wärmepumpen-Installation",
        "Dämmung & Fassadensanierung",
        "Dachausbau & Innenausbau",
        "Photovoltaikanlagen",
        "KfW-Förderberatung",
        "Heizungsmodernisierung",
        "Fenster- und Türenerneuerung"
      ],
      color: "#10B981"
    },
    {
      id: "mk",
      name: "MK Immobilienverwaltung vv GmbH",
      ownership: "100%",
      slug: "mk-verwaltung",
      tagline: "Professionelle Immobilienverwaltung",
      focus: "Verwaltung eigener Wohn- und Gewerbeimmobilien sowie Kurzzeitvermietung",
      description: "Die MK Immobilienverwaltung verwaltet den Immobilienbestand der Gruppe professionell und effizient. Von der Mieterbetreuung bis zur Objektoptimierung.",
      address: {
        street: "Mindener Straße 336",
        zip: "49086",
        city: "Osnabrück",
        country: "Deutschland"
      },
      contact: {
        phone: "+49 172 560 66 23",
        email: "verwaltung@immoriya.de"
      },
      legal: {
        ceo: "Mariya Düselder",
        registerCourt: "Amtsgericht Osnabrück",
        registerNumber: "HRB 215214"
      },
      services: [
        "Verwaltung von Wohnimmobilien",
        "Verwaltung von Gewerbeimmobilien",
        "Mieterbetreuung & Akquise",
        "Kurzzeitvermietung",
        "Monteurzimmer-Verwaltung",
        "Instandhaltungsmanagement",
        "Objektoptimierung",
        "Nebenkostenabrechnung"
      ],
      color: "#3B82F6"
    },
    {
      id: "mynah",
      name: "MYNAH GmbH",
      ownership: "51%",
      slug: "mynah",
      tagline: "Immobilienhandel & Projektentwicklung",
      focus: "Immobilienhandel, Fix & Flip Projekte und Projektentwicklung",
      description: "MYNAH fokussiert sich auf den strategischen Immobilienhandel, Fix & Flip Projekte und die Entwicklung von Bestandsimmobilien mit Wertsteigerungspotenzial.",
      address: {
        street: "Mindener Straße 336",
        zip: "49086",
        city: "Osnabrück",
        country: "Deutschland"
      },
      contact: {
        phone: "+49 172 560 66 23",
        email: "handel@immoriya.de"
      },
      legal: {
        ceo: "Mariya Düselder",
        registerCourt: "Amtsgericht Osnabrück",
        registerNumber: "HRB 219390",
        established: "2025"
      },
      services: [
        "Immobilienankauf",
        "Fix & Flip Projekte",
        "Objektbewertung & Marktanalyse",
        "Projektentwicklung",
        "Investorenbetreuung",
        "Entwicklungspotenzial-Analyse",
        "Verkauf entwickelter Objekte",
        "Neubau-Projektierung"
      ],
      color: "#F59E0B"
    }
  ]
};

export const heroSlides = [
  {
    image: "https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/tyz0xdgq_ich.jpeg",
    title: "Mariya Kurska",
    subtitle: "Geschäftsführerin immoriya Holding",
    description: "Mit Weitblick und unternehmerischer Stärke schaffen wir nachhaltige Immobilienwerte in Osnabrück."
  },
  {
    image: "https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/sfx7w575_ich2.jpeg",
    title: "Kompetenz & Erfahrung",
    subtitle: "Ihr Partner für Immobilien",
    description: "Persönliche Betreuung auf Geschäftsführungsebene – ohne lange Abstimmungswege."
  },
  {
    image: "https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/22g2bs60_ich3.jpeg",
    title: "Lokale Verwurzelung",
    subtitle: "Osnabrück ist unser Zuhause",
    description: "Wir kennen den Markt, die Stadtteile und die Menschen. Diese Nähe macht den Unterschied."
  },
  {
    image: "https://customer-assets.emergentagent.com/job_gruppe-osnabrueck/artifacts/l2kix40a_ich4.jpeg",
    title: "Vertrauensvolle Partnerschaft",
    subtitle: "Auf Augenhöhe",
    description: "Transparenz, Ehrlichkeit und schnelle Entscheidungen prägen unsere Zusammenarbeit."
  }
];

export const projectPlaceholders = [
  {
    id: 1,
    title: "Referenzprojekt wird geladen...",
    location: "Osnabrück",
    type: "Projektentwicklung",
    status: "Platzhalter",
    description: "Hochwertige Projektbilder und Details folgen in Kürze.",
    image: "https://images.unsplash.com/photo-1698949042517-875f7493ffe2",
    year: "2024-2026"
  },
  {
    id: 2,
    title: "Referenzprojekt wird geladen...",
    location: "Osnabrück",
    type: "Sanierung",
    status: "Platzhalter",
    description: "Hochwertige Projektbilder und Details folgen in Kürze.",
    image: "https://images.unsplash.com/photo-1636163232015-7be35ebf9be7",
    year: "2024-2026"
  },
  {
    id: 3,
    title: "Referenzprojekt wird geladen...",
    location: "Osnabrück",
    type: "Energetische Sanierung",
    status: "Platzhalter",
    description: "Hochwertige Projektbilder und Details folgen in Kürze.",
    image: "https://images.unsplash.com/photo-1585082645979-47c2d05bd159",
    year: "2024-2026"
  },
  {
    id: 4,
    title: "Referenzprojekt wird geladen...",
    location: "Osnabrück",
    type: "Neubau",
    status: "Platzhalter",
    description: "Hochwertige Projektbilder und Details folgen in Kürze.",
    image: "https://images.unsplash.com/photo-1695067440629-b5e513976100",
    year: "2024-2026"
  },
  {
    id: 5,
    title: "Referenzprojekt wird geladen...",
    location: "Osnabrück",
    type: "Ausbau",
    status: "Platzhalter",
    description: "Hochwertige Projektbilder und Details folgen in Kürze.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    year: "2024-2026"
  },
  {
    id: 6,
    title: "Referenzprojekt wird geladen...",
    location: "Osnabrück",
    type: "Wohnkomplex",
    status: "Platzhalter",
    description: "Hochwertige Projektbilder und Details folgen in Kürze.",
    image: "https://images.unsplash.com/photo-1698949042371-65ca368e0a6a",
    year: "2024-2026"
  }
];

export const companyValues = [
  {
    title: "Unternehmerisch",
    description: "Wir denken langfristig, entscheiden schnell und handeln pragmatisch.",
    icon: "Target"
  },
  {
    title: "Verlässlich",
    description: "Transparenz, Ehrlichkeit und Partnerschaft auf Augenhöhe.",
    icon: "Handshake"
  },
  {
    title: "Lokal verwurzelt",
    description: "Osnabrück ist unser Zuhause. Wir kennen den Markt wie kein anderer.",
    icon: "MapPin"
  },
  {
    title: "Kompetent",
    description: "Expertise in allen Facetten des Immobiliengeschäfts.",
    icon: "Layers"
  }
];
