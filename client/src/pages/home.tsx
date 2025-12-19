import { motion } from "framer-motion";
import { ArrowRight, Check, MapPin, TrendingUp, ShieldCheck, Sun, DollarSign, Home as HomeIcon, Building2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

// Images
import heroImage from "@assets/image_1766139698809.png";
import villaExterior from "@assets/stock_images/luxury_modern_tropic_de95aa4c.jpg";
import villaInterior from "@assets/stock_images/luxury_villa_interio_f0fcaec7.jpg";
import aerialView from "@assets/stock_images/aerial_view_lombok_c_b01fa180.jpg";
import uniqueBg from "@assets/1_1766069199928.png";
import diningImage from "@assets/1_1766073570555.png";
import bedImage from "@assets/12_1766069307448.png";
import bathImage from "@assets/13_1766069307449.png";
import livingRoomImage from "@assets/3_1766088823679.png";
import bedroomOceanViewImage from "@assets/11_1766089125725.png";
import masterBedroomOceanImage from "@assets/16_1766088823681.png";
import poolTeraceImage from "@assets/9_1766089901521.jpg";
import bathroomLuxuryImage from "@assets/14_1766089901521.png";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(6, "Phone number is required"),
});

export default function Home() {
  const { toast } = useToast();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const galleryImages = [
    diningImage,
    livingRoomImage,
    bedroomOceanViewImage,
    bathImage,
    bathroomLuxuryImage,
    poolTeraceImage
  ];

  useEffect(() => {
    // const interval = setInterval(() => {
    //   setCurrentImageIndex((prev) => (prev + 3) % galleryImages.length);
    // }, 7000);
    // return () => clearInterval(interval);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Brochure Requested",
      description: "We'll send the investment deck to your email shortly.",
    });
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 h-20 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold tracking-tighter text-primary">LOMBOK ESTATES</div>
          <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white transition-colors">
            Schedule a Private Call
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Luxury Villa Infinity Pool" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container relative z-10 px-8 md:px-12 lg:px-20 text-center text-white">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-6"
          >
            <motion.h1 variants={fadeIn} className="text-6xl md:text-7xl font-serif font-medium leading-tight max-w-5xl mx-auto">
              Invest in Luxury Ocean-View Villas in Lombok
            </motion.h1>
            <div className="grid md:grid-cols-2 gap-12 w-full max-w-6xl mx-auto mt-12 px-4">
              {/* Left Column - Property Features */}
              <motion.div variants={fadeIn} className="flex flex-col items-start space-y-3">
                 <p className="text-lg md:text-2xl font-light text-white/90 tracking-wide">· Fully detached villas</p>
                 <p className="text-lg md:text-2xl font-light text-white/90 tracking-wide">· Private Pool</p>
                 <p className="text-lg md:text-2xl font-light text-white/90 tracking-wide">· Ocean view</p>
              </motion.div>

              {/* Right Column - Investment Features */}
              <motion.div variants={fadeIn} className="flex flex-col items-end space-y-3 text-right">
                <p className="text-base md:text-xl font-medium text-white/95">Projected 25% Annual ROI</p>
                <p className="text-base md:text-xl font-light text-white/90">Freehold Property</p>
                <p className="text-base md:text-xl font-light text-white/90">3 different investment strategies</p>
                <p className="text-sm md:text-lg font-light text-white/80 max-w-md">End-to-end legal & notary assistance for international buyers</p>
              </motion.div>
            </div>
            <motion.div variants={fadeIn} className="pt-8">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 h-auto rounded-none">
                Request Full Brochure & ROI Details
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why This Investment Is Unique */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={uniqueBg} 
            alt="Luxury Villa Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 mx-auto px-8 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-8 text-white">Why This Investment Is Unique</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              {
                icon: TrendingUp,
                title: "High Capital Appreciation",
                desc: "Early entry into a booming Lombok market with projected land value increase of 15–20% per year."
              },
              {
                icon: DollarSign,
                title: "Flexible Ownership & Management Options",
                desc: "Autonomous management, Revenue Share, or Guaranteed Income – you choose your level of involvement."
              },
              {
                icon: ShieldCheck,
                title: "Legal & Notary Support",
                desc: "All legal and bureaucratic steps are handled by a certified Indonesian notary, so you can invest safely from anywhere in the world."
              },
              {
                icon: Sun,
                title: "Limited Availability & Tourism Growth",
                desc: ["Limited opportunity: only 2 ocean-view villas left.", "Visitor numbers are surging with new Moto GP circuit and international airport expansion."]
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-start space-y-4 p-6 bg-background/90 border border-border hover-elevate rounded-sm backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                {Array.isArray(item.desc) ? (
                  <div className="space-y-3">
                    {item.desc.map((line, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground leading-relaxed">{line}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 h-auto rounded-none">
              Request Full Brochure & ROI Details
            </Button>
          </div>
        </div>
      </section>

      {/* The Product (Villas) */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">Modern Tropical Villas Designed for Long-Term Value</h2>
              <p className="text-lg text-muted-foreground">
                Luxury tropical villas engineered for privacy, durability, and high rental demand.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-base mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {[
                      "2-Bedroom Villas with En-suite Bathrooms",
                      "Private Infinity Pool",
                      "Open-Plan Living & Western Kitchen",
                      "Total Privacy Design (Standalone Villas)",
                      "High-End Natural Materials",
                      "Smart Home Integration for efficient management and guest experience"
                    ].map((feat, i) => (
                      <li key={i} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-base mb-3">On-site Amenities:</h4>
                  <ul className="space-y-2">
                    {[
                      "Ocean-View Café & Lounge (High-quality breakfasts and light lunches)",
                      "Private Parking for Each Villa"
                    ].map((amenity, i) => (
                      <li key={i} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-primary" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center p-4 border border-border">
                  <div className="text-2xl font-serif font-bold text-primary">140m²</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Living Area</div>
                </div>
                <div className="text-center p-4 border border-border">
                  <div className="text-2xl font-serif font-bold text-primary">30m²</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Deck</div>
                </div>
                <div className="text-center p-4 border border-border">
                  <div className="text-2xl font-serif font-bold text-primary">12-15%</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Est. Yield</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {/* Main Image */}
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-sm shadow-xl"
              >
                <img 
                  src={galleryImages[currentImageIndex]} 
                  alt={`Villa Gallery Main`}
                  className="w-full h-96 object-cover"
                />
              </motion.div>

              {/* Thumbnails */}
              <div className="grid grid-cols-6 gap-2">
                {galleryImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative overflow-hidden rounded-sm transition-all duration-300 ${
                      currentImageIndex === index 
                        ? "ring-2 ring-primary ring-offset-2 opacity-100" 
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Options */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-white mb-4">Investment Strategies</h2>
            <p className="text-primary-foreground/80">Choose the management model that fits your portfolio goals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Option 1 */}
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Self Management</CardTitle>
                <CardDescription className="text-white/60">Maximum Control</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-3xl font-bold">100% <span className="text-sm font-normal text-white/60">Profit</span></div>
                <p className="text-sm text-white/80">
                  You own the villa and manage it entirely. Ideal for those who want a holiday home they can also rent out privately.
                </p>
                <Separator className="bg-white/10" />
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2"><Check className="w-4 h-4" /> Full Usage Rights</li>
                  <li className="flex gap-2"><Check className="w-4 h-4" /> You Control Pricing</li>
                  <li className="flex gap-2"><Check className="w-4 h-4" /> Low HOA Fees</li>
                </ul>
              </CardContent>
            </Card>

            {/* Option 2 */}
            <Card className="bg-accent text-accent-foreground border-none transform md:-translate-y-4 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-white text-xs font-bold px-3 py-1 uppercase">Most Popular</div>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Revenue Share</CardTitle>
                <CardDescription className="text-accent-foreground/70">Passive Income</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-3xl font-bold">80/20 <span className="text-sm font-normal text-accent-foreground/70">Split</span></div>
                <p className="text-sm">
                  We handle all marketing, guests, and maintenance. You receive 80% of the rental profit. Completely hands-off.
                </p>
                <Separator className="bg-black/10" />
                <ul className="space-y-2 text-sm font-medium">
                  <li className="flex gap-2"><Check className="w-4 h-4" /> Professional Management</li>
                  <li className="flex gap-2"><Check className="w-4 h-4" /> Global Marketing</li>
                  <li className="flex gap-2"><Check className="w-4 h-4" /> 30 Days Personal Use</li>
                </ul>
              </CardContent>
            </Card>

            {/* Option 3 */}
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Guaranteed Return</CardTitle>
                <CardDescription className="text-white/60">Zero Risk</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-3xl font-bold">€20,000 <span className="text-sm font-normal text-white/60">/ Year</span></div>
                <p className="text-sm text-white/80">
                  Fixed income guaranteed for the first 3 years, regardless of occupancy rates. We take all the risk.
                </p>
                <Separator className="bg-white/10" />
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2"><Check className="w-4 h-4" /> Fixed Bankable Income</li>
                  <li className="flex gap-2"><Check className="w-4 h-4" /> No Maintenance Costs</li>
                  <li className="flex gap-2"><Check className="w-4 h-4" /> 3 Year Contract</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust & Process */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-serif mb-6">Secure Investment Process</h2>
              <p className="text-muted-foreground mb-8">
                We make investing in Indonesia simple and secure for international buyers. 
                Our legal team handles all due diligence, notary coordination, and tax structuring.
              </p>
              
              <div className="space-y-8">
                {[
                  { title: "Reservation", desc: "Lock in your unit and price with a refundable deposit." },
                  { title: "Legal & Due Diligence", desc: "Contract review with notary. Structure setup (PMA or Leasehold)." },
                  { title: "Construction Milestones", desc: "Payments linked to physical progress. Regular video updates." },
                  { title: "Handover & Rental", desc: "Final inspection, furniture installation, and rental listing go-live." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-background p-8 border border-border">
              <h3 className="text-2xl font-serif mb-6">Developer Transparency</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Building2 className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <div className="font-bold">Experienced Team</div>
                    <p className="text-sm text-muted-foreground">Over 10 years of experience building luxury villas in Bali and Lombok.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <DollarSign className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <div className="font-bold">Escrow Payments</div>
                    <p className="text-sm text-muted-foreground">Funds are held in notary escrow and released only upon milestone completion.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Calendar className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <div className="font-bold">On-Time Delivery Guarantee</div>
                    <p className="text-sm text-muted-foreground">Penalty clauses in contract for any construction delays.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-border">
                <div className="text-sm text-muted-foreground italic">
                  "The team at Lombok Estates made the process incredibly smooth. The weekly video updates gave me total peace of mind."
                </div>
                <div className="mt-2 font-medium">– Marc D., Investor from Switzerland</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Don't Miss the Opportunity</h2>
            <p className="text-xl text-muted-foreground">
              Only 4 units remaining in Phase 1 at pre-construction prices.
            </p>
          </div>

          <div className="bg-card p-8 md:p-12 border border-border shadow-lg">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-serif">Get the Investment Deck</h3>
                <p className="text-muted-foreground">
                  Receive our comprehensive brochure including:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> Full Floor Plans</li>
                  <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> Detailed ROI Projections</li>
                  <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> Location Analysis</li>
                  <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> Legal Guide for Foreigners</li>
                </ul>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Full Name</Label>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Email Address</Label>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <Label>WhatsApp / Phone</Label>
                        <FormControl>
                          <Input placeholder="+1 234 567 890" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg">
                    Download Brochure Now
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-serif font-bold text-white">LOMBOK ESTATES</div>
          <div className="text-sm text-white/40">
            © 2024 Lombok Estates. All rights reserved. <br/>
            Invest responsibly. Past performance is not indicative of future results.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
