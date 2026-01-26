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
      heroSub: "Invest in Lombok's most exclusive ocean-view villas. A sanctuary of modern design and sustainable luxury in Indonesia's next major destination.",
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
      ]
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
      stats: [
        { label: "Tourism Growth", value: "+25%", sub: "Year over Year" },
        { label: "New International Airport", value: "20 min", sub: "From Project" },
        { label: "Land Appreciation", value: "11-15%", sub: "Annual Average" }
      ],
      reasons: [
        {
          title: "The Moto GP Effect",
          desc: "The new Mandalika International Circuit has put Lombok on the world stage, driving infrastructure and high-end tourism."
        },
        {
          title: "Infrastructure Boom",
          desc: "New roads, international schools, and a modern airport make Lombok ready for long-term growth."
        },
        {
          title: "Untouched Beauty",
          desc: "Are Guling Bay — known for its laid-back beach days and seasonal surfing."
        }
      ],
      authenticTitle: "Authentic Island Living,",
      authenticHighlight: "Modern Comfort",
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
      heroSub: "Investieren Sie in Lomboks exklusivste Villen mit Meerblick. Ein Heiligtum modernen Designs und nachhaltigen Luxus in Indonesiens nächstem großen Reiseziel.",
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
      ]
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
      includedTitle: "Inklusive (Wir zahlen)",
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
        "Voll ausgestattete Küche",
        "Starlink Highspeed-Internet",
        "Lokale Naturmaterialien",
        "Privater Parkplatz",
        "Wasserfiltersystem"
      ]
    },
    whyLombok: {
      heroTitle: "Warum Lombok?",
      heroSub: "Jenseits von Bali: Die nächste Grenze für Luxustourismus und renditestarke Immobilien in Indonesien.",
      stats: [
        { label: "Tourismuswachstum", value: "+25%", sub: "Jahr für Jahr" },
        { label: "Neuer Int. Flughafen", value: "20 min", sub: "Vom Projekt" },
        { label: "Wertsteigerung", value: "11-15%", sub: "Jährlicher Durchschnitt" }
      ],
      reasons: [
        {
          title: "Der Moto GP Effekt",
          desc: "Die neue Mandalika-Rennstrecke hat Lombok weltweit bekannt gemacht und treibt Infrastruktur und Luxustourismus voran."
        },
        {
          title: "Infrastruktur-Boom",
          desc: "Neue Straßen, internationale Schulen und ein moderner Flughafen machen Lombok bereit für langfristiges Wachstum."
        },
        {
          title: "Unberührte Schönheit",
          desc: "Are Guling Bay — bekannt für entspannte Strandtage und saisonales Surfen."
        }
      ],
      authenticTitle: "Authentisches Inselleben,",
      authenticHighlight: "Moderner Komfort",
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
      heroSub: "Investissez dans les villas avec vue sur la mer les plus exclusives de Lombok. Un sanctuaire de design moderne et de luxe durable dans la prochaine destination phare d'Indonésie.",
      heroCTA: "Recevoir la brochure complète & les détails du ROI",
      heroFeatures: [
        "Rendement net estimé à 13 %",
        "Vue imprenable sur l’océan",
        "Gestion complète incluse"
      ],
      visionTitle: "La Vision",
      visionSub: "Une collection de chefs-d'œuvre architecturaux nichés dans les collines d'Are Guling.",
      stats: [
        { label: "Villas restantes", value: "2" },
        { label: "Avancement des travaux", value: "70 %" },
        { label: "Distance de la plage", value: "500 m" }
      ]
    },
    investment: {
      heroTitle: "Stratégies d’investissement",
      heroSub: "Modèles de propriété flexibles conçus pour répondre à vos objectifs financiers et à votre style de vie. Choisissez entre contrôle actif, revenus passifs ou paiement garanti.",
      strategies: [
        {
          title: "Gestion autonome",
          tag: "Contrôle Maximum",
          profit: "100 %",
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
      netYieldWarning: "RENDEMENT NET (et non ROI brut) : Nous présentons le rendement net — ce que vous revient réellement.",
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
      yieldIncludeTitle: "* Que comprend le « Rendement net estimé » ?",
      yieldInclude: ["Frais OTA (18%)", "Coûts d'exploitation", "Frais de gestion (20% du bénéfice d'exploitation)"],
      operatingCostsDesc: "Les coûts d'exploitation comprennent : les charges, le ménage, l'entretien de la piscine & le jardin, les petites réparations et l'assistance aux voyageurs.",
      appreciationNote: "Le rendement total inclut une hypothèse conservatrice d'appréciation du foncier (11%).",
      trustTitle: "Confiance, juridique & processus d’achat",
      trustSub: "Étapes claires, documentation transparente et accompagnement de bout en bout pour les acheteurs internationaux.",
      trustCards: [
        {
          title: "Juridique & notaire",
          desc: "Nous vous guidons tout au long du processus juridique, avec une documentation claire and un soutien notarial.",
          points: ["Propriété en pleine propriété (Freehold)", "Soutien d'un notaire certifié pour les contrats and les étapes officielles authentifiés", "Dossier de diligence raisonnable partagé avant la signature"]
        },
        {
          title: "Calendrier de construction",
          desc: "Des jalons transparents pour que vous sachiez ce qui se passe and quand.",
          points: ["Préparation du site & gros œuvre", "Fluides & finitions intérieures", "Inspection finale & remise des clés"],
          note: "Jalons complets partagés nell'Investment Deck."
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
      heroTitle: "Pourquoi Lombok ?",
      heroSub: "Au-delà de Bali : la nouvelle frontière du tourisme de luxe et de l'immobilier à haut rendement en Indonésie.",
      stats: [
        { label: "Croissance touristique", value: "+25 %", sub: "Par an" },
        { label: "Nouvel aéroport int.", value: "20 min", sub: "Du projet" },
        { label: "Plus-value foncière", value: "11-15 %", sub: "Moyenne annuelle" }
      ],
      reasons: [
        {
          title: "L'effet Moto GP",
          desc: "Le nouveau circuit international de Mandalika a placé Lombok sur la scène mondiale, stimulant les infrastructures et le tourisme haut de gamme."
        },
        {
          title: "Boom des infrastructures",
          desc: "De nouvelles routes, des écoles internationales et un aéroport moderne préparent Lombok à une croissance durable."
        },
        {
          title: "Beauté préservée",
          desc: "Are Guling Bay — connue pour ses journées de détente à la plage et son surf saisonnier"
        }
      ],
      authenticTitle: "Vie insulaire authentique,",
      authenticHighlight: "Confort moderne sans effort",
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