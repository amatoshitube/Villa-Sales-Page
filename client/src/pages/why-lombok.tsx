import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { MapPin, Sun, Waves, Plane } from "lucide-react";
import aerialView from "@assets/stock_images/aerial_view_lombok_c_b01fa180.jpg";

// Using stock images for now as placeholders if specific ones aren't available
// In a real scenario, we'd have specific images for Kuta Lombok, Mandalika, etc.

export default function WhyLombok() {
  return (
    <Layout>
      <div className="pt-24 pb-12 bg-background min-h-screen">
        
        {/* Header */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
          <div className="absolute inset-0 z-0">
            <img 
              src={aerialView} 
              alt="Lombok Coastline" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="container relative z-10 px-8 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-serif mb-6">Why Lombok?</h1>
            <p className="text-xl md:text-2xl font-light tracking-wide max-w-3xl mx-auto">
              The Next Bali. Unspoiled nature, world-class surf, and rapid infrastructure growth.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif">A Destination on the Rise</h2>
              <p className="text-muted-foreground leading-relaxed">
                Lombok is often compared to Bali 20 years ago—stunningly beautiful, culturally rich, but without the traffic and overdevelopment. 
                With the new Mandalika International Circuit hosting Moto GP and the government's "10 New Balis" initiative, 
                Lombok is receiving massive infrastructure investment while maintaining its authentic charm.
              </p>
              <ul className="space-y-4 mt-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">International Airport</h4>
                    <p className="text-sm text-muted-foreground">Direct flights from Singapore, Kuala Lumpur, and Perth. Only 30 min flight from Bali.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Waves className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">World-Class Surf</h4>
                    <p className="text-sm text-muted-foreground">Home to legendary waves like Desert Point and Mawi, attracting high-net-worth tourism year-round.</p>
                  </div>
                </li>
                 <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Sun className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Year-Round Season</h4>
                    <p className="text-sm text-muted-foreground">Tropical climate with a drier season than Bali, ensuring longer peak rental periods.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
               {/* Placeholder for a map or another scenic shot */}
               <div className="absolute inset-0 bg-muted flex items-center justify-center">
                  <img src={aerialView} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Lombok Landscape" />
               </div>
            </div>
          </div>

          <div className="text-center bg-muted/30 p-12 rounded-2xl mb-16">
             <h2 className="text-3xl font-serif mb-6">Invest Early in the Growth Curve</h2>
             <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
               Land values in prime south Lombok have appreciated consistently over the last 5 years. 
               Entering now secures your position before the market fully matures like Seminyak or Canggu.
             </p>
             <Button size="lg" className="bg-primary text-primary-foreground">
               Request Market Report & ROI
             </Button>
          </div>

        </div>
      </div>
    </Layout>
  );
}
