import { useState, useEffect } from 'react';

export type Language = 'EN' | 'DE';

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
      price: "Price",
      livingArea: "Living Area",
      deck: "Deck",
      investmentTitle: "Why This Investment Is Unique",
      strategiesTitle: "Investment Strategies",
      strategiesDesc: "Flexible ownership models designed to match your financial goals and lifestyle. Choose between active control, passive income or guaranteed returns.",
    },
    // Why Lombok
    whyLombok: {
      heroTitle: "Lombok is Rising",
      heroSub: "A rare blend of natural beauty and government-backed tourism infrastructure. Built for long-term demand.",
      mattersTitle: "Why this matters to investors:",
      institutionalTitle: "Massive Institutional Support",
      visitTitle: "What to Visit",
      surfTitle: "World-Class Surf Breaks",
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
    nav: {
      home: "Startseite",
      whyLombok: "Warum Lombok",
      investment: "Investment",
      availableVillas: "Verfügbare Villen",
    },
    home: {
      heroTitle: "Investieren Sie in luxuriöse Villen mit Meerblick auf Lombok",
      heroSub: "Freistehende Villen | Privater Pool | Meerblick",
      requestBrochure: "Vollständige Broschüre & ROI-Details anfordern",
      villasTitle: "Moderne tropische Villen – konzipiert für langfristigen Wert",
      villasDesc: "Luxuriöse tropische Villen – konzipiert für Privatsphäre, Langlebigkeit und eine starke Vermietbarkeit.",
      keyFeatures: "Ausstattungsmerkmale:",
      amenities: "Annehmlichkeiten vor Ort:",
      price: "Preis",
      livingArea: "Wohnfläche",
      deck: "Terrasse",
      investmentTitle: "Warum dieses Investment einzigartig ist",
      strategiesTitle: "Investmentstrategien",
      strategiesDesc: "Flexible Eigentumsmodelle, abgestimmt auf Ihre finanziellen Ziele und Ihren Lifestyle. Wählen Sie zwischen aktiver Kontrolle, passivem Einkommen oder garantierten Auszahlungen.",
    },
    whyLombok: {
      heroTitle: "Lombok ist im Aufstieg",
      heroSub: "Eine seltene Mischung aus natürlicher Schönheit und staatlich geförderter Tourismusinfrastruktur. Gebaut für langfristige Nachfrage.",
      mattersTitle: "Warum das für Investoren wichtig ist:",
      institutionalTitle: "Massive institutionelle Unterstützung",
      visitTitle: "Sehenswürdigkeiten",
      surfTitle: "Weltklasse-Surfspots",
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      disclaimer: "Investieren Sie verantwortungsvoll. Die Wertentwicklung in der Vergangenheit ist kein verlässlicher Indikator für zukünftige Ergebnisse.",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      contact: "Kontakt",
    }
  }
};

export function useLanguage() {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'EN';
  });

  useEffect(() => {
    localStorage.setItem('language', lang);
  }, [lang]);

  const t = translations[lang];

  return { lang, setLang, t };
}
