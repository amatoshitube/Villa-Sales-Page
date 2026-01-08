import { motion } from "framer-motion";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, Landmark, Plane, Mountain, Waves, Anchor, Wind, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import aerialView from "@assets/stock_images/aerial_view_lombok_c_b01fa180.jpg";
import mandalikaCircuit from "@assets/8_1767895782795.png";

export default function WhyLombok() {
  return (
    <Layout>
      <div className="pb-12 bg-background min-h-screen">
        
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={aerialView} 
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

          {/* Section C: Air Connectivity */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="order-2 lg:order-1 aspect-[4/3] bg-muted/30 border border-border rounded-sm flex items-center justify-center">
                <span className="text-muted-foreground text-sm">[Immagine placeholder]</span>
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">Lombok is easier to reach than ever</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Air connectivity is improving, and passenger volumes continue to grow—supporting higher tourism flow and longer seasons.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <Plane className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Lombok Airport served 2.36M+ passengers in 2024 (reported)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Infrastructure readiness for international operations (Antara)</span>
                  </li>
                </ul>

                <div className="pt-4 text-xs text-muted-foreground border-t border-border/50">
                  <span className="font-medium">Source: </span>
                  <a href="https://en.tempo.co/read/1960796/lombok-airport-serves-over-2-3mn-passengers-throughout-2024" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Tempo <ExternalLink className="w-3 h-3 inline" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Section D: Tourism Trending */}
          <section className="py-24 border-t border-border">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-8 text-foreground font-medium">Tourism is trending upward</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Official statistics track foreign visitor arrivals through Lombok's main international gateway—providing transparent, month-by-month signals of demand.
              </p>
              <div className="mt-12 aspect-[16/9] bg-muted/30 border border-border rounded-sm flex items-center justify-center">
                <span className="text-muted-foreground text-sm">[Immagine/Grafico placeholder]</span>
              </div>
            </div>
          </section>

          {/* Section E: Destination with Depth */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight text-foreground font-medium">A destination with depth (not just beach)</h2>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <Mountain className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Mount Rinjani & crater lake trekking</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Waves className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Waterfalls and rainforest landscapes in the north</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Anchor className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>The Gili Islands for diving, sailing, and slow luxury</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Wind className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>World-class surf breaks (South Lombok)</span>
                  </li>
                </ul>
              </div>
              <div className="aspect-[4/3] bg-muted/30 border border-border rounded-sm flex items-center justify-center">
                <span className="text-muted-foreground text-sm">[Immagine placeholder]</span>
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
