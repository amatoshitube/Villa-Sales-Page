import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

export type Language = 'EN' | 'DE' | 'FR';

export const translations = {
  EN: {
    // Navigation
    nav: {
      home: "Home",
      whyLombok: "Why Lombok",
      investment: "Investment",
      availableVillas: "Available Villas",
    },
    // Home
    home: {
      heroTitle: "Invest in Luxury Ocean-View Villas in Lombok",
      heroSub: "Fully detached villas | Private Pool | Ocean view",
      requestBrochure: "Request Full Brochure & ROI Details",
      villasTitle: "Modern Tropical Villas Designed for Long-Term Value",
      villasDesc: "Luxury tropical villas designed for privacy, durability and strong rental appeal.",
      keyFeatures: "Key Features:",
      amenities: "On-site Amenities:",
      featuresList: [
        "2-Bedroom Villas with En-suite Bathrooms",
        "Private Infinity Pool",
        "Open-Plan Living & Western Kitchen",
        "Total Privacy Design (Standalone Villas)",
        "High-End Natural Materials",
        "Designed for Efficient Management and a Great Guest Experience"
      ],
      amenitiesList: [
        "Ocean-View Café & Lounge (High-quality breakfasts and light lunches)",
        "Private Parking for Each Villa"
      ],
      price: "Price",
      livingArea: "Living Area",
      deck: "Deck",
      floorPlan: "Floor Plan",
      viewZoom: "View / Zoom",
      paymentScheduleNote: "Payment schedule and contract terms available in the brochure.",
      investmentTitle: "Why This Investment Is Unique",
      uniqueFeatures: [
        {
          title: "High Capital Appreciation",
          desc: "Early entry into a booming Lombok market with projected land value increase of 15–20% per year."
        },
        {
          title: "Flexible Ownership & Management Options",
          desc: "Autonomous management, Revenue Share or Guaranteed Income – you choose your level of involvement."
        },
        {
          title: "Legal & Notary Support",
          desc: "All legal and bureaucratic steps are handled by a certified Indonesian notary, so you can invest safely from anywhere in the world."
        },
        {
          title: "Limited Availability & Tourism Growth",
          desc: ["Limited opportunity: only 2 ocean-view villas left.", "Visitor numbers are surging with new Moto GP circuit and international airport expansion."]
        }
      ],
      strategiesTitle: "Investment Strategies",
      strategiesDesc: "Flexible ownership models designed to match your financial goals and lifestyle. Choose between active control, passive income or guaranteed returns.",
      roiSnapshot: "ROI Snapshot",
      upsideScenario: "(Upside Scenario)",
      seeFullModel: "See Full ROI Model & Assumptions",
      remainingVillas: "Only 2 villas remaining",
      formTitle: "Request Investment Deck",
      formSub: "Receive the full brochure, detailed ROI scenarios and floor plans via email or WhatsApp.",
      formName: "Full Name",
      formEmail: "Email Address",
      formPhone: "Phone Number",
      formWhatsApp: "Preferred contact method",
      formSubmit: "Send me the Investment Deck",
      formSuccess: "Brochure Requested",
      formSuccessDesc: "We'll send the investment deck to your email shortly."
    },
    // Why Lombok
    whyLombok: {
      heroTitle: "Lombok is Rising",
      heroSub: "A rare blend of natural beauty and government-backed tourism infrastructure. Built for long-term demand.",
      priorityDestination: "One of Indonesia's Five Super Priority Tourism Destinations (Mandalika, South Lombok).",
      source: "Source",
      viewModel: "View Investment Model",
      requestBrochure: "Request Brochure",
      baliComparison: "\"The 'Bali of 20 years ago'—but with infrastructure from day one.\"",
      baliDesc1: "Lombok combines untouched coastline, world-class surf and a fast-growing tourism ecosystem supported by national-level destination development.",
      baliDesc2: "The difference: Lombok’s growth is being accelerated by planned destination development and infrastructure upgrades, rather than purely organic demand.",
      mattersDesc: "Government-backed destination development means lower friction for travelers and stronger long-term demand for quality stays.",
      mattersTitle: "Why this matters to investors:",
      mattersCards: [
        { title: "Better access", desc: "Improved connectivity and infrastructure typically reduce travel friction and support higher occupancy." },
        { title: "Destination visibility", desc: "Recurring international events and national promotion increase awareness and demand." },
        { title: "Long-term positioning", desc: "Priority destinations tend to receive sustained attention on planning, services and visitor experience." }
      ],
      institutionalTitle: "Massive Institutional Support",
      institutionalDesc: "Lombok's Mandalika area is being developed as a strategic tourism destination, supported by large-scale infrastructure and international events that bring global visibility and recurring visitor demand.",
      institutionalQuote: "Mandalika is developed as part of Indonesia's national tourism push, commonly known as the \"10 New Balis\" initiative and is also one of the country's Five Super Priority Destinations.",
      institutionalPoints: [
        "Mandalika SEZ destination development (ITDC)",
        "International motorsport events (MotoGP) driving visibility",
        "MotoGP Mandalika 2024 attracted ~120,000 spectators (reported)",
        "Long-term tourism positioning beyond Bali"
      ],
      connectivityTitle: "Easier to Reach Than Ever",
      connectivityDesc: "Lombok Airport served 2.36M+ passengers in 2024, with infrastructure ready for international operations.",
      trendingTitle: "Tourism Trending Upward",
      trendingDesc: "Official statistics track foreign visitor arrivals through Lombok’s main gateway, providing transparent month-by-month signals of growing demand.",
      visitTitle: "What to Visit",
      visitSub: "A destination with depth—not just beach.",
      spots: {
        rinjani: { title: "Mount Rinjani", desc: "Lombok’s iconic crater lake and mountain ridge views." },
        adventure: { title: "Adventure & Sports", desc: "Open coastal views and outdoor activities, from paragliding to beach rides." },
        snorkeling: { title: "Snorkeling & Diving", desc: "Clear-water snorkeling with vibrant reefs and tropical marine life." },
        pinkBeach: { title: "Pink Beach", desc: "A rare shoreline with soft pink tones and clear, shallow water." },
        riceFields: { title: "Tetebatu Rice Fields", desc: "Green terraces and quiet countryside in the island’s interior." },
        waterfalls: { title: "Waterfalls", desc: "Jungle trails leading to tall waterfalls and cool natural pools." }
      },
      surfTitle: "World-Class Surf Breaks",
      surfDesc: "South Lombok is home to some of Asia's best surf spots. From beginner-friendly beach breaks to challenging reef breaks, Lombok attracts surfers from around the world year-round.",
      surfPoints: [
        "Desert Point — one of the world’s longest left-handers",
        "Gerupuk Bay — five breaks for all skill levels",
        "Are Guling Bay — known for relaxed beach days and seasonal surf"
      ],
      authenticTitle: "Authentic Island Life,",
      authenticHighlight: "Easy Modern Comfort",
      authenticDesc: "Lombok feels real, yet it’s easy for international travelers. Traditional Sasak culture and daily island life are still visible and lived. Nothing feels staged. At the same time, guests find everything for an effortless stay: quality dining, modern services and a smooth tourism ecosystem."
    },
    // Investment Strategies
    investment: {
      heroTitle: "Investment Strategies",
      heroSub: "Flexible ownership models designed to match your financial goals and lifestyle. Choose between active control, passive income or guaranteed returns.",
      strategies: [
        {
          title: "Self Management",
          tag: "Maximum Control",
          profit: "100%",
          profitLabel: "Profit",
          desc: "You own the villa and manage it entirely. Ideal for those who want a holiday home they can also rent out privately.",
          points: ["Full Usage Rights", "You Control Pricing", "Set Your Own Booking Rules"]
        },
        {
          title: "Revenue Share",
          tag: "Passive Income",
          profit: "80/20",
          profitLabel: "Split",
          desc: "We handle all marketing, guests and maintenance. You receive 80% of the rental profit. Completely hands-off.",
          points: ["Professional Management", "Global Marketing", "Enjoy your villa anytime — just block your dates in advance."]
        },
        {
          title: "Guaranteed Return",
          tag: "Predictable cashflow",
          profit: "€20,000",
          profitLabel: "/ Year",
          desc: "Fixed income guaranteed for the first 3 years, regardless of occupancy rates. We take all the risk.",
          points: ["Fixed Bankable Income", "Routine maintenance included", "3 Year Contract"],
          slotLeft: "Only 1 slot left"
        }
      ],
      roiTitle: "ROI & Cashflow Scenarios",
      roiSub: "Numbers you can verify. Conservative vs Upside scenarios.",
      netYieldWarning: "NET YIELD (NOT GROSS ROI): We show net yield—what you actually take home.",
      tabs: {
        self: "Self-managed",
        revenue: "Revenue share",
        guaranteed: "Guaranteed"
      },
      stats: {
        yield: "Estimated Net Yield *",
        income: "Annual Net Income",
        breakeven: "Break-even",
        guaranteedIncome: "Guaranteed annual income",
        duration: "Contract Duration"
      },
      table: {
        metric: "Metric",
        conservative: "Conservative",
        upside: "Upside"
      },
      worryFreeTitle: "Worry-Free Fixed Income",
      includedTitle: "Included (We Pay)",
      included: [
        "All Marketing & Booking Fees",
        "Daily Housekeeping & Staff",
        "Pool & Garden Maintenance",
        "Utilities (Water, Electricity, WiFi)",
        "Minor Repairs & Maintenance"
      ],
      responsibilitiesTitle: "Your Responsibilities",
      responsibilities: [
        "Annual Property Tax (~€100)",
        "Building Insurance (~€250)",
        "Enjoying your passive income"
      ],
      freedomTitle: "Complete Financial Freedom",
      freedomDesc: "With the self-managed option, you keep 100% of the revenue. You are responsible for marketing, guest communication, and paying staff salaries directly.",
      freedomPoints: ["Revenue", "Pricing", "Control", "Marketing"],
      yieldIncludeTitle: "* What does \"Estimated Net Yield\" include?",
      yieldInclude: ["OTA fees (18%)", "Operating costs", "Management fee (20% of operating profit)"],
      operatingCostsDesc: "Operating costs include: utilities, housekeeping, pool & garden, minor repairs and guest support.",
      appreciationNote: "Total Return includes a conservative land appreciation assumption (11%).",
      trustTitle: "Trust, Legal & Purchase Process",
      trustSub: "Clear steps, transparent documentation and end-to-end support for international buyers.",
      trustCards: [
        {
          title: "Legal & Notary",
          desc: "We guide you through the full legal process with clear documentation and notary support.",
          points: ["Freehold ownership", "Certified notary support for contracts and official steps", "Due diligence document package shared before signing"]
        },
        {
          title: "Build Timeline",
          desc: "Transparent milestones so you know what happens and when.",
          points: ["Site preparation & Structural works", "MEP & Interior finishes", "Final inspection & Handover"],
          note: "Full milestones shared in the brochure."
        },
        {
          title: "Step-by-Step Process",
          desc: "A simple, guided flow from brochure to handover.",
          points: ["Request brochure & model", "Private strategy call", "Reserve & Handover"]
        }
      ]
    },
    // Available Villas
    availableVillas: {
      heroTitle: "Available Villas",
      heroSub: "Explore our exclusive ocean-view villas. Meticulously designed for privacy, luxury and seamless indoor-outdoor living.",
      masterPlanTitle: "Master Plan",
      masterPlanSub: "Site layout showing the 2 remaining ocean-view villas positions.",
      galleryTitle: "Visual Gallery",
      floorPlansTitle: "Floor Plans",
      groundFloor: "Ground Floor",
      firstFloor: "First Floor",
      hotspotNote: "Click on the highlighted areas to view photos.",
      viewFullPlans: "View Full Size Plans",
      specsTitle: "Villa Specifications",
      specs: [
        "140m² Living Area",
        "32m² Pool Deck",
        "Private Infinity Pool",
        "2 Bedrooms (En-suite)",
        "Western Kitchen",
        "Fully Furnished Option",
        "High-speed Starlink Internet",
        "Emergency Generator (Full Power)",
        "Private Parking"
      ]
    },
    // Footer
    footer: {
      rights: "All rights reserved.",
      disclaimer: "Invest responsibly. Past performance is not indicative of future results.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact",
    }
  },
  DE: {
    // Navigation
    nav: {
      home: "Startseite",
      whyLombok: "Warum Lombok",
      investment: "Investment",
      availableVillas: "Verfügbare Villen",
    },
    // Home
    home: {
      heroTitle: "Investieren Sie in luxuriöse Villen mit Meerblick auf Lombok",
      heroSub: "Freistehende Villen | Privater Pool | Meerblick",
      requestBrochure: "Investment Deck anfordern",
      villasTitle: "Moderne tropische Villen – konzipiert für langfristigen Wert",
      villasDesc: "Luxuriöse tropische Villen – konzipiert für Privatsphäre, Langlebigkeit und eine starke Vermietbarkeit.",
      keyFeatures: "Ausstattungsmerkmale:",
      amenities: "Annehmlichkeiten vor Ort:",
      featuresList: [
        "2-Schlafzimmer-Villen mit Bad en suite",
        "Privater Infinity-Pool",
        "Offener Wohnbereich & Küche nach westlichem Standard",
        "Konzept für maximale Privatsphäre (freistehende Villen)",
        "Hochwertige natürliche Materialien",
        "Konzipiert für effizientes Management und ein hervorragendes Gästeerlebnis"
      ],
      amenitiesList: [
        "Café & Lounge mit Meerblick (hochwertiges Frühstück und leichte Lunchgerichte)",
        "Privater Stellplatz für jede Villa"
      ],
      price: "Preis",
      livingArea: "Wohnbereich",
      deck: "Terrasse",
      floorPlan: "Grundriss",
      viewZoom: "Ansehen / Zoom",
      paymentScheduleNote: "Zahlungsplan und Vertragsbedingungen sind im Investment Deck enthalten.",
      investmentTitle: "Warum dieses Investment einzigartig ist",
      uniqueFeatures: [
        {
          title: "Hohe Wertsteigerung",
          desc: "Früher Einstieg in einen stark wachsenden Markt auf Lombok, mit einer prognostizierten Steigerung der Grundstückswerte von 15–20% pro Jahr."
        },
        {
          title: "Flexible Eigentums- & Managementoptionen",
          desc: "Selbstverwaltung, Gewinnbeteiligung oder garantierte Auszahlungen – Sie entscheiden über Ihren Grad der Einbindung."
        },
        {
          title: "Rechtliche & notarielle Begleitung",
          desc: "Alle rechtlichen und bürokratischen Schritte werden von einem zertifizierten indonesischen Notar begleitet, sodass Sie von überall auf der Welt sicher investieren können."
        },
        {
          title: "Begrenzte Verfügbarkeit & Wachstum des Tourismus",
          desc: ["Begrenzte Gelegenheit: Nur noch 2 Villen mit Meerblick verfügbar.", "Die Besucherzahlen steigen deutlich – mit dem neuen MotoGP-Circuit und der Erweiterung des internationalen Flughafens."]
        }
      ],
      strategiesTitle: "Investmentstrategien",
      strategiesDesc: "Flexible Eigentumsmodelle, abgestimmt auf Ihre finanziellen Ziele und Ihren Lifestyle. Wählen Sie zwischen aktiver Kontrolle, passivem Einkommen oder garantierten Auszahlungen.",
      roiSnapshot: "ROI Überblick",
      upsideScenario: "(Optimistisches Szenario)",
      seeFullModel: "Investment Deck anfordern",
      remainingVillas: "Nur noch 2 Villen verfügbar",
      formTitle: "Investment Deck anfordern",
      formSub: "Erhalten Sie das vollständige Investment Deck, detaillierte ROI-Szenarien und Grundrisse per E-Mail oder WhatsApp.",
      formName: "Vollständiger Name",
      formEmail: "E-Mail-Adresse",
      formPhone: "Telefonnummer",
      formWhatsApp: "Bevorzugte Kontaktmethode",
      formSubmit: "Investment Deck anfordern",
      formSuccess: "Broschüre angefordert",
      formSuccessDesc: "Wir senden Ihnen das Investment Deck in Kürze per E-Mail zu."
    },
    whyLombok: {
      heroTitle: "Lombok ist im Aufstieg",
      heroSub: "Eine seltene Mischung aus natürlicher Schönheit und staatlich geförderter Tourismusinfrastruktur. Gebaut für langfristige Nachfrage.",
      priorityDestination: "Eines der fünf 'Super Priority' Tourismusziele Indonesiens (Mandalika, Süd-Lombok).",
      source: "Quelle",
      viewModel: "Investment-Modell ansehen",
      requestBrochure: "Broschüre anfordern",
      baliComparison: "„Das Bali von vor 20 Jahren“ – aber mit Infrastruktur vom ersten Tag an.",
      baliDesc1: "Lombok verbindet unberührte Küsten, erstklassige Surfspots und ein schnell wachsendes Tourismus-Ökosystem, unterstützt durch nationale Destinationsentwicklung.",
      baliDesc2: "Der Unterschied: Lomboks Wachstum wird durch geplante Destinationsentwicklung und Infrastrukturverbesserungen beschleunigt, nicht nur durch rein organische Nachfrage.",
      mattersDesc: "Staatlich geförderte Entwicklung bedeutet weniger Hürden für Reisende und eine stärkere langfristige Nachfrage nach hochwertigen Unterkünften.",
      mattersTitle: "Warum das für Investoren wichtig ist:",
      mattersCards: [
        { title: "Bessere Erreichbarkeit", desc: "Verbesserte Anbindung und Infrastruktur reduzieren typischerweise Reibung bei der Anreise und unterstützen eine höhere Auslastung." },
        { title: "Sichtbarkeit der Destination", desc: "Wiederkehrende internationale Events und nationale Promotion erhöhen Bekanntheit und Nachfrage." },
        { title: "Langfristige Positionierung", desc: "Prioritätsdestinationen erhalten häufig dauerhaft Aufmerksamkeit für Planung, Services und Besuchererlebnis." }
      ],
      institutionalTitle: "Starke institutionelle Unterstützung",
      institutionalDesc: "Lomboks Mandalika-Region wird als strategische Tourismusdestination entwickelt, unterstützt durch groß angelegte Infrastruktur und internationale Events, die globale Sichtbarkeit und wiederkehrende Besuchernachfrage schaffen.",
      institutionalQuote: "Mandalika ist Teil der nationalen Tourismusstrategie Indonesiens („10 New Balis“) und zählt zudem zu den fūnf „Super Priority Destinations“ des Landes.",
      institutionalPoints: [
        "Entwicklung der Sonderwirtschaftszone Mandalika (ITDC)",
        "Internationale Motorsport-Events (MotoGP) für globale Sichtbarkeit",
        "MotoGP Mandalika 2024 lockte ~120.000 Zuschauer an",
        "Langfristige Tourismus-Positionierung neben Bali"
      ],
      connectivityTitle: "Besser erreichbar als je zuvor",
      connectivityDesc: "Der Flughafen Lombok fertigte 2024 über 2,36 Mio. Passagiere ab und ist bereit für den internationalen Betrieb.",
      trendingTitle: "Tourismus-Trend zeigt nach oben",
      trendingDesc: "Offizielle Statistiken erfassen die Ankunft ausländischer Besucher und liefern transparente Signale für die wachsende Nachfrage.",
      visitTitle: "Sehenswürdigkeiten",
      visitSub: "Ein Reiseziel mit Tiefgang – nicht nur Strand.",
      spots: {
        rinjani: { title: "Vulkan Rinjani", desc: "Lomboks ikonischer Kratersee und spektakuläre Bergkämme." },
        adventure: { title: "Abenteuer & Sport", desc: "Küstenpanoramen und Outdoor-Aktivitäten von Paragliding bis zu Strandritten." },
        snorkeling: { title: "Schnorcheln & Tauchen", desc: "Kristallklares Wasser, lebendige Riffe und tropische Meeresbewohner." },
        pinkBeach: { title: "Pink Beach", desc: "Ein seltener Strand mit zartrosa Sand und flachem, klarem Wasser." },
        riceFields: { title: "Reisfelder von Tetebatu", desc: "Grüne Terrassen und idyllisches Landleben im Inselinneren." },
        waterfalls: { title: "Wasserfälle", desc: "Dschungelpfade zu hohen Wasserfällen und kühlen Naturpools." }
      },
      surfTitle: "Weltklasse-Surfspots",
      surfDesc: "Süd-Lombok beheimatet einige der besten Surfspots Asiens. Von anfängerfreundlichen Beachbreaks bis zu anspruchsvollen Riffwellen lockt Lombok ganzjährig Surfer weltweit an.",
      surfPoints: [
        "Desert Point — eine der längsten Linkswellen der Welt",
        "Gerupuk Bay — fünf Spots für alle Könnerstufen",
        "Are Guling Bay — bekannt für entspannte Strandtage und saisonalen Surf"
      ],
      authenticTitle: "Authentisches Inselleben, moderner Komfort – ganz unkompliziert",
      authenticHighlight: "",
      authenticDesc: "Lombok fühlt sich echt an, ist aber zugleich unkompliziert für internationale Reisende. Traditionelle Sasak-Kultur und der Inselalltag sind sichtbar und gelebter Alltag. Nichts wirkt inszeniert. Gleichzeitig finden Gäste alles für einen mühelosen Aufenthalt: gute Gastronomie, moderne Services und ein reibungslos funktionierendes Tourismus-Ökosystem."
    },
    investment: {
      heroTitle: "Investmentstrategien",
      heroSub: "Flexible Eigentumsmodelle, abgestimmt auf Ihre finanziellen Ziele und Ihren Lifestyle. Wählen Sie zwischen aktiver Kontrolle, passivem Einkommen oder garantierten Auszahlungen.",
      strategies: [
        {
          title: "Eigenverwaltung",
          tag: "Maximale Kontrolle",
          profit: "100%",
          profitLabel: "Gewinn",
          desc: "Sie besitzen die Villa und verwalten sie vollständig selbst. Ideal für alle, die eine Ferienimmobilie möchten und sie bei Bedarf auch privat vermieten wollen.",
          points: ["Volle Nutzungsrechte", "Preise selbst festlegen", "Eigene Buchungsregeln"]
        },
        {
          title: "Gewinnbeteiligung",
          tag: "Passives Einkommen",
          profit: "80/20",
          profitLabel: "Split",
          desc: "Wir übernehmen Marketing, Gästebetreuung und Instandhaltung. Sie erhalten 80% des Vermietungsgewinns. Vollständig ohne operativen Aufwand.",
          points: ["Professionelles Management", "Globales Marketing", "Eigennutzung jederzeit möglich"]
        },
        {
          title: "Garantierte Auszahlung",
          tag: "Planbarer Cashflow",
          profit: "20.000 €",
          profitLabel: "/ Jahr",
          desc: "Feste Auszahlung für die ersten 3 Jahre garantiert – unabhängig von der Auslastung. Wir tragen das gesamte Risiko.",
          points: ["Festes, bankfähiges Einkommen", "Wartung inklusive", "3-Jahres-Vertrag"],
          slotLeft: "Nur noch 1 Platz frei"
        }
      ],
      roiTitle: "ROI & Cashflow Szenarien",
      roiSub: "Zahlen, die Sie nachvollziehen können. Konservatives vs. optimistisches Szenario.",
      netYieldWarning: "NET YIELD (NOT GROSS ROI): Wir zeigen die Nettorendite – das, was Ihnen tatsächlich bleibt.",
      tabs: {
        self: "Eigenverwaltung",
        revenue: "Gewinnbeteiligung",
        guaranteed: "Garantierte Auszahlung"
      },
      stats: {
        yield: "Geschätzte Nettorendite *",
        income: "Jährliches Nettoeinkommen",
        breakeven: "Amortisationszeit",
        guaranteedIncome: "Garantiertes Jahreseinkommen",
        duration: "Vertragslaufzeit"
      },
      table: {
        metric: "Kennzahl",
        conservative: "Konservativ",
        upside: "Optimistisch"
      },
      worryFreeTitle: "Garantierte Auszahlung – sorgenfrei",
      includedTitle: "Inklusive (wir übernehmen)",
      included: [
        "gesamtes Marketing & alle Buchungsgebühren",
        "tägliches Housekeeping & Personal",
        "Pool- & Gartenpflege",
        "Nebenkosten",
        "kleinere Reparaturen"
      ],
      responsibilitiesTitle: "Ihre Verantwortung",
      responsibilities: [
        "jährliche Grundsteuer (ca. €100)",
        "Gebäudeversicherung (ca. €250)",
        "Ihre garantierte Auszahlung zu genießen"
      ],
      freedomTitle: "Vollständige finanzielle Freiheit",
      freedomDesc: "Bei der Eigenverwaltung behalten Sie 100% der Einnahmen. Sie sind für Marketing, Gäste und Personalgehälter selbst verantwortlich.",
      freedomPoints: ["Einnahmen", "Preisgestaltung", "Kontrolle", "Marketing"],
      yieldIncludeTitle: "* Was beinhaltet die \"Geschätzte Nettorendite\"?",
      yieldInclude: ["OTA-Gebühren (18%)", "Betriebskosten", "Managementgebühr (20% des Betriebsgewinns)"],
      operatingCostsDesc: "Betriebskosten umfassen: Nebenkosten, Reinigung, Pool & Garten, Reparaturen und Gästebetreuung.",
      appreciationNote: "Die Gesamtrendite beinhaltet eine konservative Annahme zur Bodenwertsteigerung (11%).",
      trustTitle: "Vertrauen, Recht & Kaufprozess",
      trustSub: "Klare Schritte, transparente Unterlagen und umfassende Unterstützung für internationale Käufer.",
      trustCards: [
        {
          title: "Recht & Notar",
          desc: "Wir führen Sie durch den gesamten Prozess mit klarer Dokumentation und notarieller Unterstützung.",
          points: ["Eigentumsrecht (Freehold)", "Zertifizierte notarielle Begleitung", "Due-Diligence-Paket vor Unterzeichnung"]
        },
        {
          title: "Bauzeitplan",
          desc: "Transparente Meilensteine, damit Sie wissen, was wann passiert.",
          points: ["Grundstücksvorbereitung & Rohbau", "Innenausbau & Technik", "Endabnahme & Übergabe"],
          note: "Vollständige Meilensteine im Investment Deck."
        },
        {
          title: "Schritt-für-Schritt",
          desc: "Ein einfacher, geführter Ablauf vom Investment Deck bis zur Übergabe.",
          points: ["Investment Deck anfordern", "Privates Gespräch (auf Englisch)", "Reservierung & Übergabe"]
        }
      ]
    },
    // Available Villas
    availableVillas: {
      heroTitle: "Verfügbare Villen",
      heroSub: "Entdecken Sie unsere exklusiven Villen mit Meerblick. Sorgfältig konzipiert für Privatsphäre, Luxus und nahtloses Indoor‑Outdoor‑Wohnen.",
      masterPlanTitle: "Lageplan",
      masterPlanSub: "Übersichtsplan mit den Positionen der 2 verbleibenden Villen mit Meerblick.",
      galleryTitle: "Bildergalerie",
      floorPlansTitle: "Grundrisse",
      groundFloor: "Erdgeschoss",
      firstFloor: "Obergeschoss",
      hotspotNote: "Klicken Sie auf die markierten Bereiche, um Fotos anzusehen.",
      viewFullPlans: "Pläne in voller Größe anzeigen",
      specsTitle: "Technische Daten der Villa",
      specs: [
        "140 m² Wohnfläche",
        "32 m² Pool‑Terrasse",
        "Privater Infinity‑Pool",
        "2 Schlafzimmer (Bad en suite)",
        "Küche nach westlichem Standard",
        "Option: vollständig möbliert",
        "High‑Speed‑Internet (Starlink)",
        "Notstromgenerator (volle Leistung)",
        "Privater Stellplatz"
      ]
    },
    // Footer
    footer: {
      rights: "Alle Rechte vorbehalten.",
      disclaimer: "Investieren Sie verantwortungsvoll. Die Wertentwicklung in der Vergangenheit ist kein verlässlicher Indikator für zukünftige Ergebnisse.",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      contact: "Kontakt",
    }
  },
  FR: {
    // Navigation
    nav: {
      home: "Accueil",
      whyLombok: "Pourquoi Lombok",
      investment: "Investissement",
      availableVillas: "Villas Disponibles",
    },
    // Home
    home: {
      heroTitle: "Investissez dans des villas de luxe avec vue sur la mer à Lombok",
      heroSub: "Villas indépendantes | Piscine privée | Vue sur la mer",
      requestBrochure: "Demander l'Investment Deck",
      villasTitle: "Villas tropicales modernes — conçues pour une valeur à long terme",
      villasDesc: "Villas tropicales de luxe conçues pour l'intimité, la durabilité et un fort attrait locatif.",
      keyFeatures: "Caractéristiques principales :",
      amenities: "Services sur place :",
      featuresList: [
        "Villas 2 chambres avec salles de bain en suite",
        "Piscine privée à débordement",
        "Pièce de vie ouverte & cuisine de style occidental",
        "Conception axée sur l’intimité (villas entièrement indépendantes)",
        "Matériaux naturels haut de gamme",
        "Conçues pour une gestion efficace et une excellente expérience client"
      ],
      amenitiesList: [
        "Café & lounge avec vue sur la mer (petits-déjeuners de qualité et déjeuners légers)",
        "Parking privé pour chaque villa"
      ],
      price: "Prix",
      livingArea: "Surface habitable",
      deck: "Terrasse",
      floorPlan: "Plan",
      viewZoom: "Voir / Zoomer",
      paymentScheduleNote: "Échéancier de paiement et conditions contractuelles disponibles nell'Investment Deck.",
      investmentTitle: "Pourquoi cet investissement est unique",
      uniqueFeatures: [
        {
          title: "Forte appréciation du capital",
          desc: "Entrée précoce sur un marché en plein essor à Lombok, avec une hausse projetée de la valeur du foncier de 15–20% par an."
        },
        {
          title: "Options flexibles de propriété & de gestion",
          desc: "Gestion autonome, partage des revenus ou paiement garanti – vous choisissez votre niveau d’implication."
        },
        {
          title: "Accompagnement juridique & notarial",
          desc: "Toutes les démarches juridiques et administratives sont prises en charge par un notaire indonésien certifié, afin que vous puissiez investir en toute sécurité, depuis n’importe où dans le monde."
        },
        {
          title: "Disponibilité limitée & croissance touristique",
          desc: ["Opportunité limitée : plus que 2 villas avec vue sur la mer disponibles.", "Le nombre de visiteurs progresse fortement grâce au nouveau circuit MotoGP et à l’extension de l’aéroport international."]
        }
      ],
      strategiesTitle: "Stratégies d'Investissement",
      strategiesDesc: "Modèles de propriété flexibles conçus pour répondre à vos objectifs financiers et à votre style de vie. Choisissez entre contrôle actif, revenus passifs ou rendements garantis.",
      roiSnapshot: "Aperçu du ROI",
      upsideScenario: "(Scénario Optimiste)",
      seeFullModel: "Demander l'Investment Deck",
      remainingVillas: "IL RESTE 2 VILLAS",
      formTitle: "Demander l’Investment Deck",
      formSub: "Recevez la brochure complète, des scénarios de ROI détaillés et les plans par e‑mail o WhatsApp.",
      formName: "Nom complet",
      formEmail: "Adresse e-mail",
      formPhone: "Numéro de téléphone",
      formWhatsApp: "Méthode de contact préférée",
      formSubmit: "Programmer un appel privé (en anglais)",
      formSuccess: "Brochure Demandée",
      formSuccessDesc: "Nous vous enverrons l'investment deck par e-mail sous peu."
    },
    // Why Lombok
    whyLombok: {
      heroTitle: "Lombok est en Essor",
      heroSub: "Un mélange rare de beauté naturelle et d'infrastructures touristiques soutenues par le gouvernement. Conçu pour une demande à long terme.",
      priorityDestination: "L'une des cinq destinations touristiques « Super Priority » d'Indonésie (Mandalika, Sud de Lombok).",
      source: "Source",
      viewModel: "Voir le Modèle d'Investissement",
      requestBrochure: "Demander la Brochure",
      baliComparison: "« Le “Bali d’il y a 20 ans” — avec une infrastructure dès le premier jour. »",
      baliDesc1: "Lombok réunit un littoral préservé, un surf de niveau mondial et un écosystème touristique en forte croissance, soutenu par un développement national des destinations.",
      baliDesc2: "La différence : la croissance de Lombok est accélérée par un développement planifié de la destination et des améliorations d’infrastructure, plutôt que par une demande purement organique.",
      mattersDesc: "Le développement des destinations soutenu par le gouvernement signifie moins de frictions pour les voyageurs et une demande plus forte à long terme pour des séjours de qualité.",
      mattersTitle: "Pourquoi c'est important pour les investisseurs :",
      mattersCards: [
        { title: "Meilleur accès", desc: "Une connectivité et des infrastructures améliorées réduisent généralement les frictions de voyage et soutiennent une meilleure occupation." },
        { title: "Visibilité de la destination", desc: "Des événements internationaux récurrents et la promotion nationale augmentent la notoriété et la demande." },
        { title: "Positionnement long terme", desc: "Les destinations prioritaires bénéficient souvent d’une attention durable sur la planification, les services et l’expérience visiteurs." }
      ],
      institutionalTitle: "Soutien institutionnel majeur",
      institutionalDesc: "La zone de Mandalika, à Lombok, est développée comme destination touristique stratégique, soutenue par des infrastructures à grande échelle et des événements internationaux qui apportent une visibilité mondiale et une demande récurrente.",
      institutionalQuote: "Mandalika s’inscrit dans la stratégie touristique nationale de l’Indonésie, souvent appelée l’initiative des « 10 New Balis », et fait également partie des fūnf « Super Priority Destinations » du pays.",
      institutionalPoints: [
        "Développement de la destination Mandalika SEZ (ITDC)",
        "Événements de sport automobile internationaux (MotoGP) stimulant la visibilité",
        "Le MotoGP Mandalika 2024 a attiré environ 120 000 spectateurs",
        "Positionnement touristique à long terme au-delà de Bali"
      ],
      connectivityTitle: "Plus facile à atteindre que jamais",
      connectivityDesc: "L'aéroport de Lombok a accueilli plus de 2,36 millions de passagers en 2024, avec des infrastructures prêtes per les opérations internationales.",
      trendingTitle: "Le tourisme est en hausse",
      trendingDesc: "Les statistiques officielles suivent les arrivées de visiteurs étrangers via la porte d'entrée principale de Lombok, fournissant des signaux transparents mois après mois de la demande croissante.",
      visitTitle: "Quoi visiter",
      visitSub: "Une destination avec de la profondeur — pas seulement la plage.",
      spots: {
        rinjani: { title: "Mont Rinjani", desc: "Le lac de cratère emblématique de Lombok et ses vues sur les crêtes de montagne." },
        adventure: { title: "Aventure & Sports", desc: "Vues côtières dégagées et activités de plein air, du parapente aux balades sur la plage." },
        snorkeling: { title: "Snorkeling & Plongée", desc: "Snorkeling en eau claire with des récifs vibrants et une vie marine tropicale." },
        pinkBeach: { title: "Pink Beach", desc: "Un rivage rare aux tons roses doux et aux eaux claires et peu profondes." },
        riceFields: { title: "Rizières de Tetebatu", desc: "Terrasses verdoyantes et campagne paisible à l'intérieur de l'île." },
        waterfalls: { title: "Cascades", desc: "Sentiers de jungle menant à de hautes cascades et à des piscines naturelles fraîches." }
      },
      surfTitle: "Spots de Surf de Classe Mondiale",
      surfDesc: "Le sud de Lombok abrite certains des meilleurs spots de surf d'Asie. Des vagues de beach accessibles aux débutants aux vagues de récif exigeantes, Lombok attire les surfeurs du monde entier toute l'année.",
      surfPoints: [
        "Desert Point — l’une des plus longues gauches du monde",
        "Gerupuk Bay — cinq vagues pour tous les niveaux",
        "Are Guling Bay — connue pour ses journées de détente à la plage et son surf saisonnier"
      ],
      authenticTitle: "Vie insulaire authentique,",
      authenticHighlight: "Confort moderne sans effort",
      authenticDesc: "Lombok est authentique, tout en restant simple pour les voyageurs internationaux. La culture sasak et la vie quotidienne de l'île sont visibles et vécues. Rien ne paraît mis en scène. En parallèle, les voyageurs trouvent tout ce qu'il faut pour un séjour fluide : restauration de qualité, services modernes et un écosystème touristique bien structuré."
    },
    // Investment Strategies
    investment: {
      heroTitle: "Stratégies d'Investissement",
      heroSub: "Modèles de propriété flexibles conçus pour répondre à vos objectifs financiers et à votre style de vie. Choisissez entre contrôle actif, revenus passifs ou rendements garantis.",
      strategies: [
        {
          title: "Gestion autonome",
          tag: "Contrôle Maximum",
          profit: "100% du bénéfice",
          profitLabel: "Profit",
          desc: "Vous possédez la villa et la gérez entièrement. Idéal si vous souhaitez une résidence de vacances que vous pouvez aussi louer en direct, de façon privée.",
          points: ["Droits d'utilisation complets", "Vous contrôlez les prix", "Définissez vos propres règles de réservation"]
        },
        {
          title: "Partage des revenus",
          tag: "Revenus passifs",
          profit: "80/20",
          profitLabel: "Split",
          desc: "Nous gérons le marketing, les voyageurs et la maintenance. Vous recevez 80% du bénéfice locatif. Sans contrainte opérationnelle.",
          points: ["Gestion professionnelle", "Marketing mondial", "Profitez de votre villa quand vous le souhaitez."]
        },
        {
          title: "Paiement garanti",
          tag: "Cashflow prévisible",
          profit: "20 000 €",
          profitLabel: "/ An",
          desc: "Paiement garanti pendant les 3 premières années, quel que soit le taux d'occupation. Nous assumons le risque.",
          points: ["Revenu fixe bancable", "Maintenance de routine incluse", "Contrat de 3 ans"],
          slotLeft: "Plus qu'un créneau disponible"
        }
      ],
      roiTitle: "Scénarios de ROI & Cashflow",
      roiSub: "Des chiffres que vous pouvez vérifier. Scénarios Conservateur vs Optimiste.",
      netYieldWarning: "NET YIELD (NOT GROSS ROI) : Nous présentons le rendement net — ce qui vous revient réellement.",
      tabs: {
        self: "Gestion autonome",
        revenue: "Partage des revenus",
        guaranteed: "Paiement garanti"
      },
      stats: {
        yield: "Rendement Net Estimé *",
        income: "Revenu Net Annuel",
        breakeven: "Seuil de rentabilité",
        guaranteedIncome: "Revenu annuel garanti",
        duration: "Durée du contrat"
      },
      table: {
        metric: "Indicateur",
        conservative: "Conservateur",
        upside: "Optimiste"
      },
      worryFreeTitle: "Revenu fixe, sans souci",
      includedTitle: "Inclus (nous payons)",
      included: [
        "Tous les frais de marketing & de réservation",
        "Housekeeping quotidien & personnel",
        "Entretien piscine & jardin",
        "Charges (Eau, Électricité, WiFi)",
        "Petites réparations & maintenance"
      ],
      responsibilitiesTitle: "Vos responsabilités",
      responsibilities: [
        "Taxe foncière annuelle (~€100)",
        "Assurance du bâtiment (~€250)",
        "Profiter de votre revenu passif"
      ],
      freedomTitle: "Liberté financière complète",
      freedomDesc: "Avec l'option de gestion autonome, vous conservez 100% des revenus. Vous êtes responsable du marketing, de la communication avec les voyageurs et du paiement direct des salaires du personnel.",
      freedomPoints: ["Revenu", "Tarification", "Contrôle", "Marketing"],
      yieldIncludeTitle: "* Que comprend le « Rendement Net Estimé » ?",
      yieldInclude: ["Frais OTA (18%)", "Coûts d'exploitation", "Frais de gestion (20% du bénéfice d'exploitation)"],
      operatingCostsDesc: "Les coûts d'exploitation comprennent : les charges, le ménage, la piscine & le jardin, les petites réparations et l'assistance aux voyageurs.",
      appreciationNote: "Le rendement total inclut une hypothèse conservatrice d'appréciation des terres (11%).",
      trustTitle: "Confiance, juridique & processus d’achat",
      trustSub: "Étapes claires, documentation transparente et accompagnement de bout en bout pour les acheteurs internationaux.",
      trustCards: [
        {
          title: "Juridique & Notaire",
          desc: "Nous vous guidons tout au long del processus juridique with una documentation claire and un soutien notarial.",
          points: ["Propriété en pleine propriété (Freehold)", "Soutien d'un notaire certifié per les contrats and les étapes officielles", "Dossier de diligence raisonnable partagé avant la signature"]
        },
        {
          title: "Calendrier de construction",
          desc: "Des jalons transparents per que vous sachiez ce qui se passe and quand.",
          points: ["Préparation del site & gros œuvre", "Fluides & finitions intérieures", "Inspection finale & remise des clés"],
          note: "Jalons complets partagés nell'Investment Deck."
        },
        {
          title: "Processus étape par étape",
          desc: "Un parcours simple and guidé, dell’Investment Deck alla remise des clés.",
          points: ["Demander l'investment deck", "Appel de stratégie privé", "Réservation & Remise des clés"]
        }
      ]
    },
    // Available Villas
    availableVillas: {
      heroTitle: "Villas Disponibles",
      heroSub: "Découvrez nos villas exclusives avec vue sur la mer. Conçues avec soin per l’intimité, le luxe and una vie indoor‑outdoor parfaitement fluide.",
      masterPlanTitle: "Plan d’ensemble",
      masterPlanSub: "Implantation del site montrant la position des 2 villas con vue sur la mer restantes.",
      galleryTitle: "Galerie visuelle",
      floorPlansTitle: "Plans",
      groundFloor: "Rez-de-chaussée",
      firstFloor: "Étage",
      hotspotNote: "Cliquez sur les zones surlignées per voir les photos.",
      viewFullPlans: "Voir les plans en plein format",
      specsTitle: "Spécifications de la villa",
      specs: [
        "140 m² surface habitable",
        "32 m² terrasse piscine",
        "Piscine privée à débordement",
        "2 chambres (salles de bain en suite)",
        "Cuisine de style occidental",
        "Option entièrement meublée",
        "Internet Starlink haut débit",
        "Générateur de secours (pleine puissance)",
        "Parking privé"
      ]
    },
    // Footer
    footer: {
      rights: "Tous droits réservés.",
      disclaimer: "Investissez de manière responsable. Les performances passées ne préjugent pas des résultats futurs.",
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation",
      contact: "Contact",
    }
  }
};

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations['EN'];
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('language') as Language) || 'EN';
    }
    return 'EN';
  });

  useEffect(() => {
    localStorage.setItem('language', lang);
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
