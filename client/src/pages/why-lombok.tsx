import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, TrendingUp, Landmark, Waves, Plane, Sun, MapPin, ShieldCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import aerialView from "@assets/stock_images/aerial_view_lombok_c_b01fa180.jpg";

export default function WhyLombok() {
  return (
    <Layout>
      <div className="pt-24 pb-12 bg-background min-h-screen">
        
        {/* Header Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden mb-24">
          <div className="absolute inset-0 z-0">
            <img 
              src={aerialView} 
              alt="Lombok Pristine Coastline" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />
          </div>
          <div className="container relative z-10 px-8 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 drop-shadow-2xl">Lombok is Rising</h1>
              <p className="text-xl md:text-3xl font-light tracking-wide leading-relaxed text-white/90">
                The most strategic real estate opportunity in Southeast Asia. 
                Invest where nature meets massive government-backed infrastructure.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          
          {/* Section 1: The Bali Comparison */}
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full">
                Market Comparison
              </div>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">"The Bali of 20 Years Ago" — But Better.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Everyone knows someone who regrets not buying land in Seminyak or Canggu 15 years ago. 
                Lombok is currently at that exact same inflection point, but with a critical advantage: 
                <strong> better infrastructure from day one.</strong>
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-bold flex items-center gap-2 text-primary">
                    <TrendingUp className="w-4 h-4" /> 15-25% Yearly Growth
                  </h4>
                  <p className="text-sm text-muted-foreground">Conservative land appreciation in south Lombok's prime coastal pockets.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold flex items-center gap-2 text-primary">
                    <Users className="w-4 h-4" /> Surge in Demand
                  </h4>
                  <p className="text-sm text-muted-foreground">Tourism numbers hitting record highs post-MotoGP debut in Mandalika.</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src={aerialView} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt="Coastal Beauty" 
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="text-sm font-light italic">South Lombok Coastline: Pristine, Protected, and Profitable.</p>
              </div>
            </div>
          </div>

          {/* Section 2: Strategic Infrastructure */}
          <div className="mb-32">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-serif mb-6">Massive Institutional Support</h2>
              <p className="text-muted-foreground">
                Unlike organic growth, Lombok is part of the Indonesian government's "10 New Balis" program, 
                triggering billions in foreign and domestic investment.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-none shadow-md bg-muted/30">
                <CardContent className="pt-8 space-y-4">
                  <Plane className="w-8 h-8 text-primary" />
                  <h3 className="text-xl font-bold">Lombok International Airport</h3>
                  <p className="text-sm text-muted-foreground">Expanded runway to accommodate wide-body jets. Direct 2-3 hour flights from major hubs like Singapore and Australia.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md bg-muted/30">
                <CardContent className="pt-8 space-y-4">
                  <Landmark className="w-8 h-8 text-primary" />
                  <h3 className="text-xl font-bold">Mandalika Mega Project</h3>
                  <p className="text-sm text-muted-foreground">A $3 billion special economic zone (SEZ) featuring the Pertamina Mandalika International Street Circuit (MotoGP).</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md bg-muted/30">
                <CardContent className="pt-8 space-y-4">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                  <h3 className="text-xl font-bold">Favorable Regulations</h3>
                  <p className="text-sm text-muted-foreground">Simplified ownership laws for international investors and tax incentives for tourism-related developments.</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Section 3: Lifestyle & Nature */}
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="order-2 lg:order-1 relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
               <img src={aerialView} className="w-full h-full object-cover" alt="Surf & Nature" />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-4xl font-serif leading-tight">The Ultimate Destination for the "New Luxury" Traveler.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Modern high-net-worth travelers are fleeing the noise. They seek authentic, quiet, and sustainable luxury. Lombok offers exactly that.
              </p>
              <ul className="space-y-6">
                {[
                  { title: "World-Class Surf", desc: "Legendary spots like Desert Point and Mawi draw high-end surf tourism year-round." },
                  { title: "Pristine Marine Life", desc: "The famous Gili islands and the 'Secret Gilis' of the south offer unmatched diving and sailing." },
                  { title: "Mount Rinjani", desc: "One of the world's most beautiful trekking destinations, creating diversified tourism interest." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1"><Check className="text-primary w-5 h-5" /></div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-primary text-white rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl mb-16">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl" />
             
             <h2 className="text-4xl md:text-5xl font-serif mb-8 relative z-10">Don't Miss the Next Wave.</h2>
             <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 relative z-10">
               Lombok is transition from a "hidden gem" to a global luxury hub. 
               Our villas secure you a piece of this growth at current entry-level pricing.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
               <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-10 h-14">
                 Request Full Market Report
               </Button>
               <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-10 h-14">
                 View ROI Projections
               </Button>
             </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}

import { motion } from "framer-motion";
