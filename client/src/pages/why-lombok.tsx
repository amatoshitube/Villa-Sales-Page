import { motion } from "framer-motion";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, Landmark, Plane, Mountain, Waves, Anchor, Wind } from "lucide-react";
import aerialView from "@assets/stock_images/aerial_view_lombok_c_b01fa180.jpg";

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
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-8">
                "The 'Bali of 20 years ago'—but with infrastructure from day one."
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lombok combines untouched coastline, world-class surf, and a fast-growing tourism ecosystem supported by national-level destination development.
              </p>
            </div>
          </section>

          {/* Section B: Massive Institutional Support */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight">Massive Institutional Support</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Lombok's Mandalika area is being developed as a strategic tourism destination—supported by large-scale infrastructure and international events that bring global visibility and recurring visitor demand.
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
                    <span>Long-term tourism positioning beyond Bali</span>
                  </li>
                </ul>
              </div>
              <div className="aspect-[4/3] bg-muted/30 border border-border rounded-sm flex items-center justify-center">
                <span className="text-muted-foreground text-sm">[Immagine placeholder]</span>
              </div>
            </div>
          </section>

          {/* Section C: Air Connectivity */}
          <section className="py-24 border-t border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 aspect-[4/3] bg-muted/30 border border-border rounded-sm flex items-center justify-center">
                <span className="text-muted-foreground text-sm">[Immagine placeholder]</span>
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight">Lombok is easier to reach than ever</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Air connectivity is improving, and passenger volumes continue to grow—supporting higher tourism flow and longer seasons.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <Plane className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Airport passenger traffic reported at 2.36M+ in 2024 (Tempo)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Infrastructure readiness for international operations (Antara)</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section D: Tourism Trending */}
          <section className="py-24 border-t border-border">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-8">Tourism is trending upward</h2>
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
                <h2 className="text-3xl md:text-4xl font-serif leading-tight">A destination with depth (not just beach)</h2>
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
