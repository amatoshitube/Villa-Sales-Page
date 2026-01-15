import { motion } from "framer-motion";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, Landmark, Plane, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import lombokHero from "@assets/1_1767900471308.png";
import mandalikaCircuit from "@assets/8_1767895782795.png";
import pinkBeach1 from "@assets/4_1767896449460.png";
import pinkBeach2 from "@assets/5_1767896453733.png";
import rinjani from "@assets/3_1767896459130.png";
import waterfalls from "@assets/Transform_to_vertical_portrait_format_916_maintai-176789719823_1767897250639.png";
import surfing1 from "@assets/Reduce_the_color_saturation_to_create_a_more_natur-17684678105_1768467846063.png";
import surfing2 from "@assets/6_1767900397857.png";
import cliff1 from "@assets/image_1767901970596.png";
import cliff2 from "@assets/image_1767901978451.png";
import beach1 from "@assets/image_1767901982409.png";
import sunset from "@assets/utilizzata_nel_sito_2_1768468138750.png";
import jungle from "@assets/image_1767901999444.png";
import culture from "@assets/image_1767902005606.png";
import beach2 from "@assets/image_1767902010759.png";
import beach3 from "@assets/image_1767902020234.png";
import buffalos from "@assets/image_1767902029476.png";
import localLife from "@assets/image_1767902032144.png";
import underwater1 from "@assets/10_1768466448912.png";
import underwater2 from "@assets/10a_1768466448914.png";
import underwater3 from "@assets/11_1768466448915.png";
import horseRiding from "@assets/12_1768466448916.png";
import paragliding from "@assets/13_1768467087237.png";
import motocross from "@assets/14_1768466448918.png";
import riceFields from "@assets/15_1768466448919.png";
import warungSunrise from "@assets/16_1768467310254.png";
import foodPlatter from "@assets/17_1768467310254.png";
import diningExperience from "@assets/18_1768467310255.png";

export default function WhyLombok() {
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
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 drop-shadow-2xl">Lombok is Rising</h1>
              <p className="text-xl md:text-2xl font-light tracking-wide leading-relaxed text-white/90 max-w-3xl mx-auto">
                A rare blend of natural beauty and government-backed tourism infrastructure—built for long-term demand.
              </p>
              <p className="text-sm text-white/70 italic">
                One of Indonesia's Five Super Priority Tourism Destinations (Mandalika, South Lombok).
                <a 
                  href="https://setkab.go.id/en/govt-to-follow-through-plan-for-five-super-priority-tourist-destination-despite-budget-saving-measures/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 ml-1 underline underline-offset-2 hover:text-white transition-colors"
                >
                  Source <ExternalLink className="w-3 h-3" />
                </a>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button 
                  variant="outline" 
                  className="border-white/50 text-white hover:bg-white hover:text-primary transition-all rounded-none px-6 py-5"
                  onClick={() => window.location.href = "/investment#roi-section"}
                >
                  View Investment Model
                </Button>
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-none px-6 py-5"
                  onClick={() => document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Request Brochure
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          
          {/* Section A: The Bali Comparison */}
          <section className="py-24">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">
                "The 'Bali of 20 years ago'—but with infrastructure from day one."
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lombok combines untouched coastline, world-class surf, and a fast-growing tourism ecosystem supported by national-level destination development.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The difference: Lombok's growth is being accelerated by planned destination development and infrastructure upgrades—rather than purely organic demand.
              </p>
            </div>
          </section>

          {/* Section: Why This Matters */}
          <section className="py-16 border-t border-border">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-center">
                Government-backed destination development means lower friction for travelers—and stronger long-term demand for quality stays.
              </p>
              <h3 className="text-xl font-bold mb-6 text-center text-foreground">Why this matters to investors:</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 bg-muted/20 rounded-sm border border-border">
                  <h4 className="font-semibold mb-3 text-foreground">Better access</h4>
                  <p className="text-sm text-muted-foreground">Improved connectivity and infrastructure typically reduce travel friction and support higher occupancy.</p>
                </div>
                <div className="text-center p-6 bg-muted/20 rounded-sm border border-border">
                  <h4 className="font-semibold mb-3 text-foreground">Destination visibility</h4>
                  <p className="text-sm text-muted-foreground">Recurring international events and national promotion increase awareness and demand.</p>
                </div>
                <div className="text-center p-6 bg-muted/20 rounded-sm border border-border">
                  <h4 className="font-semibold mb-3 text-foreground">Long-term positioning</h4>
                  <p className="text-sm text-muted-foreground">Priority destinations tend to receive sustained attention on planning, services, and visitor experience.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section B: Massive Institutional Support */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">Massive Institutional Support</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Lombok's Mandalika area is being developed as a strategic tourism destination—supported by large-scale infrastructure and international events that bring global visibility and recurring visitor demand.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4 italic">
                  Mandalika is developed as part of Indonesia's national tourism push—commonly known as the "10 New Balis" initiative—and is also one of the country's Five Super Priority Destinations.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <Landmark className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Mandalika SEZ destination development (ITDC)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>International motorsport events (MotoGP) driving visibility</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>MotoGP Mandalika 2024 attracted ~120,000 spectators (reported)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Long-term tourism positioning beyond Bali</span>
                  </li>
                </ul>

                <div className="pt-4 text-xs text-muted-foreground border-t border-border/50">
                  <span className="font-medium">Sources: </span>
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
                  <h3 className="text-xl font-bold text-foreground">Easier to Reach Than Ever</h3>
                </div>
                <p className="text-muted-foreground">
                  Lombok Airport served 2.36M+ passengers in 2024, with infrastructure ready for international operations.
                </p>
                <div className="text-xs text-muted-foreground">
                  <a href="https://en.tempo.co/read/1960796/lombok-airport-serves-over-2-3mn-passengers-throughout-2024" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Source: Tempo <ExternalLink className="w-3 h-3 inline" />
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">Tourism Trending Upward</h3>
                </div>
                <p className="text-muted-foreground">
                  Official statistics track foreign visitor arrivals through Lombok's main gateway—providing transparent, month-by-month signals of growing demand.
                </p>
              </div>
            </div>
          </section>

          {/* Section: What to Visit */}
          <section className="py-24 border-t border-border">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium mb-4">What to Visit</h2>
              <p className="text-lg text-muted-foreground">A destination with depth—not just beach.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Pink Beach */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg">
                    <img src={pinkBeach1} alt="Pink Beach Lombok" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg">
                    <img src={pinkBeach2} alt="Pink Beach Lombok" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Pink Beach</h3>
                  <p className="text-sm text-muted-foreground mt-2">One of the world's few pink sand beaches—rare coral creates the stunning color.</p>
                </div>
              </div>

              {/* Mount Rinjani */}
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
                  <img src={rinjani} alt="Mount Rinjani Crater Lake" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Mount Rinjani</h3>
                  <p className="text-sm text-muted-foreground mt-2">Indonesia's second-highest volcano with a stunning crater lake—world-class trekking.</p>
                </div>
              </div>

              {/* Waterfalls */}
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg bg-muted/10">
                  <img src={waterfalls} alt="Lombok Waterfalls" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Waterfalls</h3>
                  <p className="text-sm text-muted-foreground mt-2">Hidden jungle waterfalls in the north—untouched rainforest landscapes.</p>
                </div>
              </div>

              {/* Snorkeling & Diving */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={underwater1} alt="Underwater Statues" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={underwater2} alt="Tropical Fish" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="col-span-2 aspect-[2/1] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={underwater3} alt="Sea Turtle" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Snorkeling & Diving</h3>
                  <p className="text-sm text-muted-foreground mt-2">Crystal clear waters with vibrant coral reefs, tropical fish, and majestic sea turtles.</p>
                </div>
              </div>

              {/* Adventure Sports */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={horseRiding} alt="Horse Riding on Beach" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={paragliding} alt="Paragliding over Coast" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="col-span-2 aspect-[2/1] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={motocross} alt="Motocross Tour" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Adventure & Sports</h3>
                  <p className="text-sm text-muted-foreground mt-2">From paragliding over the coast to motocross tours and horse riding on the beach.</p>
                </div>
              </div>

              {/* Tetebatu Rice Fields */}
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={riceFields} alt="Tetebatu Rice Fields" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Tetebatu Rice Fields</h3>
                  <p className="text-sm text-muted-foreground mt-2">The green heart of Lombok—stunning tiered rice paddies with Rinjani as a backdrop.</p>
                </div>
              </div>

              {/* Local Flavors & Dining */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={warungSunrise} alt="Warung Sunrise Gili Islands" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={foodPlatter} alt="Lombok Traditional Food" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="col-span-2 aspect-[2/1] rounded-sm overflow-hidden shadow-lg bg-muted/5">
                    <img src={diningExperience} alt="Dining with a View" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
                <div className="text-center pt-2">
                  <h3 className="text-xl font-bold text-foreground">Local Flavors & Dining</h3>
                  <p className="text-sm text-muted-foreground mt-2">From beachfront warungs to elevated dining experiences with panoramic views.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Surfing */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">World-Class Surf Breaks</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  South Lombok is home to some of Asia's best surf spots. From beginner-friendly beach breaks to challenging reef breaks, Lombok attracts surfers from around the world year-round.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Desert Point—one of the world's longest left-handers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Gerupuk Bay—5 breaks for all skill levels</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Consistent swells from April to October</span>
                  </li>
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
                  <img src={surfing1} alt="Surfing in Lombok" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
                  <img src={surfing2} alt="Lombok Coastline for Surfing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </section>

          {/* Section: Beautiful Beaches */}
          <section className="py-24 border-t border-border">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium mb-4">Beautiful Beaches</h2>
              <p className="text-lg text-muted-foreground">Pristine white sand, crystal-clear waters, and untouched coastline.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                <img src={beach1} alt="Lombok Beach" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                <img src={beach2} alt="Lombok Beach" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                <img src={beach3} alt="Lombok Beach" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                <img src={buffalos} alt="Lombok Beach Life" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </section>

          {/* Section: Dramatic Cliffs */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">Dramatic Cliffs</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Lombok's southern coastline features dramatic limestone cliffs that plunge into turquoise waters—a striking contrast to the calm beaches of the north.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                  <img src={cliff1} alt="Lombok Cliffs" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                  <img src={cliff2} alt="Lombok Cliffs" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </section>

          {/* Section: Tropical Nature & Sunsets */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
                <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={jungle} alt="Lombok Jungle" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="aspect-square rounded-sm overflow-hidden shadow-lg bg-muted/5">
                  <img src={sunset} alt="Lombok Sunset" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
              <div className="space-y-6 order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">Tropical Paradise</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Lush rainforests, swaying palms, and legendary sunsets—Lombok offers the unspoiled tropical experience that travelers dream of.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Local Culture */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">Authentic Local Culture</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Experience the rich Sasak culture—traditional ceremonies, warm hospitality, and a way of life that has remained unchanged for generations.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                  <img src={culture} alt="Sasak Culture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-lg">
                  <img src={localLife} alt="Local Life Lombok" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </section>

          {/* Investment Process Support Card */}
          <section className="py-16 border-t border-border">
            <div className="max-w-3xl mx-auto">
              <Card className="border-none shadow-lg bg-muted/30">
                <CardContent className="pt-8 pb-8 px-8 space-y-4 text-center">
                  <h3 className="text-2xl font-bold text-foreground">Investment Process Support</h3>
                  <p className="text-muted-foreground">
                    Clear purchase steps, document package, and notary-led process for international buyers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Section F: CTA */}
          <section id="cta-section" className="py-24 border-t border-border">
            <div className="bg-primary text-white rounded-sm p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl" />
              
              <h2 className="text-4xl md:text-5xl font-serif mb-10 relative z-10">Don't Miss the Next Wave.</h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-base px-8 h-14 rounded-none">
                  Request Full Market Report
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-base px-8 h-14 rounded-none">
                  View ROI Projections
                </Button>
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 h-14 rounded-none">
                  Request Brochure
                </Button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </Layout>
  );
}
