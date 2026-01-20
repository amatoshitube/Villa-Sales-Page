import { useState, useEffect } from 'react';

export type Language = 'EN' | 'IT';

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
  IT: {
    // Italian translations will be added here
    nav: {
      home: "Home",
      whyLombok: "Perché Lombok",
      investment: "Investimento",
      availableVillas: "Ville Disponibili",
    },
    // Placeholders for user to translate
    home: {},
    whyLombok: {},
    footer: {}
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
