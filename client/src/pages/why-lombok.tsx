import { motion } from "framer-motion";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, Landmark, Plane, ExternalLink, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/translations";
import lombokHero from "@assets/1_(1)_1768552675750.avif";
import mandalikaCircuit from "@assets/mandalika_circuit_new.jpg";
import pinkBeach1 from "@assets/4_1767896449460.png";
import pinkBeach2 from "@assets/5_1767896453733.png";
import rinjani from "@assets/3_1767896459130.png";
import waterfalls from "@assets/9_1768474854361.png";
import surfing1 from "@assets/surfing_new_1.jpg";
import surfing2 from "@assets/surfing_new_2.jpg";
import cliff1 from "@assets/image_1767901970596.png";
import cliff2 from "@assets/image_1767901978451.png";
import beach1 from "@assets/image_1767901982409.png";
import sunset from "@assets/utilizzata_nel_sito_2_1768468138750.png";
import jungle from "@assets/image_1767901999444.png";
import sideCliff from "@assets/bali_comparison_cliff.jpg";
import sideJungle from "@assets/bali_comparison_road.jpg";
import cultureProcession from "@assets/culture_procession_new.png";
import traditionalVillage from "@assets/traditional_village_new.png";
import beachBuffalo from "@assets/beach_buffalo_new.png";
import foodPlatter from "@assets/17_1768470133579.png";
import modernCafe from "@assets/19_1768471042284.png";
import poolExperience from "@assets/20_1768471070498.png";
import infinityPool from "@assets/21_1768471549410.png";
import underwater1 from "@assets/10_1768466448912.png";
import underwater2 from "@assets/10a_1768466448914.png";
import underwater3 from "@assets/11_1768466448915.png";
import horseRiding from "@assets/12_1768466448916.png";
import paragliding from "@assets/13_1768467087237.png";
import motocross from "@assets/14_1768466448918.png";
import riceFields from "@assets/image_1768474647732.png";
import warungSunrise from "@assets/16_1768467310254.png";
import diningExperience from "@assets/18_1768467310255.png";

export default function WhyLombok() {
  const { t } = useLanguage();
  return (
    <Layout>
      <div className="pb-12 bg-background min-h-screen">
        
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={lombokHero} 
              alt="Lombok Pristine Coastline" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="container relative z-10 px-8 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 drop-shadow-2xl">{t.whyLombok.heroTitle}</h1>
              <p className="text-xl md:text-2xl font-light tracking-wide leading-relaxed text-white/90 max-w-3xl mx-auto">
                {t.whyLombok.heroSub}
              </p>
              <p className="text-sm text-white/70 italic">
                {t.whyLombok.priorityDestination}
                <a 
                  href="https://setkab.go.id/en/govt-to-follow-through-plan-for-five-super-priority-tourist-destination-despite-budget-saving-measures/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 ml-1 underline underline-offset-2 hover:text-white transition-colors"
                >
                  {t.whyLombok.source} <ExternalLink className="w-3 h-3" />
                </a>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button 
                  variant="outline" 
                  className="border-white/50 text-white hover:bg-white hover:text-primary transition-all rounded-none px-6 py-5"
                  onClick={() => window.location.href = "/investment#roi-section"}
                >
                  {t.whyLombok.viewModel}
                </Button>
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-none px-6 py-5"
                  onClick={() => document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {t.whyLombok.requestBrochure}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          
          {/* Section A: The Bali Comparison */}
          <section className="py-24">
            <div className="grid lg:grid-cols-[1fr_2fr_1fr] gap-12 items-center">
              <div className="hidden lg:block aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                <img src={sideCliff} alt="Lombok Coastal Beauty" className="w-full h-full object-cover" />
              </div>
              <div className="max-w-4xl mx-auto text-center space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">
                  {t.whyLombok.baliComparison}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.whyLombok.baliDesc1}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.whyLombok.baliDesc2}
                </p>
              </div>
              <div className="hidden lg:block aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                <img src={sideJungle} alt="Lombok Tropical Nature" className="w-full h-full object-cover" />
              </div>
            </div>
          </section>

          {/* Section: Why This Matters */}
          <section className="py-16 border-t border-border">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-center">
                {t.whyLombok.mattersDesc}
              </p>
              <h3 className="text-xl md:text-2xl font-serif mb-6 text-center text-foreground font-medium tracking-wide">{t.whyLombok.mattersTitle}</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {t.whyLombok.mattersCards.map((card, i) => (
                  <div key={i} className="text-center p-8 bg-white rounded-lg border border-border/40 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center">
                    <h4 className="text-xl font-serif font-bold mb-3 text-primary tracking-wide">{card.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section B: Massive Institutional Support */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">{t.whyLombok.institutionalTitle}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.whyLombok.institutionalDesc}
                </p>
                <p className="text-base text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4 italic">
                  {t.whyLombok.institutionalQuote}
                </p>
                <ul className="space-y-4">
                  {t.whyLombok.institutionalPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-4">
                      {i === 0 ? <Landmark className="w-5 h-5 text-primary mt-1 flex-shrink-0" /> : <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />}
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 text-xs text-muted-foreground border-t border-border/50">
                  <span className="font-medium">{t.whyLombok.source}s: </span>
                  <a href="https://setkab.go.id/en/govt-to-follow-through-plan-for-five-super-priority-tourist-destination-despite-budget-saving-measures/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Government of Indonesia (Setkab) <ExternalLink className="w-3 h-3 inline" />
                  </a>
                  <span className="mx-2">•</span>
                  <a href="https://www.itdc.co.id/portofolio/the-mandalika" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    ITDC <ExternalLink className="w-3 h-3 inline" />
                  </a>
                  <span className="mx-2">•</span>
                  <a href="https://en.antaranews.com/news/327787/mandilka-motogp-2024-attracts-120-thousand-spectators" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Antara <ExternalLink className="w-3 h-3 inline" />
                  </a>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
                <img 
                  src={mandalikaCircuit} 
                  alt="Mandalika International Street Circuit" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Section C & D: Connectivity & Tourism Combined */}
          <section className="py-16 border-t border-border">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Plane className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">{t.whyLombok.connectivityTitle}</h3>
                </div>
                <p className="text-muted-foreground">
                  {t.whyLombok.connectivityDesc}
                </p>
                <div className="text-xs text-muted-foreground">
                  <a href="https://en.tempo.co/read/1960796/lombok-airport-serves-over-2-3mn-passengers-throughout-2024" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    {t.whyLombok.source}: Tempo <ExternalLink className="w-3 h-3 inline" />
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">{t.whyLombok.trendingTitle}</h3>
                </div>
                <p className="text-muted-foreground">
                  {t.whyLombok.trendingDesc}
                </p>
              </div>
            </div>
          </section>

          {/* Section: What to Visit */}
          <section className="py-24 border-t border-border">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium mb-4 italic">{t.whyLombok.visitTitle}</h2>
              <p className="text-lg text-muted-foreground">{t.whyLombok.visitSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Row 1: Mount Rinjani (2/3) & Adventure & Sports (1/3) */}
              <div className="md:col-span-2 space-y-4">
                <div className="aspect-[21/9] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={rinjani} alt="Mount Rinjani" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-foreground">{t.whyLombok.spots.rinjani.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.whyLombok.spots.rinjani.desc}</p>
                </div>
              </div>

              <div className="md:col-span-1 space-y-4">
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={paragliding} alt="Adventure & Sports" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-foreground">{t.whyLombok.spots.adventure.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.whyLombok.spots.adventure.desc}</p>
                </div>
              </div>

              {/* Row 2: Snorkeling & Diving (1/2) & Pink Beach (1/2) */}
              <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="aspect-[16/9] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={underwater1} alt="Snorkeling & Diving" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-foreground">{t.whyLombok.spots.snorkeling.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{t.whyLombok.spots.snorkeling.desc}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="aspect-[16/9] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={pinkBeach1} alt="Pink Beach" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-foreground">{t.whyLombok.spots.pinkBeach.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{t.whyLombok.spots.pinkBeach.desc}</p>
                  </div>
                </div>
              </div>

              {/* Row 3: Tetebatu Rice Fields (2/3) & Waterfalls (1/3) */}
              <div className="md:col-span-2 space-y-4">
                <div className="aspect-[21/9] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={riceFields} alt="Tetebatu Rice Fields" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-foreground">{t.whyLombok.spots.riceFields.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.whyLombok.spots.riceFields.desc}</p>
                </div>
              </div>

              <div className="md:col-span-1 space-y-4">
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={waterfalls} alt="Waterfalls" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-foreground">{t.whyLombok.spots.waterfalls.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.whyLombok.spots.waterfalls.desc}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Surfing */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-5 gap-16 items-center">
              <div className="lg:col-span-2 space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">{t.whyLombok.surfTitle}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.whyLombok.surfDesc}
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  {t.whyLombok.surfPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3 grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={surfing1} alt="Surfing in Lombok" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={surfing2} alt="Lombok Coastline for Surfing" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </section>

          {/* Section: Authentic Island Life */}
          <section className="py-24 border-t border-border">
            <div className="space-y-16">
              {/* Single Centered Title */}
              <div className="text-center max-w-3xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium tracking-tight">
                  {t.whyLombok.authenticTitle} <span className="text-primary italic">{t.whyLombok.authenticHighlight}</span>
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p className="max-w-2xl mx-auto">{t.whyLombok.authenticDesc}</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-16">
                {/* Left Column: Authentic Sasak Culture */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                      <img src={cultureProcession} alt="Authentic Sasak Culture" className="w-full h-full object-cover" />
                    </div>
                    <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                      <img src={beachBuffalo} alt="Traditional Island Life" className="w-full h-full object-cover" />
                    </div>
                    <div className="col-span-2 aspect-[16/9] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                      <img src={traditionalVillage} alt="Traditional Sasak Village" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                    </div>
                  </div>
                </div>

                {/* Right Column: Easy Modern Comfort */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                      <img src={modernCafe} alt="Beach Cafe Comfort" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                      <img src={poolExperience} alt="Modern Pool Lounge" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="col-span-2 aspect-[16/9] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                      <img src={infinityPool} alt="Luxury Infinity Pool View" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
