import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'EN' | 'DE' | 'FR';

export const translations = {
  EN: {
    nav: {
      home: "Home",
      whyLombok: "Why Lombok",
      investment: "Investment",
      availableVillas: "Available Villas",
      contact: "Private Call",
      cta: "Schedule Private Call"
    },
    home: {
      heroTitle: "Luxury Living, Elevated Returns",
      heroSub: "Prime Ocean View | High-Yield Returns | Fully Managed",
      heroCTA: "View Investment Deck",
      heroFeatures: [
        "13% Estimated Net Yield",
        "Prime Ocean View",
        "Fully Managed"
      ],
      visionTitle: "The Vision",
      visionSub: "A collection of architectural masterpieces nestled in the hills of Are Guling.",
      stats: [
        { label: "Villas Remaining", value: "2" },
        { label: "Construction Progress", value: "70%" },
        { label: "Distance to Beach", value: "500m" }
      ],
      villasTitle: "Modern Tropical Villas Designed for Long-Term Value",
      villasDesc: "Luxury tropical villas designed for privacy, durability and strong rental appeal.",
      keyFeatures: "Key Features:",
      featuresList: [
        "High-yield rental potential",
        "Prime location with ocean views",
        "Sustainable architectural design",
        "Full property management"
      ],
      amenities: "Amenities:",
      amenitiesList: [
        "Private infinity pool",
        "Modern designer kitchen",
        "Smart home features",
        "Tropical landscaping"
      ],
      livingArea: "Living Area",
      deck: "Pool & Deck",
      price: "Investment From",
      paymentScheduleNote: "Flexible payment schedule based on construction milestones.",
      floorPlan: "Floor Plan",
      viewZoom: "Click to enlarge",
      investmentTitle: "A Unique Investment Opportunity",
      uniqueFeatures: [
        { title: "High Appreciation", desc: "Lombok land values are growing at 11-15% annually." },
        { title: "Strong Yields", desc: "Estimated net yields of 13% based on conservative occupancy." },
        { title: "Legal Security", desc: "Full legal support and transparent ownership structures." },
        { title: "Sustainability", desc: "Built with eco-friendly materials and energy-efficient systems." }
      ],
      requestBrochure: "Request Brochure",
      strategiesTitle: "Investment Strategies",
      strategiesDesc: "Choose the model that best fits your financial goals.",
      roiSnapshot: "ROI Snapshot",
      upsideScenario: "Optimistic Scenario",
      seeFullModel: "See Full Model",
      remainingVillas: "Only 2 Villas Remaining",
      formTitle: "Start Your Investment Journey",
      formSub: "Fill out the form below to receive the full investment deck and schedule a private call.",
      formName: "Full Name",
      formWhatsApp: "Preferred Contact Method",
      formEmail: "Email Address",
      formPhone: "Phone Number",
      formSubmit: "Submit Request",
      formSuccess: "Request Sent",
      formSuccessDesc: "We will contact you shortly with the investment details."
    },
    investment: {
      heroTitle: "Investment Strategies",
      heroSub: "Flexible ownership models designed to meet your financial goals and lifestyle needs. Choose between active control, passive income, or guaranteed returns.",
      strategies: [
        {
          title: "Self-Managed",
          tag: "Maximum Control",
          profit: "100%",
          profitLabel: "of profit",
          desc: "You own and manage the villa yourself. Ideal for those who want a vacation home they can also rent out privately.",
          points: ["Full usage rights", "Control your own pricing", "Set your own booking rules"]
        },
        {
          title: "Revenue Share",
          tag: "Passive Income",
          profit: "80/20",
          profitLabel: "Split",
          desc: "We handle all marketing, guests, and maintenance. You receive 80% of the rental profit. Completely hands-off.",
          points: ["Professional Management", "Global Marketing", "Use your villa anytime — just block your dates."]
        },
        {
          title: "Guaranteed Return",
          tag: "Predictable Cashflow",
          profit: "€20,000",
          profitLabel: "/ Year",
          desc: "Fixed guaranteed income for the first 3 years, regardless of occupancy. We take the risk.",
          points: ["Bankable fixed income", "Routine maintenance included", "3-Year contract"],
          slotLeft: "ONLY 1 SLOT LEFT"
        }
      ],
      roiTitle: "ROI & Cashflow Scenarios",
      roiSub: "Numbers you can verify. Conservative vs Upside scenarios.",
      netYieldWarning: "NET YIELD (NOT GROSS ROI): We show net yield — what you actually receive.",
      tabs: {
        self: "Self-Managed",
        revenue: "Revenue Share",
        guaranteed: "Guaranteed"
      },
      stats: {
        yield: "Estimated Net Yield *",
        income: "Annual Net Income",
        breakeven: "Breakeven Point",
        guaranteedIncome: "Guaranteed Annual Income",
        duration: "Contract Duration"
      },
      table: {
        metric: "Metric",
        conservative: "Conservative",
        upside: "Optimist"
      },
      worryFreeTitle: "Worry-Free Fixed Income",
      includedTitle: "Included (We pay)",
      included: [
        "All marketing & booking fees",
        "Daily housekeeping & staff",
        "Pool & garden maintenance",
        "Utilities (Water, Electricity, WiFi)",
        "Minor repairs & maintenance"
      ],
      responsibilitiesTitle: "Your Responsibilities",
      responsibilities: [
        "Annual property tax (~€100)",
        "Building insurance (~€250)",
        "Enjoying your passive income"
      ],
      freedomTitle: "Complete Financial Freedom",
      freedomDesc: "With the Self-Managed option, you keep 100% of the revenue. You are responsible for marketing, guest communication, and paying staff salaries directly.",
      freedomPoints: ["Revenue", "Pricing", "Control", "Marketing"],
      yieldIncludeTitle: "* What does \"Estimated Net Yield\" include?",
      yieldInclude: ["OTA Fees (18%)", "Operating Costs", "Management Fees (20% of Operating Profit)"],
      operatingCostsDesc: "Operating costs include: Utilities, Housekeeping, Pool & Garden, Minor Repairs, and Guest Support.",
      appreciationNote: "Total return includes a conservative 11% land appreciation assumption.",
      trustTitle: "Trust, Legal & Buying Process",
      trustSub: "Clear steps, transparent documentation, and end-to-end support for international buyers.",
      trustCards: [
        {
          title: "Legal & Notary",
          desc: "We guide you through the legal process with clear documentation and notary support.",
          points: ["Leasehold/HGB Ownership", "Certified Notary support for authenticated contracts", "Due Diligence folder shared before signing"]
        },
        {
          title: "Construction Timeline",
          desc: "Transparent milestones so you know what's happening and when.",
          points: ["Site Prep & Structural", "MEP & Interior Finishes", "Final Inspection & Handover"],
          note: "Full milestone details shared in Investment Deck."
        },
        {
          title: "Step-by-Step Process",
          desc: "A simple, guided flow from Investment Deck to Handover.",
          points: ["Request Investment Deck", "Private Strategy Call", "Reservation & Handover"]
        }
      ]
    },
    availableVillas: {
      heroTitle: "Available Villas",
      heroSub: "Discover our ocean-view villas in Lombok. Designed for seamless indoor-outdoor living.",
      masterPlanTitle: "Master Plan",
      masterPlanSub: "View the location of our 2 remaining luxury villas within the estate.",
      galleryTitle: "Visual Gallery",
      floorPlansTitle: "Floor Plans",
      groundFloor: "Ground Floor",
      firstFloor: "First Floor",
      hotspotNote: "Click highlighted areas to see the design",
      viewFullPlans: "View Full Plans",
      specsTitle: "Technical Details",
      specs: [
        "140 sqm Total Surface",
        "32 sqm Deck & Pool",
        "2 Bedrooms (En-suite)",
        "Sustainable Construction",
        "Fully Equipped Kitchen",
        "High-Speed Starlink Internet",
        "Local Natural Materials",
        "Private Parking",
        "Water Filtration System"
      ]
    },
    whyLombok: {
      heroTitle: "Why Lombok?",
      heroSub: "Beyond Bali: The next frontier for luxury tourism and high-yield real estate in Indonesia.",
      priorityDestination: "The 'Bali of 20 years ago', with infrastructure from day one.",
      source: "Source",
      viewModel: "View Investment Model",
      requestBrochure: "Request Brochure",
      baliComparison: "The Bali Comparison",
      baliDesc1: "Bali has become a mass destination. Lombok offers the same tropical beauty, but with a sense of space, exclusivity and untouched nature.",
      baliDesc2: "With the new Mandalika circuit and 'Super Priority Destination' status, Lombok is receiving unprecedented government attention.",
      mattersTitle: "Why this matters for investors:",
      mattersDesc: "Lombok is no longer a secret, it's a national priority.",
      mattersCards: [
        {
          title: "Better Access",
          desc: "The international airport and new roads reduce travel frictions."
        },
        {
          title: "Luxury Tourism",
          desc: "The government targets high-spending travelers, protecting asset values."
        },
        {
          title: "Long-term Positioning",
          desc: "Massive public investments are clear signals for future growth."
        }
      ],
      institutionalTitle: "Massive Institutional Support",
      institutionalDesc: "Lombok is part of the '10 New Balis', a national initiative to replicate Bali's success while avoiding overtourism.",
      institutionalQuote: "'We are building world-class infrastructure to support sustainable growth in Lombok.'",
      institutionalPoints: [
        "State-supported tourism infrastructure",
        "A national destination development policy",
        "ITDC investments in the Mandalika zone"
      ],
      connectivityTitle: "Connectivity",
      connectivityDesc: "Direct flights from Singapore, Australia, and major Indonesian hubs.",
      trendingTitle: "Trending Destination",
      trendingDesc: "Named among the top destinations by TripAdvisor and Lonely Planet.",
      visitTitle: "What to Visit",
      visitSub: "Discover the hidden gems of the island.",
      spots: {
        rinjani: {
          title: "Mount Rinjani",
          desc: "The second highest volcano in Indonesia, offering epic trekking."
        },
        adventure: {
          title: "Adventure & Sports",
          desc: "Paragliding, motocross and off-the-beaten-path hikes."
        },
        snorkeling: {
          title: "Snorkeling & Diving",
          desc: "Clear water snorkeling with vibrant marine life and untouched reefs."
        },
        pinkBeach: {
          title: "Pink Beach",
          desc: "One of the few natural pink sand beaches in the world."
        },
        riceFields: {
          title: "Tetebatu Rice Fields",
          desc: "Verdant landscapes and authentic local culture."
        },
        waterfalls: {
          title: "Waterfalls",
          desc: "Spectacular waterfalls hidden in the tropical jungle."
        }
      },
      surfTitle: "World-Class Surf Spots",
      surfDesc: "Lombok is famous for its consistent waves and fewer crowds than Bali.",
      surfPoints: [
        "Are Guling (our bay)",
        "Desert Point (Banko-Banko)",
        "Gerupuk Bay",
        "Mawi"
      ],
      authenticTitle: "Authentic Island Living,",
      authenticHighlight: "modern comfort",
      authenticDesc: "Lombok is authentic, yet remains simple for international travelers. Sasak culture and daily island life are visible and lived. Nothing feels staged. At the same time, travelers find everything they need for a seamless stay: fine dining, modern services and a well-structured tourism ecosystem."
    },
    footer: {
      rights: "All rights reserved.",
      disclaimer: "Invest responsibly. Past performance does not guarantee future results.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact"
    }
  },
  DE: {
    nav: {
      home: "Startseite",
      whyLombok: "Warum Lombok",
      investment: "Investment",
      availableVillas: "Verfügbare Villas",
      contact: "Privatgespräch",
      cta: "Termin vereinbaren"
    },
    home: {
      heroTitle: "Luxuriöses Wohnen, Erstklassige Renditen",
      heroSub: "Meerblick pur | Hohe Renditen | Vollständig verwaltet",
      heroCTA: "Investment-Deck ansehen",
      heroFeatures: [
        "13% Erwartete Nettorendite",
        "Bester Meerblick",
        "Vollständig verwaltet"
      ],
      visionTitle: "Die Vision",
      visionSub: "Eine Sammlung architektonischer Meisterwerke in den Hügeln von Are Guling.",
      stats: [
        { label: "Verbleibende Villen", value: "2" },
        { label: "Baufortschritt", value: "70%" },
        { label: "Entfernung zum Strand", value: "500m" }
      ],
      villasTitle: "Moderne tropische Villen für langfristigen Wert",
      villasDesc: "Luxuriöse tropische Villen, entworfen für Privatsphäre, Langlebigkeit und hohe Mietattraktivität.",
      keyFeatures: "Hauptmerkmale:",
      featuresList: [
        "Hohes Mietrenditepotenzial",
        "Erstklassige Lage mit Meerblick",
        "Nachhaltiges architektonisches Design",
        "Vollständiges Immobilienmanagement"
      ],
      amenities: "Annehmlichkeiten:",
      amenitiesList: [
        "Privater Infinity-Pool",
        "Moderne Designerküche",
        "Smart-Home-Funktionen",
        "Tropische Landschaftsgestaltung"
      ],
      livingArea: "Wohnfläche",
      deck: "Pool & Deck",
      price: "Investment ab",
      paymentScheduleNote: "Flexibler Zahlungsplan basierend auf Baufortschrittsmeilensteinen.",
      floorPlan: "Grundriss",
      viewZoom: "Klicken zum Vergrößern",
      investmentTitle: "Eine einzigartige Investmentmöglichkeit",
      uniqueFeatures: [
        { title: "Hohe Wertsteigerung", desc: "Die Grundstückswerte auf Lombok wachsen jährlich um 11-15%." },
        { title: "Starke Renditen", desc: "Geschätzte Nettorenditen von 13% basierend auf konservativer Belegung." },
        { title: "Rechtliche Sicherheit", desc: "Volle rechtliche Unterstützung und transparente Eigentumsstrukturen." },
        { title: "Nachhaltigkeit", desc: "Gebaut mit umweltfreundlichen Materialien und energieeffizienten Systemen." }
      ],
      requestBrochure: "Broschüre anfordern",
      strategiesTitle: "Investment-Strategien",
      strategiesDesc: "Wählen Sie das Modell, das am besten zu Ihren finanziellen Zielen passt.",
      roiSnapshot: "ROI-Snapshot",
      upsideScenario: "Optimistisches Szenario",
      seeFullModel: "Vollständiges Modell ansehen",
      remainingVillas: "Nur noch 2 Villen verfügbar",
      formTitle: "Starten Sie Ihre Investmentreise",
      formSub: "Füllen Sie das untenstehende Formular aus, um das vollständige Investment-Deck zu erhalten und ein privates Gespräch zu vereinbaren.",
      formName: "Vollständiger Name",
      formWhatsApp: "Bevorzugte Kontaktmethode",
      formEmail: "E-Mail-Adresse",
      formPhone: "Telefonnummer",
      formSubmit: "Anfrage absenden",
      formSuccess: "Anfrage gesendet",
      formSuccessDesc: "Wir werden Sie in Kürze mit den Investmentdetails kontaktieren."
    },
    investment: {
      heroTitle: "Investment-Strategien",
      heroSub: "Flexible Eigentumsmodelle, die auf Ihre finanziellen Ziele und Lebensstilbedürfnisse zugeschnitten sind. Wählen Sie zwischen aktiver Kontrolle, passivem Einkommen oder garantierten Renditen.",
      strategies: [
        {
          title: "Selbstverwaltet",
          tag: "Maximale Kontrolle",
          profit: "100%",
          profitLabel: "des Gewinns",
          desc: "Sie besitzen und verwalten die Villa selbst. Ideal für diejenigen, die ein Ferienhaus suchen, das sie auch privat vermieten können.",
          points: ["Volle Nutzungsrechte", "Eigene Preisgestaltung", "Eigene Buchungsregeln"]
        },
        {
          title: "Umsatzbeteiligung",
          tag: "Passives Einkommen",
          profit: "80/20",
          profitLabel: "Split",
          desc: "Wir kümmern uns um Marketing, Gäste und Wartung. Sie erhalten 80% des Mietgewinns. Vollständig passiv.",
          points: ["Professionelle Verwaltung", "Globales Marketing", "Eigennutzung jederzeit — einfach Termine blocken."]
        },
        {
          title: "Garantierte Rendite",
          tag: "Planbarer Cashflow",
          profit: "20.000 €",
          profitLabel: "/ Jahr",
          desc: "Festes garantiertes Einkommen für die ersten 3 Jahre, unabhängig von der Belegung. Wir übernehmen das Risiko.",
          points: ["Bankfähiges Festeinkommen", "Routinewartung inklusive", "3-Jahres-Vertrag"],
          slotLeft: "NUR NOCH 1 VILLA VERFÜGBAR"
        }
      ],
      roiTitle: "ROI & Cashflow Szenarien",
      roiSub: "Zahlen, die Sie überprüfen können. Konservative vs. Optimistische Szenarien.",
      netYieldWarning: "NETTO-RENDITE (NICHT BRUTTO-ROI): Wir zeigen die Nettorendite — was Sie tatsächlich erhalten.",
      tabs: {
        self: "Selbstverwaltet",
        revenue: "Umsatzbeteiligung",
        guaranteed: "Garantiert"
      },
      stats: {
        yield: "Erwartete Nettorendite *",
        income: "Jährliches Nettoeinkommen",
        breakeven: "Break-Even-Punkt",
        guaranteedIncome: "Garantiertes Jahreseinkommen",
        duration: "Vertragslaufzeit"
      },
      table: {
        metric: "Metrik",
        conservative: "Konservativ",
        upside: "Optimistisch"
      },
      worryFreeTitle: "Sorgenfreies Festeinkommen",
      includedTitle: "Inclus (Wir zahlen)",
      included: [
        "Alle Marketing- & Buchungsgebühren",
        "Tägliche Reinigung & Personal",
        "Pool- & Gartenpflege",
        "Nebenkosten (Wasser, Strom, WiFi)",
        "Kleinere Reparaturen & Wartung"
      ],
      responsibilitiesTitle: "Ihre Verantwortung",
      responsibilities: [
        "Jährliche Grundsteuer (~100 €)",
        "Gebäudeversicherung (~250 €)",
        "Ihr passives Einkommen genießen"
      ],
      freedomTitle: "Vollständige finanzielle Freiheit",
      freedomDesc: "Bei der selbstverwalteten Option behalten Sie 100% der Einnahmen. Sie sind für Marketing, Gästekommunikation und die direkte Bezahlung der Personalkosten verantwortlich.",
      freedomPoints: ["Einnahmen", "Preise", "Kontrolle", "Marketing"],
      yieldIncludeTitle: "* Was beinhaltet die \"Erwartete Nettorendite\"?",
      yieldInclude: ["OTA-Gebühren (18%)", "Betriebskosten", "Managementgebühren (20% des Betriebsgewinns)"],
      operatingCostsDesc: "Die Betriebskosten umfassen: Nebenkosten, Reinigung, Pool & Garten, kleinere Reparaturen und Gästebetreuung.",
      appreciationNote: "Die Gesamtrendite beinhaltet eine konservative Annahme von 11% Wertsteigerung des Grundstücks.",
      trustTitle: "Vertrauen, Recht & Kaufprozess",
      trustSub: "Klare Schritte, transparente Dokumentation und durchgehende Unterstützung für internationale Käufer.",
      trustCards: [
        {
          title: "Recht & Notar",
          desc: "Wir führen Sie mit klarer Dokumentation und notarieller Unterstützung durch den rechtlichen Prozess.",
          points: ["Leasehold/HGB Eigentum", "Zertifizierte notarielle Unterstützung für beglaubigte Verträge", "Due-Diligence-Ordner vor Unterzeichnung"]
        },
        {
          title: "Bauzeitplan",
          desc: "Transparente Meilensteine, damit Sie wissen, was wann passiert.",
          points: ["Grundstücksvorbereitung & Rohbau", "Installation & Innenausbau", "Endabnahme & Übergabe"],
          note: "Vollständige Details im Investment-Deck."
        },
        {
          title: "Schritt-für-Schritt Prozess",
          desc: "Ein einfacher, geführter Ablauf vom Investment-Deck bis zur Übergabe.",
          points: ["Investment-Deck anfordern", "Strategiegespräch", "Reservierung & Übergabe"]
        }
      ]
    },
    availableVillas: {
      heroTitle: "Verfügbare Villen",
      heroSub: "Entdecken Sie unsere Villen mit Meerblick in Lombok. Entworfen für nahtloses Indoor-Outdoor-Wohnen.",
      masterPlanTitle: "Masterplan",
      masterPlanSub: "Sehen Sie die Lage unserer 2 verbleibenden Luxusvillen innerhalb der Anlage.",
      galleryTitle: "Galerie",
      floorPlansTitle: "Grundrisse",
      groundFloor: "Erdgeschoss",
      firstFloor: "Obergeschoss",
      hotspotNote: "Klicken Sie auf markierte Bereiche, um das Design zu sehen",
      viewFullPlans: "Alle Pläne ansehen",
      specsTitle: "Technische Details",
      specs: [
        "140 m² Gesamtoberfläche",
        "32 m² Terrasse & Pool",
        "2 Schlafzimmer (En-suite)",
        "Nachhaltige Bauweise",
        "Voll ausgestattet Küche",
        "Starlink Highspeed-Internet",
        "Lokale Naturmaterialien",
        "Privater Parkplatz",
        "Wasserfiltersystem"
      ]
    },
    whyLombok: {
      heroTitle: "Warum Lombok?",
      heroSub: "Jenseits von Bali: Die nächste Grenze für Luxustourismus und renditestarke Immobilien in Indonesien.",
      priorityDestination: "Das 'Bali von vor 20 Jahren', mit Infrastruktur vom ersten Tag an.",
      source: "Quelle",
      viewModel: "Investmentmodell ansehen",
      requestBrochure: "Broschüre anfordern",
      baliComparison: "Der Vergleich mit Bali",
      baliDesc1: "Bali ist zu einem Massenziel geworden. Lombok bietet die gleiche tropische Schönheit, aber mit einem Gefühl von Weite, Exklusivität und unberührter Natur.",
      baliDesc2: "Mit der neuen Mandalika-Rennstrecke und dem Status als 'Super Priority Destination' genießt Lombok beispiellose staatliche Aufmerksamkeit.",
      mattersTitle: "Warum das für Investoren wichtig ist:",
      mattersDesc: "Lombok ist kein Geheimnis mehr, es ist eine nationale Priorität.",
      mattersCards: [
        {
          title: "Besserer Zugang",
          desc: "Der internationale Flughafen und neue Straßen reduzieren Reiseschwierigkeiten."
        },
        {
          title: "Luxustourismus",
          desc: "Die Regierung zielt auf zahlungskräftige Reisende ab und schützt so die Asset-Werte."
        },
        {
          title: "Long-term Positioning",
          desc: "Massive öffentliche Investitionen sind klare Signale für zukünftiges Wachstum."
        }
      ],
      institutionalTitle: "Massive institutionelle Unterstützung",
      institutionalDesc: "Lombok ist Teil der '10 Neuen Balis', einer nationalen Initiative, um Balis Erfolg zu replizieren und gleichzeitig Overtourism zu vermeiden.",
      institutionalQuote: "'Wir bauen eine erstklassige Infrastruktur auf, um ein nachhaltiges Wachstum in Lombok zu unterstützen.'",
      institutionalPoints: [
        "Vom Staat unterstützte Tourismusinfrastruktur",
        "Eine nationale Destinationsentwicklungsstrategie",
        "ITDC-Investitionen in der Mandalika-Zone"
      ],
      connectivityTitle: "Konnektivität",
      connectivityDesc: "Direktflüge von Singapur, Australien und großen indonesischen Hubs.",
      trendingTitle: "Trend-Destination",
      trendingDesc: "Von TripAdvisor und Lonely Planet zu den Top-Destinationen gewählt.",
      visitTitle: "Was man besuchen sollte",
      visitSub: "Entdecken Sie die verborgenen Schätze der Insel.",
      spots: {
        rinjani: {
          title: "Berg Rinjani",
          desc: "Der zweithöchste Vulkan Indonesiens, der epische Trekkingtouren bietet."
        },
        adventure: {
          title: "Abenteuer & Sport",
          desc: "Paragliding, Motocross und Wanderungen abseits der ausgetretenen Pfade."
        },
        snorkeling: {
          title: "Schnorcheln & Tauchen",
          desc: "Schnorcheln in klarem Wasser mit lebendiger Unterwasserwelt und unberührten Riffen."
        },
        pinkBeach: {
          title: "Pink Beach",
          desc: "Einer der wenigen natürlichen rosa Sandstrände der Welt."
        },
        riceFields: {
          title: "Tetebatu Reisfelder",
          desc: "Satte grüne Landschaften und authentische lokale Kultur."
        },
        waterfalls: {
          title: "Wasserfälle",
          desc: "Spektakuläre Wasserfälle, die im tropischen Dschungel versteckt sind."
        }
      },
      surfTitle: "Weltklasse-Surfspots",
      surfDesc: "Lombok ist berühmt für seine beständigen Wellen und weniger Andrang als auf Bali.",
      surfPoints: [
        "Are Guling (unsere Bucht)",
        "Desert Point (Banko-Banko)",
        "Gerupuk Bay",
        "Mawi"
      ],
      authenticTitle: "Authentisches Inselleben,",
      authenticHighlight: "moderner Komfort",
      authenticDesc: "Lombok ist authentisch und bleibt dennoch einfach für internationale Reisende. Die Sasak-Kultur und das tägliche Inselleben sind sichtbar und erlebbar. Nichts wirkt inszeniert. Gleichzeitig finden Reisende alles, was sie für einen reibungslosen Aufenthalt benötigen: exzellente Gastronomie, moderne Dienstleistungen und ein gut strukturiertes Tourismus-Ökosystem."
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      disclaimer: "Investieren Sie verantwortungsbewusst. Frühere Wertentwicklungen garantieren keine zukünftigen Ergebnisse.",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      contact: "Kontakt"
    }
  },
  FR: {
    nav: {
      home: "Accueil",
      whyLombok: "Pourquoi Lombok",
      investment: "Investissement",
      availableVillas: "Villas disponibles",
      contact: "Appel privé",
      cta: "Programmer un appel privé (en anglais)"
    },
    home: {
      heroTitle: "Art de vivre exclusif, Rendements élevés",
      heroSub: "Vue Océan | Rendements élevés | Gestion complète",
      heroCTA: "Recevoir la brochure complète & les détails du ROI",
      heroFeatures: [
        "Rendement net estimé à 13%",
        "Vue imprenable sur l’océan",
        "Gestion complète incluse"
      ],
      visionTitle: "La Vision",
      visionSub: "Une collection de chefs-d'œuvre architecturaux nichés dans les collines d'Are Guling.",
      stats: [
        { label: "Villas restantes", value: "2" },
        { label: "Avancement des travaux", value: "70%" },
        { label: "Distance de la plage", value: "500 m" }
      ],
      villasTitle: "Villas tropicales modernes conçues pour une valeur à long terme",
      villasDesc: "Villas tropicales de luxe conçues pour l'intimité, la durabilité and un fort attrait locatif.",
      keyFeatures: "Caractéristiques clés:",
      featuresList: [
        "Potentiel de rendement locatif élevé",
        "Emplacement de choix avec vue sur l'océan",
        "Design architectural durable",
        "Gestion immobilière complète"
      ],
      amenities: "Équipements:",
      amenitiesList: [
        "Piscine à débordement privée",
        "Cuisine design moderne",
        "Fonctionnalités de maison intelligente",
        "Aménagement paysager tropical"
      ],
      livingArea: "Surface habitable",
      deck: "Piscine & Terrasse",
      price: "Investissement à partir de",
      paymentScheduleNote: "Calendrier de paiement flexible basé sur les jalons de construction.",
      floorPlan: "Plan d'étage",
      viewZoom: "Cliquez pour agrandir",
      investmentTitle: "Une opportunité d'investissement unique",
      uniqueFeatures: [
        { title: "Forte appréciation", desc: "La valeur des terrains à Lombok croît de 11 à 15% par an." },
        { title: "Rendements élevés", desc: "Rendements nets estimés à 13% basés sur une occupation conservatrice." },
        { title: "Sécurité juridique", desc: "Accompagnement juridique complet and structures de propriété transparentes." },
        { title: "Durabilité", desc: "Construit avec des matériaux respectueux de l'environnement and des systèmes économes en énergie." }
      ],
      requestBrochure: "Demander la brochure",
      strategiesTitle: "Stratégies d'investissement",
      strategiesDesc: "Choisissez le modèle qui correspond le mieux à vos objectifs financiers.",
      roiSnapshot: "Aperçu du ROI",
      upsideScenario: "Scénario optimiste",
      seeFullModel: "Voir le modèle complet",
      remainingVillas: "Plus que 2 villas disponibles",
      formTitle: "Commencez votre parcours d'investissement",
      formSub: "Remplissez le formulaire ci-dessous pour recevoir le dossier d'investissement complet and programmer un appel privé.",
      formName: "Nom complet",
      formWhatsApp: "Méthode de contact préférée",
      formEmail: "Adresse e-mail",
      formPhone: "Numéro de téléphone",
      formSubmit: "Envoyer la demande",
      formSuccess: "Demande envoyée",
      formSuccessDesc: "Nous vous contacterons prochainement avec les détails de l'investissement."
    },
    investment: {
      heroTitle: "Stratégies d’investissement",
      heroSub: "Modèles de propriété flexibles conçus pour répondre à vos objectifs financiers et à votre style de vie. Choisissez entre contrôle actif, revenus passifs ou paiement garanti.",
      strategies: [
        {
          title: "Gestion autonome",
          tag: "Contrôle Maximum",
          profit: "100%",
          profitLabel: "du bénéfice",
          desc: "Vous possédez la villa et la gérez entièrement. Idéal si vous souhaitez une résidence de vacances que vous pouvez aussi louer en direct, de façon privée.",
          points: ["Droits d'utilisation complets", "Vous contrôlez les prix", "Définissez vos propres règles de réservation"]
        },
        {
          title: "Partage des revenus",
          tag: "Revenus passifs",
          profit: "80/20",
          profitLabel: "",
          desc: "Nous gérons le marketing, les voyageurs et la maintenance. Vous recevez 80% du bénéfice locatif. Sans contrainte opérationnelle.",
          points: ["Gestion professionnelle", "Marketing mondial", "Profitez de votre villa quand vous le souhaitez."]
        },
        {
          title: "Paiement garanti",
          tag: "Cashflow prévisible",
          profit: "20 000 €",
          profitLabel: "/ An",
          desc: "Paiement garanti pendant les 3 premières années, quel que soit le taux d'occupation. Nous assumons le risque.",
          points: ["Revenu fixe, finançable", "Maintenance de routine incluse", "Contrat de 3 ans"],
          slotLeft: "PLUS QU’UNE VILLA ÉLIGIBLE"
        }
      ],
      roiTitle: "Scénarios de ROI & de cashflow",
      roiSub: "Des chiffres que vous pouvez vérifier. Scénarios Conservateur vs Optimiste.",
      netYieldWarning: "RENDEMENT NET (et non ROI brut): Nous présentons le rendement net — ce que vous revient réellement.",
      tabs: {
        self: "Gestion autonome",
        revenue: "Partage des revenus",
        guaranteed: "Paiement garanti"
      },
      stats: {
        yield: "Rendement net estimé",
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
      yieldIncludeTitle: "* Que comprend le « Rendement net estimé »?",
      yieldInclude: ["Frais OTA (18%)", "Coûts d'exploitation", "Frais de gestion (20% du bénéfice d'exploitation)"],
      operatingCostsDesc: "Les coûts d'exploitation comprennent: les charges, le ménage, l'entretien de la piscine & le jardin, les petites réparations et l'assistance aux voyageurs.",
      appreciationNote: "Le rendement total inclut une hypothèse conservatrice d'appréciation du foncier (11%).",
      trustTitle: "Confiance, juridique & processus d’achat",
      trustSub: "Étapes claires, documentation transparente et accompagnement de bout en bout pour les acheteurs internationaux.",
      trustCards: [
        {
          title: "Juridique & notaire",
          desc: "Nous vous guidons tout au long du processus juridique, avec une documentation claire et un soutien notarial.",
          points: ["Propriété Bail emphytéotique (Leasehold) / HGB", "Soutien d'un notaire certifié pour les contrats et les étapes officielles authentifiées", "Dossier de diligence raisonnable partagé avant la signature"]
        },
        {
          title: "Calendrier de construction",
          desc: "Des jalons transparents pour que vous sachiez ce qui se passe et quand.",
          points: ["Préparation du site & gros œuvre", "Fluides & finitions intérieures", "Inspection finale & remise des clés"],
          note: "Jalons complets partagés dans l'Investment Deck."
        },
        {
          title: "Processus étape par étape",
          desc: "Un parcours simple, de l’Investment Deck à la remise des clés.",
          points: ["Demander l’Investment Deck", "Appel de stratégie privé", "Réservation & remise des clés"]
        }
      ]
    },
    availableVillas: {
      heroTitle: "Villas Disponibles",
      heroSub: "Découvrez nos villas avec vue sur la mer à Lombok. Conçues pour un art de vivre indoor-outdoor parfaitement fluide entre intérieur et extérieur.",
      masterPlanTitle: "Plan d’ensemble",
      masterPlanSub: "Visualisez l’emplacement des 2 villas de luxe restantes au sein de notre domaine privé.",
      galleryTitle: "Galerie visuelle",
      floorPlansTitle: "Plans d’Étage",
      groundFloor: "Rez-de-chaussée",
      firstFloor: "Premier Étage",
      hotspotNote: "Cliquez sur les zones surlignées pour voir le design",
      viewFullPlans: "Voir les plans en grand",
      specsTitle: "Détails Techniques",
      specs: [
        "Surface totale 140 m²",
        "32 m² de terrasse et piscine",
        "2 chambres (salles de bains attenantes)",
        "Construction durable",
        "Cuisine entièrement équipée",
        "Internet haut débit (Starlink)",
        "Matériaux naturels locaux",
        "Stationnement privé",
        "Système de filtration d'eau"
      ]
    },
    whyLombok: {
      heroTitle: "Pourquoi Lombok?",
      heroSub: "Au-delà de Bali: la nouvelle frontière du tourisme de luxe et de l'immobilier à haut rendement en Indonésie.",
      priorityDestination: "Le “Bali d’il y a 20 ans”, avec des infrastructures dès le premier jour.",
      source: "Source",
      viewModel: "Voir le modèle d’investissement",
      requestBrochure: "Demander la brochure",
      baliComparison: "La comparaison avec Bali",
      baliDesc1: "Bali est devenue une destination de masse. Lombok offre la même beauté tropicale, mais avec une sensation d'espace, d'exclusivité et une nature intacte.",
      baliDesc2: "Avec le nouveau circuit de Mandalika et le statut de « Destination Super Prioritaire », Lombok bénéficie d'une attention gouvernementale sans précédent.",
      mattersTitle: "Pourquoi c'est important pour les investisseurs:",
      mattersDesc: "Lombok n'est plus un secret, c'est une priorité nationale.",
      mattersCards: [
        {
          title: "Meilleur accès",
          desc: "L'aéroport international et les nouvelles routes réduisent les frictions liées au voyage."
        },
        {
          title: "Tourisme de luxe",
          desc: "Le gouvernement cible les voyageurs à haute contribution, protégeant ainsi la valeur des actifs."
        },
        {
          title: "Positionnement à long terme",
          desc: "Les investissements publics massifs sont des signaux clairs de croissance future."
        }
      ],
      institutionalTitle: "Un soutien institutionnel massif",
      institutionalDesc: "Lombok fait partie des « 10 nouveaux Bali », une initiative nationale visant à reproduire le succès de Bali tout en évitant le surtourisme.",
      institutionalQuote: "« Nous construisons des infrastructures de classe mondiale pour soutenir une croissance durable à Lombok. »",
      institutionalPoints: [
        "Infrastructures touristiques soutenues par l’État",
        "Une politique nationale de développement des destinations",
        "Investissements ITDC dans la zone de Mandalika"
      ],
      connectivityTitle: "Connectivité",
      connectivityDesc: "Vols directs depuis Singapour, l'Australie et les hubs indonésiens majeurs.",
      trendingTitle: "Destination tendance",
      trendingDesc: "Nommée parmi les meilleures destinations par TripAdvisor et Lonely Planet.",
      visitTitle: "Que visiter",
      visitSub: "Découvrez les joyaux cachés de l'île.",
      spots: {
        rinjani: {
          title: "Mont Rinjani",
          desc: "Le deuxième plus haut volcan d'Indonésie, offrant des randonnées épiques."
        },
        adventure: {
          title: "Aventure & Sports",
          desc: "Parapente, motocross et randonnées hors des sentiers battus."
        },
        snorkeling: {
          title: "Snorkeling & Plongée",
          desc: "Snorkeling en eau claire avec une vie marine vibrante et des récifs intacts."
        },
        pinkBeach: {
          title: "Plage rose",
          desc: "L'une des rares plages au sable rose naturel au monde."
        },
        riceFields: {
          title: "Rizières de Tetebatu",
          desc: "Paysages verdoyants et culture locale authentique."
        },
        waterfalls: {
          title: "Cascades",
          desc: "Des chutes d'eau spectaculaires cachées dans la jungle tropicale."
        }
      },
      surfTitle: "Spots de surf de classe mondiale",
      surfDesc: "Lombok is famous for its consistent waves and fewer crowds than Bali.",
      surfPoints: [
        "Are Guling (notre baie)",
        "Desert Point (Banko-Banko)",
        "Gerupuk Bay",
        "Mawi"
      ],
      authenticTitle: "Vie insulaire authentique,",
      authenticHighlight: "confort moderne sans effort",
      authenticDesc: "Lombok est authentique, tout en restant simple pour les voyageurs internationaux. La culture sasak et la vie quotidienne de l'île sont visibles et vécues. Rien ne paraît mis en scène. En parallèle, les voyageurs trouvent tout ce qu'il faut pour un séjour fluide : restauration de qualité, services modernes et un écosystème touristique bien structuré."
    },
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