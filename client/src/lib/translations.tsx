import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'EN' | 'DE' | 'FR' | 'NL';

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
      heroSub: "Invest in Lombok's most exclusive ocean-view villas. A sanctuary of modern design and sustainable luxury in Indonesia's next major destination.",
      requestBrochure: "Request Full Brochure & ROI Details",
      villasTitle: "Modern Tropical Villas Designed for Long-Term Value",
      villasDesc: "Luxury tropical villas designed for privacy, durability and strong rental appeal.",
      keyFeatures: "Key Features:",
      featuresList: [
        "2-Bedroom villas with en-suite bathrooms",
        "Private infinity pool",
        "Open-plan living with western kitchen",
        "Full privacy (detached villas)",
        "Premium natural materials",
        "Designed for efficient management"
      ],
      amenities: "Services & Amenities:",
      amenitiesList: [
        "Ocean-view cafe & lounge",
        "Private parking for each villa",
        "Full estate management",
        "24/7 Security"
      ],
      livingArea: "Living Area",
      deck: "Deck",
      price: "Price",
      paymentScheduleNote: "Payment schedule and terms available in the Investment Deck.",
      floorPlan: "Floor Plan",
      viewZoom: "Zoom View",
      investmentTitle: "Why This Investment is Unique",
      uniqueFeatures: [
        { title: "Capital Appreciation", desc: "Early entry into a fast-growing market." },
        { title: "Flexible Ownership", desc: "Choose your level of involvement." },
        { title: "Legal Security", desc: "All legal steps handled by certified notary." },
        { title: "High Demand", desc: "Strong tourism growth." }
      ],
      strategiesTitle: "Investment Strategies",
      strategiesDesc: "Flexible ownership models designed to meet your financial goals.",
      roiSnapshot: "ROI Snapshot",
      upsideScenario: "Upside Scenario",
      seeFullModel: "See Full ROI Model",
      remainingVillas: "ONLY 2 VILLAS REMAINING",
      formTitle: "Request Investment Deck",
      formSub: "Get detailed ROI scenarios and floor plans.",
      formName: "Full Name",
      formWhatsApp: "Preferred Contact Method",
      formSubmit: "Send me the Investment Deck",
      formSuccess: "Success!",
      formSuccessDesc: "We'll send the investment deck shortly.",
    },
    investment: {
      heroTitle: "Investment Strategies",
      heroSub: "Flexible ownership models designed to meet your financial goals.",
      tabs: {
        self: "Self-Managed",
        revenue: "Revenue Share",
        guaranteed: "Guaranteed"
      },
      strategies: [
        {
          title: "Self-Managed",
          tag: "Maximum Control",
          profit: "100%",
          profitLabel: "of profit",
          desc: "You own and manage the villa yourself.",
          points: ["Full usage rights", "Control your own pricing", "Set your own booking rules"]
        },
        {
          title: "Revenue Share",
          tag: "Passive Income",
          profit: "80/20",
          profitLabel: "Split",
          desc: "We handle all marketing, guests, and maintenance.",
          points: ["Professional Management", "Global Marketing", "Use your villa anytime"]
        },
        {
          title: "Guaranteed Return",
          tag: "Predictable Cashflow",
          profit: "€20,000",
          profitLabel: "/ Year",
          desc: "Fixed guaranteed income for the first 3 years.",
          points: ["Bankable fixed income", "Routine maintenance included", "3-Year contract"],
          slotLeft: "ONLY 1 SLOT LEFT"
        }
      ],
      roiTitle: "ROI & Cashflow Scenarios",
      roiSub: "Numbers you can verify.",
      netYieldWarning: "NET YIELD (NOT GROSS ROI): We show net yield.",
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
        upside: "Upside"
      },
      freedomTitle: "Complete Freedom",
      freedomDesc: "Manage your investment your way.",
      freedomPoints: ["100% Profit", "Flexible", "Full Access", "DIY"],
      yieldIncludeTitle: "Yield Includes:",
      yieldInclude: ["Marketing", "Maintenance", "Housekeeping"],
      operatingCostsDesc: "* Operating costs include management fees.",
      appreciationNote: "Note: Capital appreciation not included in yield.",
      worryFreeTitle: "Worry-Free Fixed Income",
      includedTitle: "Included (We pay)",
      included: ["Marketing", "Housekeeping", "Pool & Garden", "Utilities", "Repairs"],
      responsibilitiesTitle: "Your Responsibilities",
      responsibilities: ["Property tax", "Building insurance", "Enjoying your income"],
      trustTitle: "Trust, Legal & Buying Process",
      trustSub: "Clear steps, transparent documentation.",
      trustCards: [
        { title: "Legal & Notary", desc: "Guidance through legal process.", points: ["Leasehold", "Notary", "Due Diligence"] },
        { title: "Process", desc: "Simple, guided flow.", points: ["Request Deck", "Call", "Handover"] },
        { title: "Secure", desc: "Your investment is safe.", points: ["Certified", "Escrow", "Support"] }
      ]
    },
    availableVillas: {
      heroTitle: "Available Villas",
      heroSub: "Discover our ocean-view villas.",
      masterPlanTitle: "Master Plan",
      masterPlanSub: "View location of remaining villas.",
      galleryTitle: "Visual Gallery",
      floorPlansTitle: "Floor Plans",
      groundFloor: "Ground Floor",
      firstFloor: "First Floor",
      hotspotNote: "Click highlighted areas",
      viewFullPlans: "View Full Plans",
      specsTitle: "Technical Details",
      specs: ["140 sqm Surface", "32 sqm Deck", "2 Bedrooms", "Sustainable", "Kitchen", "Starlink", "Natural Materials", "Parking", "Water Filtration"]
    },
    whyLombok: {
      heroTitle: "Why Lombok?",
      heroSub: "Beyond Bali.",
      priorityDestination: "The 'Bali of 20 years ago'.",
      source: "Source",
      viewModel: "View Model",
      requestBrochure: "Request Brochure",
      baliComparison: "The Bali Comparison",
      baliDesc1: "Exclusive beauty.",
      baliDesc2: "Government attention.",
      mattersTitle: "Why this matters:",
      mattersDesc: "National priority.",
      mattersCards: [
        { title: "Better Access", desc: "International airport." },
        { title: "Zichtbaarheid van de bestemming", desc: "International events." },
        { title: "Long-term Positioning", desc: "Public investments." }
      ],
      institutionalTitle: "Massive Institutional Support",
      institutionalDesc: "Strategic destination.",
      institutionalQuote: "'10 New Balis'.",
      institutionalPoints: ["Infrastructure", "Super Priority", "ITDC"],
      connectivityTitle: "Connectivity",
      connectivityDesc: "Direct flights.",
      trendingTitle: "Trending Destination",
      trendingDesc: "Top destination.",
      visitTitle: "What to Visit",
      visitSub: "Hidden gems.",
      spots: {
        rinjani: { title: "Rinjani", desc: "Volcano." },
        adventure: { title: "Adventure", desc: "Sport." },
        snorkeling: { title: "Snorkeling", desc: "Reefs." },
        pinkBeach: { title: "Pink Beach", desc: "Unique." },
        riceFields: { title: "Rice Fields", desc: "Culture." },
        waterfalls: { title: "Waterfalls", desc: "Jungle." }
      },
      surfTitle: "Surf Spots",
      surfDesc: "World-class.",
      surfPoints: ["Are Guling", "Desert Point", "Gerupuk", "Mawi"],
      authenticTitle: "Authentic,",
      authenticHighlight: "modern comfort",
      authenticDesc: "Authentic and simple."
    },
    footer: { rights: "All rights reserved.", disclaimer: "Invest responsibly.", privacy: "Privacy Policy", terms: "Terms", contact: "Contact" }
  },
  DE: {
    nav: { home: "Startseite", whyLombok: "Warum Lombok", investment: "Investment", availableVillas: "Villas", contact: "Privatgespräch", cta: "Termin vereinbaren" },
    home: {
      heroTitle: "Luxuriöses Wohnen",
      heroSub: "Villen mit Meerblick.",
      requestBrochure: "Broschüre anfordern",
      villasTitle: "Moderne Villen",
      villasDesc: "Langlebigkeit und Privatsphäre.",
      keyFeatures: "Hauptmerkmale:",
      featuresList: ["2 Schlafzimmer", "Infinity-Pool", "Wohnbereich", "Privatsphäre", "Materialien", "Verwaltung"],
      amenities: "Services:",
      amenitiesList: ["Café", "Parkplatz", "Verwaltung", "Sicherheit"],
      livingArea: "Wohnfläche",
      deck: "Terrasse",
      price: "Preis",
      paymentScheduleNote: "Zahlungsplan im Deck.",
      floorPlan: "Grundriss",
      viewZoom: "Zoom",
      investmentTitle: "Einzigartig",
      uniqueFeatures: [{ title: "Wertsteigerung", desc: "Wachsender Markt." }, { title: "Flexibel", desc: "Modelle." }, { title: "Sicherheit", desc: "Notar." }, { title: "Nachfrage", desc: "Tourismus." }],
      strategiesTitle: "Strategien",
      strategiesDesc: "Finanzielle Ziele.",
      roiSnapshot: "ROI Überblick",
      upsideScenario: "Optimistisch",
      seeFullModel: "ROI Modell",
      remainingVillas: "2 VILLEN VERFÜGBAR",
      formTitle: "Deck anfordern",
      formSub: "ROI und Pläne.",
      formName: "Name",
      formWhatsApp: "Kontakt",
      formSubmit: "Deck senden",
      formSuccess: "Erfolg!",
      formSuccessDesc: "Deck kommt.",
    },
    investment: {
      heroTitle: "Investment-Strategien",
      heroSub: "Flexible Modelle.",
      tabs: {
        self: "Selbstverwaltet",
        revenue: "Umsatzbeteiligung",
        guaranteed: "Garantiert"
      },
      strategies: [
        { title: "Selbstverwaltet", tag: "Kontrolle", profit: "100%", profitLabel: "Gewinn", desc: "Eigenregie.", points: ["Nutzung", "Preise", "Regeln"] },
        { title: "Umsatzbeteiligung", tag: "Passiv", profit: "80/20", profitLabel: "Split", desc: "Vollservice.", points: ["Management", "Marketing", "Nutzung"] },
        { title: "Garantiert", tag: "Cashflow", profit: "€20.000", profitLabel: "/ Jahr", desc: "3 Jahre Fix.", points: ["Einkommen", "Wartung", "Vertrag"], slotLeft: "1 SLOT" }
      ],
      roiTitle: "ROI Szenarien",
      roiSub: "Zahlen.",
      netYieldWarning: "NETTTO-RENDITE.",
      stats: { yield: "Nettorendite *", income: "Netto-Einkommen", breakeven: "Break-even", guaranteedIncome: "Garantie", duration: "Laufzeit" },
      table: {
        metric: "Metrik",
        conservative: "Konservativ",
        upside: "Optimistisch"
      },
      freedomTitle: "Volle Freiheit",
      freedomDesc: "Verwalten Sie Ihr Investment selbst.",
      freedomPoints: ["100% Gewinn", "Flexibel", "Voller Zugriff", "Selbst"],
      yieldIncludeTitle: "Rendite beinhaltet:",
      yieldInclude: ["Marketing", "Wartung", "Reinigung"],
      operatingCostsDesc: "* Betriebskosten inkl. Gebühren.",
      appreciationNote: "Hinweis: Wertsteigerung nicht in Rendite.",
      worryFreeTitle: "Sorgenfrei",
      includedTitle: "Inklusive",
      included: ["Marketing", "Service", "Pool", "Nebenkosten", "Reparatur"],
      responsibilitiesTitle: "Aufgaben",
      responsibilities: ["Steuer", "Versicherung", "Genießen"],
      trustTitle: "Vertrauen",
      trustSub: "Transparenz.",
      trustCards: [
        { title: "Recht", desc: "Begleitung.", points: ["Leasehold", "Notar", "Diligence"] },
        { title: "Prozess", desc: "Ablauf.", points: ["Deck", "Call", "Übergabe"] },
        { title: "Sicher", desc: "Investment sicher.", points: ["Zertifiziert", "Treuhand", "Support"] }
      ]
    },
    availableVillas: {
      heroTitle: "Verfügbare Villen",
      heroSub: "Meerblick.",
      masterPlanTitle: "Masterplan",
      masterPlanSub: "Lage.",
      galleryTitle: "Galerie",
      floorPlansTitle: "Pläne",
      groundFloor: "Erdgeschoss",
      firstFloor: "Obergeschoss",
      hotspotNote: "Klicken",
      viewFullPlans: "Vollbild",
      specsTitle: "Details",
      specs: ["140 m²", "32 m²", "2 SZ", "Nachhaltig", "Küche", "Starlink", "Natur", "Parkplatz", "Filter"]
    },
    whyLombok: {
      heroTitle: "Warum Lombok?",
      heroSub: "Nach Bali.",
      priorityDestination: "Bali vor 20 Jahren.",
      source: "Quelle",
      viewModel: "Modell",
      requestBrochure: "Broschüre",
      baliComparison: "Vergleich",
      baliDesc1: "Exklusiv.",
      baliDesc2: "Staatlich.",
      mattersTitle: "Bedeutung:",
      mattersDesc: "Priorität.",
      mattersCards: [{ title: "Zugang", desc: "Aéroport." }, { title: "Sichtbarkeit", desc: "Events." }, { title: "Langfristig", desc: "Investition." }],
      institutionalTitle: "Support",
      institutionalDesc: "Strategisch.",
      institutionalQuote: "10 Balis.",
      institutionalPoints: ["Infrastruktur", "Super Priority", "ITDC"],
      connectivityTitle: "Connect",
      connectivityDesc: "Direkt.",
      trendingTitle: "Trend",
      trendingDesc: "Top.",
      visitTitle: "Tipps",
      visitSub: "Schätze.",
      spots: { rinjani: { title: "Rinjani", desc: "Vulkan." }, adventure: { title: "Sport", desc: "Action." }, snorkeling: { title: "Tauchen", desc: "Riffe." }, pinkBeach: { title: "Pink Beach", desc: "Strand." }, riceFields: { title: "Reis", desc: "Kultur." }, waterfalls: { title: "Wasser", desc: "Jungle." } },
      surfTitle: "Surf",
      surfDesc: "Weltklasse.",
      surfPoints: ["Are Guling", "Desert", "Gerupuk", "Mawi"],
      authenticTitle: "Echt,",
      authenticHighlight: "Komfort",
      authenticDesc: "Einfach."
    },
    footer: { rights: "Rechte.", disclaimer: "Verantwortung.", privacy: "Datenschutz", terms: "AGB", contact: "Kontakt" }
  },
  FR: {
    nav: { home: "Accueil", whyLombok: "Pourquoi Lombok", investment: "Investissement", availableVillas: "Villas", contact: "Appel", cta: "Appel privé" },
    home: {
      heroTitle: "Luxe & Rendement",
      heroSub: "Villas vue mer.",
      requestBrochure: "Recevoir la brochure",
      villasTitle: "Villas modernes",
      villasDesc: "Intimité et valeur.",
      keyFeatures: "Atouts:",
      featuresList: ["2 chambres", "Piscine", "Design", "Intimité", "Naturel", "Gestion"],
      amenities: "Services:",
      amenitiesList: ["Café", "Parking", "Gestion", "Sécurité"],
      livingArea: "Habitable",
      deck: "Terrasse",
      price: "Prix",
      paymentScheduleNote: "Plan dans le dossier.",
      floorPlan: "Plan",
      viewZoom: "Zoom",
      investmentTitle: "Unique",
      uniqueFeatures: [{ title: "Plus-value", desc: "Marché porteur." }, { title: "Flexible", desc: "Modèles." }, { title: "Sécurité", desc: "Notaire." }, { title: "Demande", desc: "Tourisme." }],
      strategiesTitle: "Stratégies",
      strategiesDesc: "Vos objectifs.",
      roiSnapshot: "Aperçu ROI",
      upsideScenario: "Optimiste",
      seeFullModel: "Modèle complet",
      remainingVillas: "2 DISPONIBLES",
      formTitle: "Dossier d'investissement",
      formSub: "ROI et plans.",
      formName: "Nom",
      formWhatsApp: "Contact",
      formSubmit: "Envoyer",
      formSuccess: "Succès!",
      formSuccessDesc: "Dossier envoyé.",
    },
    investment: {
      heroTitle: "Stratégies",
      heroSub: "Modèles flexibles.",
      tabs: {
        self: "Autonome",
        revenue: "Partage",
        guaranteed: "Garanti"
      },
      strategies: [
        { title: "Autonome", tag: "Contrôle", profit: "100%", profitLabel: "Bénéfice", desc: "Vous gérez.", points: ["Usage", "Prix", "Règles"] },
        { title: "Partage", tag: "Passif", profit: "80/20", profitLabel: "Split", desc: "On gère.", points: ["Gestion", "Marketing", "Usage"] },
        { title: "Garanti", tag: "Predictible", profit: "€20.000", profitLabel: "/ An", desc: "3 ans fixe.", points: ["Revenu", "Maintenance", "Contrat"], slotLeft: "1 PLACE" }
      ],
      roiTitle: "ROI",
      roiSub: "Chiffres.",
      netYieldWarning: "RENDEMENT NET.",
      stats: { yield: "Rendement *", income: "Revenu net", breakeven: "Seuil", guaranteedIncome: "Garanti", duration: "Durée" },
      table: {
        metric: "Indicateur",
        conservative: "Conservateur",
        upside: "Optimiste"
      },
      freedomTitle: "Liberté totale",
      freedomDesc: "Gérez votre investissement comme vous le souhaitez.",
      freedomPoints: ["100% Profit", "Flexible", "Accès total", "DIY"],
      yieldIncludeTitle: "Le rendement inclut:",
      yieldInclude: ["Marketing", "Maintenance", "Ménage"],
      operatingCostsDesc: "* Frais d'exploitation inclus.",
      appreciationNote: "Note: Plus-value non incluse.",
      worryFreeTitle: "Sans souci",
      includedTitle: "Inclus",
      included: ["Marketing", "Ménage", "Piscine", "Charges", "Repairs"],
      responsibilitiesTitle: "Vos charges",
      responsibilities: ["Taxe", "Assurance", "Profit"],
      trustTitle: "Confiance",
      trustSub: "Transparence.",
      trustCards: [
        { title: "Légal", desc: "Notaire.", points: ["Leasehold", "Notaire", "Diligence"] },
        { title: "Processus", desc: "Achat.", points: ["Dossier", "Appel", "Remise"] },
        { title: "Sécurité", desc: "Sûr.", points: ["Certifié", "Escrow", "Support"] }
      ]
    },
    availableVillas: {
      heroTitle: "Villas disponibles",
      heroSub: "Vue mer.",
      masterPlanTitle: "Plan",
      masterPlanSub: "Lage.",
      galleryTitle: "Galerie",
      floorPlansTitle: "Plans",
      groundFloor: "Rez",
      firstFloor: "1er",
      hotspotNote: "Click",
      viewFullPlans: "Vollbild",
      specsTitle: "Details",
      specs: ["140 m²", "32 m²", "2 SZ", "Durable", "Cuisine", "Starlink", "Nature", "Parking", "Filter"]
    },
    whyLombok: {
      heroTitle: "Pourquoi Lombok?",
      heroSub: "Après Bali.",
      priorityDestination: "Bali il y a 20 ans.",
      source: "Source",
      viewModel: "Modèle",
      requestBrochure: "Brochure",
      baliComparison: "Comparaison",
      baliDesc1: "Exclusif.",
      baliDesc2: "Mandalika.",
      mattersTitle: "Importance:",
      mattersDesc: "Priorité.",
      mattersCards: [{ title: "Accès", desc: "Aéroport." }, { title: "Visibilité", desc: "Events." }, { title: "Long terme", desc: "Public." }],
      institutionalTitle: "Support",
      institutionalDesc: "Mandalika.",
      institutionalQuote: "10 Balis.",
      institutionalPoints: ["Infrastructures", "Super Priority", "ITDC"],
      connectivityTitle: "Connect",
      connectivityDesc: "Direct.",
      trendingTitle: "Trend",
      trendingDesc: "Top.",
      visitTitle: "Visiter",
      visitSub: "Joyaux.",
      spots: { rinjani: { title: "Rinjani", desc: "Volcan." }, adventure: { title: "Sport", desc: "Action." }, snorkeling: { title: "Plongée", desc: "Récifs." }, pinkBeach: { title: "Rose", desc: "Plage." }, riceFields: { title: "Riz", desc: "Culture." }, waterfalls: { title: "Eau", desc: "Jungle." } },
      surfTitle: "Surf",
      surfDesc: "Weltklasse.",
      surfPoints: ["Are Guling", "Desert", "Gerupuk", "Mawi"],
      authenticTitle: "Authentique,",
      authenticHighlight: "Confort",
      authenticDesc: "Simple."
    },
    footer: { rights: "Droits.", disclaimer: "Investissez.", privacy: "Confidentialité", terms: "AGB", contact: "Contact" }
  },
  NL: {
    nav: {
      home: "Home",
      whyLombok: "Waarom Lombok",
      investment: "Investering",
      availableVillas: "Beschikbare villa's",
      contact: "Privégesprek",
      cta: "Plan een privégesprek (in het Engels)"
    },
    home: {
      heroTitle: "Luxe wonen, verhoogde rendementen",
      heroSub: "Investeer in Lomboks meest exclusieve villa's met oceaanzicht. Een toevluchtsoord van modern design en duurzame luxe in Indonesië's volgende grote bestemming.",
      requestBrochure: "Vraag de volledige brochure & ROI-details aan",
      villasTitle: "Moderne tropische villa's ontworpen voor waarde op lange termijn",
      villasDesc: "Luxe tropische villa's ontworpen voor privacy, duurzaamheid en sterke verhuurmogelijkheden.",
      keyFeatures: "Caratteristiche (Features):",
      featuresList: [
        "2-slaapkamer villa’s met en-suite badkamers",
        "Privé infinity pool",
        "Open leefruimte met westerse keuken",
        "Volledige privacy (vrijstaande villa’s)",
        "Hoogwaardige natuurlijke materialen",
        "Ontworpen voor efficiënt beheer en een uitstekende gastervaring"
      ],
      amenities: "Services (Amenities):",
      amenitiesList: [
        "Café & lounge met oceaanzicht (hoogwaardige ontbijtjes en lichte lunches)",
        "Privéparkeerplaats bij elke villa",
        "Volledig landgoedbeheer",
        "24/7 Beveiliging"
      ],
      livingArea: "Woonoppervlakte",
      deck: "Terras",
      price: "Prijs",
      paymentScheduleNote: "Het betalingsschema en de contractvoorwaarden vindt u in het Investment Deck.",
      floorPlan: "Plattegrond",
      viewZoom: "Zoom",
      investmentTitle: "Waarom deze investering uniek is",
      uniqueFeatures: [
        { title: "Sterke waardestijging van kapita", desc: "Vroeg instappen in een snelgroeiende markt." },
        { title: "Flexibele eigendoms", desc: "Zelf beheren of Winstdeling." },
        { title: "Juridische", desc: "Indonesische notaris." },
        { title: "Beperkte", desc: "Nog slechts 2 villa’s." }
      ],
      strategiesTitle: "Investeringsstrategieën",
      strategiesDesc: "Flexibele eigendomsmodellen ontworpen om aan uw financiële doelen te voldoen.",
      roiSnapshot: "ROI-overzicht",
      upsideScenario: "Upside-scenario",
      seeFullModel: "Bekijk het volledige model",
      remainingVillas: "NOG SLECHTS 2 VILLA'S BESCHIKBAAR",
      formTitle: "Vraag het Investment Deck aan",
      formSub: "Ontvang het Investment Deck met gedetailleerde ROI-scenario’s en plattegronden via e-mail of WhatsApp.",
      formName: "Volledige naam",
      formWhatsApp: "Voorkeurscontactmethode",
      formSubmit: "Stuur mij het Investment Deck",
      formSuccess: "Succes!",
      formSuccessDesc: "We sturen u het investment deck binnenkort toe.",
    },
    investment: {
      heroTitle: "Investeringsstrategieën",
      heroSub: "Flexibele eigendomsmodellen ontworpen om aan uw financiële doelen en lifestylebehoeften te voldoen.",
      tabs: {
        self: "Zelf beheren",
        revenue: "Winstdeling",
        guaranteed: "Gegarandeerd"
      },
      strategies: [
        {
          title: "Zelf beheren",
          tag: "Maximale controle",
          profit: "100%",
          profitLabel: "van de winst",
          desc: "U bezit de villa en beheert alles zelf. Ideaal als u een vakantiewoning wilt die u ook privé kunt verhuren.",
          points: ["Volledige gebruiksrechten", "Beheer uw eigen prijzen", "Stel uw eigen boekingsregels in"]
        },
        {
          title: "Winstdeling",
          tag: "Passief inkomen",
          profit: "80/20",
          profitLabel: "Verdeling",
          desc: "Wij verzorgen marketing, gasten en onderhoud. U ontvangt 80% van de verhuurwinst. Volledig hands-off.",
          points: ["Professioneel beheer", "Wereldwijde marketing", "Gebruik uw villa wanneer u maar wilt"]
        },
        {
          title: "Gegarandeerde uitbetaling",
          tag: "Voorspelbare cashflow",
          profit: "€20.000",
          profitLabel: "/ Jaar",
          desc: "Vast inkomen, gegarandeerd gedurende de eerste 3 jaar—ongeacht de bezettingsgraad. Wij dragen het bezettingsrisico.",
          points: ["Bankwaardig vast inkomen", "Routineonderhoud inbegrepen", "3-jarig contract"],
          slotLeft: "NOG SLECHTS 1 SLOT BESCHIKBAAR"
        }
      ],
      roiTitle: "ROI & Cashflow scenario's",
      roiSub: "Cijfers die u kunt verifiëren. Conservatief vs Upside-scenario's.",
      netYieldWarning: "NET YIELD (NOT GROSS ROI): Wij tonen het nettorendement—wat u daadwerkelijk overhoudt.",
      stats: {
        yield: "Verwachte nettorendement *",
        income: "Jaarlijks netto-inkomen",
        breakeven: "Break-even punt",
        guaranteedIncome: "Gegarandeerd jaarlijks inkomen",
        duration: "Contractduur"
      },
      table: {
        metric: "Meting",
        conservative: "Conservatief",
        upside: "Upside"
      },
      freedomTitle: "Volledige vrijheid",
      freedomDesc: "Beheer uw investering op uw eigen manier.",
      freedomPoints: ["100% Winst", "Flexibel", "Volledige Toegang", "DIY"],
      yieldIncludeTitle: "Rendement is inclusief:",
      yieldInclude: ["Marketing", "Onderhoud", "Schoonmaak"],
      operatingCostsDesc: "* Operationele kosten inclusief beheerkosten.",
      appreciationNote: "Opmerking: Waardestijging niet inbegrepen.",
      worryFreeTitle: "Vast inkomen, met volledig beheer",
      includedTitle: "Inbegrepen (wij betalen):",
      included: [
        "Alle marketing- & boekingskosten",
        "Dagelijkse housekeeping & personeel",
        "Onderhoud van zwembad & tuin",
        "Nutsvoorzieningen",
        "Kleine herstellingen"
      ],
      responsibilitiesTitle: "Uw verantwoordelijkheden:",
      responsibilities: [
        "Jaarlijkse onroerendezaakbelasting (~€100)",
        "Opstalverzekering (~€250)",
        "Genieten van uw passieve inkomen"
      ],
      trustTitle: "Vertrouwen, juridisch & aankoopproces",
      trustSub: "Duidelijke stappen, transparante documentatie en end-to-end begeleiding voor internationale kopers.",
      trustCards: [
        {
          title: "Juridisch & Notaris",
          desc: "Wij begeleiden u door het juridische proces met duidelijke documentatie en notariële ondersteuning.",
          points: ["Leasehold/HGB-eigendom", "Gecertificeerde notariële ondersteuning", "Due diligence-map"]
        },
        {
          title: "Aankoopproces",
          desc: "Een eenvoudig, begeleid proces van eerste aanvraag tot sleuteloverdracht.",
          points: ["Vraag Investment Deck aan", "Reserveer uw villa", "Notariële overdracht"]
        },
        {
          title: "Begeleiding",
          desc: "Persoonlijk contact.",
          points: ["Lokaal", "Support", "Beheer"]
        }
      ]
    },
    availableVillas: {
      heroTitle: "Beschikbare villa's",
      heroSub: "Ontdek onze villa's met oceaanzicht.",
      masterPlanTitle: "Masterplan",
      masterPlanSub: "Bekijk de locatie van de resterende villa's.",
      galleryTitle: "Visuele galerij",
      floorPlansTitle: "Plattegronden",
      groundFloor: "Begane grond",
      firstFloor: "Eerste verdieping",
      hotspotNote: "Klik op de gemarkeerde gebieden",
      viewFullPlans: "Bekijk volledige plannen",
      specsTitle: "Technische details",
      specs: ["140 m² Oppervlakte", "32 m² Terras", "2 Slaapkamers", "Duurzaam", "Keuken", "Starlink", "Natuurlijke materialen", "Parkeren", "Waterfiltratie"]
    },
    whyLombok: {
      heroTitle: "Waarom Lombok?",
      heroSub: "Verder dan Bali.",
      priorityDestination: "Het 'Bali van 20 jaar geleden'.",
      source: "Bron",
      viewModel: "Bekijk model",
      requestBrochure: "Vraag brochure aan",
      baliComparison: "De vergelijking met Bali",
      baliDesc1: "Exclusieve schoonheid.",
      baliDesc2: "Overheidsaandacht.",
      mattersTitle: "Waarom dit belangrijk is:",
      mattersDesc: "Nationale prioriteit.",
      mattersCards: [
        { title: "Betere toegang", desc: "Internationale luchthaven." },
        { title: "Zichtbaarheid", desc: "Internationale evenementen." },
        { title: "Lange termijn", desc: "Publieke investeringen." }
      ],
      institutionalTitle: "Massale institutionele steun",
      institutionalDesc: "Strategische bestemming.",
      institutionalQuote: "'10 Nieuwe Bali's'.",
      institutionalPoints: ["Infrastructuur", "Super Prioriteit", "ITDC"],
      connectivityTitle: "Connectiviteit",
      connectivityDesc: "Directe vluchten.",
      trendingTitle: "Trending bestemming",
      trendingDesc: "Topbestemming.",
      visitTitle: "Wat te bezoeken",
      visitSub: "Verborgen juweeltjes.",
      spots: {
        rinjani: { title: "Rinjani", desc: "Vulkaan." },
        adventure: { title: "Avontuur", desc: "Sport." },
        snorkeling: { title: "Snorkelen", desc: "Riffen." },
        pinkBeach: { title: "Pink Beach", desc: "Uniek." },
        riceFields: { title: "Rijstvelden", desc: "Cultuur." },
        waterfalls: { title: "Watervallen", desc: "Jungle." }
      },
      surfTitle: "Surfen",
      surfDesc: "Wereldklasse.",
      surfPoints: ["Are Guling", "Desert Point", "Gerupuk", "Mawi"],
      authenticTitle: "Authentiek,",
      authenticHighlight: "modern comfort",
      authenticDesc: "Authentiek en eenvoudig."
    },
    footer: { rights: "Alle rechten voorbehouden.", disclaimer: "Investeer verantwoord.", privacy: "Privacybeleid", terms: "Voorwaarden", contact: "Contact" }
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.EN;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('lang');
      return (saved as Language) || 'EN';
    }
    return 'EN';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: translations[lang] || translations.EN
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
