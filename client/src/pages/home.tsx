import { motion } from "framer-motion";
import { ArrowRight, Check, MapPin, TrendingUp, ShieldCheck, Sun, DollarSign, Home as HomeIcon, Building2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

import groundFloorPlan from "@assets/image_1766224338258.png";
import firstFloorPlan from "@assets/image_1766224348470.png";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Download, ZoomIn } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  preferredContact: z.enum(["email", "whatsapp"], {
    required_error: "Please select a preferred contact method",
  }),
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
      preferredContact: "email",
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
            className="max-w-4xl mx-auto space-y-16"
          >
            <motion.h1 variants={fadeIn} className="text-6xl md:text-7xl font-serif font-medium leading-tight max-w-5xl mx-auto">
              Invest in Luxury Ocean-View Villas in Lombok
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl md:text-2xl font-light tracking-[0.15em] uppercase text-white/90 max-w-4xl mx-auto whitespace-nowrap">
              Fully detached villas <span className="mx-3 opacity-50">|</span> Private Pool <span className="mx-3 opacity-50">|</span> Ocean view
            </motion.p>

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
            <h2 className="text-4xl mb-8 text-white">Why This Investment Is Unique</h2>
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
              <h2 className="text-4xl md:text-5xl leading-tight">Modern Tropical Villas Designed for Long-Term Value</h2>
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
                  <div className="text-2xl font-bold text-primary">140m²</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Living Area</div>
                </div>
                <div className="text-center p-4 border border-border">
                  <div className="text-2xl font-bold text-primary">32m²</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Deck</div>
                </div>
                <div className="text-center p-4 border border-border">
                  <div className="text-2xl font-bold text-primary">€245,000</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Price</div>
                  <div className="text-[11px] text-muted-foreground mt-3">Payment schedule and contract terms available in the brochure.</div>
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
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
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

              {/* Floor Plan */}
              <div className="pt-8">
                <h3 className="text-xl mb-4">Floor Plan</h3>
                <div className="flex items-start gap-6">
                  <div className="w-32 h-32 bg-white p-2 border border-border shadow-sm rounded-sm shrink-0">
                    <img 
                      src={groundFloorPlan} 
                      alt="Ground Floor Plan Mini Preview" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                          <ZoomIn className="w-4 h-4" />
                          View / Zoom
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl w-full h-[90vh] p-0 overflow-hidden bg-white/95 backdrop-blur-xl border-none flex items-center justify-center">
                         <Carousel className="w-full max-w-4xl">
                          <CarouselContent>
                            <CarouselItem className="flex items-center justify-center h-[80vh] p-4">
                              <img 
                                src={groundFloorPlan} 
                                alt="Ground Floor Plan" 
                                className="max-w-full max-h-full object-contain"
                              />
                            </CarouselItem>
                            <CarouselItem className="flex items-center justify-center h-[80vh] p-4">
                              <img 
                                src={firstFloorPlan} 
                                alt="First Floor Plan" 
                                className="max-w-full max-h-full object-contain"
                              />
                            </CarouselItem>
                          </CarouselContent>
                          <CarouselPrevious className="-left-4 lg:-left-12" />
                          <CarouselNext className="-right-4 lg:-right-12" />
                        </Carousel>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Options */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-white mb-4">Investment Strategies</h2>
            <p className="text-primary-foreground/80">Choose the management model that fits your portfolio goals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Option 1 */}
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Self Management</CardTitle>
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
            <Card className="bg-accent text-accent-foreground border-none shadow-2xl relative overflow-hidden">
              <CardHeader>
                <CardTitle className="text-2xl">Revenue Share</CardTitle>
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
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm relative overflow-hidden">
              <div className="p-4 pb-0">
                <div className="inline-block bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide mb-2">Only 1 slot left</div>
                <p className="text-[11px] text-white/70 leading-tight">2 villas remaining • Guaranteed Return available for 1 villa only. Allocation is first-come, first-served.</p>
              </div>
              <CardHeader className="pt-4">
                <CardTitle className="text-2xl">Guaranteed Return</CardTitle>
                <CardDescription className="text-white/60">Predictable cashflow</CardDescription>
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
                <div className="pt-2">
                  <Button className="w-full bg-white text-primary hover:bg-white/90 font-bold">
                    Reserve Guaranteed Return Slot
                  </Button>
                  <p className="text-[10px] text-center mt-2 text-white/60">We confirm availability within 24h.</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-white/80 text-sm font-light tracking-wide">
              Legal & notary support included  •  International buyer-friendly process
            </p>
          </div>
        </div>
      </section>

      {/* ROI & Cashflow Scenarios */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">ROI & Cashflow Scenarios</h2>
            <p className="text-muted-foreground">Numbers you can verify. Conservative vs Upside scenarios.</p>
          </div>

          <Tabs defaultValue="revenue-share" className="max-w-4xl mx-auto mb-12">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-xl grid-cols-3">
                <TabsTrigger value="self-managed">Self-managed</TabsTrigger>
                <TabsTrigger value="revenue-share">Revenue share</TabsTrigger>
                <TabsTrigger value="guaranteed">Guaranteed</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="revenue-share" className="space-y-8">
              {/* KPIs */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { label: "Estimated Net Yield *", value: "13.3%", sub: "" },
                  { label: "Projected annual net income", value: "32 k", sub: "" },
                  { label: "Payback / break-even estimate", value: "7 years", sub: "" },
                ].map((stat, i) => (
                  <Card key={i} className="bg-background border-border">
                    <CardContent className="p-6 text-center">
                      <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                      <div className="text-3xl font-bold text-primary font-mono">{stat.value} <span className="text-sm font-normal text-muted-foreground">{stat.sub}</span></div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Table */}
              <div className="border border-border rounded-lg overflow-hidden bg-background">
                <div className="grid grid-cols-3 bg-muted/50 p-4 border-b border-border font-medium text-sm">
                  <div>Metric</div>
                  <div className="text-right">Conservative</div>
                  <div className="text-right">Upside</div>
                </div>
                {[
                  { label: "ADR gross", cons: "140 €", up: "180 €" },
                  { label: "ADR after OTA (18%)", cons: "115 €", up: "148 €" },
                  { label: "Occupancy", cons: "65%", up: "85%" },
                  { label: "Net revenue after OTA", cons: "€27.236", up: "€45.793" },
                  { label: "Operating costs", cons: "€6.000", up: "€5.000" },
                  { label: "Management fee", cons: "€4.247", up: "€8.159" },
                  { label: "Net income", cons: "€16.989", up: "€32.634", highlight: true },
                  { label: "Estimated Net Yield *", cons: "6,9%", up: "13,3%", highlight: true },
                  { label: "Total Return", cons: "7,6%", up: "14,4%", highlight: true },
                ].map((row, i) => (
                  <div key={i} className={`grid grid-cols-3 p-4 border-b border-border last:border-0 text-sm ${row.highlight ? "bg-primary/5 font-bold" : ""}`}>
                    <div className={row.highlight ? "text-primary" : "text-muted-foreground"}>{row.label}</div>
                    <div className="text-right font-mono">{row.cons}</div>
                    <div className="text-right font-mono">{row.up}</div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="guaranteed" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { label: "Estimated Net Yield *", value: "8.3%", sub: "" },
                  { label: "Guaranteed annual income", value: "€20,000", sub: "fixed" },
                  { label: "Contract Duration", value: "3 years", sub: "renewable" },
                ].map((stat, i) => (
                  <Card key={i} className="bg-background border-border">
                    <CardContent className="p-6 text-center">
                      <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                      <div className="text-3xl font-bold text-primary font-mono">{stat.value} <span className="text-sm font-normal text-muted-foreground">{stat.sub}</span></div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="border border-border rounded-lg overflow-hidden bg-background p-8 text-center">
                <h3 className="text-2xl mb-6">Worry-Free Fixed Income</h3>
                <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto text-left">
                  <div>
                    <h4 className="font-bold mb-4 text-green-600">Included (We Pay)</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> All Marketing & Booking Fees</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Daily Housekeeping & Staff</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Pool & Garden Maintenance</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Utilities (Water, Electricity, WiFi)</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Minor Repairs & Maintenance</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-4 text-primary">Your Responsibilities</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Annual Property Tax (~€100)</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Building Insurance (~€250)</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Enjoying your passive income</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="self-managed" className="space-y-8">
              <div className="text-center py-12 bg-background border border-border rounded-lg">
                <h3 className="text-xl mb-4">Complete Financial Freedom</h3>
                <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                  With the self-managed option, you keep 100% of the revenue. You are responsible for marketing, guest communication, and paying staff salaries directly.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto px-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold mb-1">100%</div>
                    <div className="text-xs uppercase text-muted-foreground">Revenue</div>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold mb-1">Flex</div>
                    <div className="text-xs uppercase text-muted-foreground">Pricing</div>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold mb-1">Full</div>
                    <div className="text-xs uppercase text-muted-foreground">Control</div>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold mb-1">DIY</div>
                    <div className="text-xs uppercase text-muted-foreground">Marketing</div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <div className="mt-8 p-6 rounded-lg border border-border/50 bg-blue-50/30 dark:bg-blue-950/20">
              <h4 className="font-bold text-sm mb-4 text-primary">* What does "Estimated Net Yield" include?</h4>
              <ul className="space-y-2 text-xs text-muted-foreground ml-8">
                <li>✓ OTA fees (18%)</li>
                <li>✓ Operating costs</li>
                <li>✓ Management fee (20% of operating profit)</li>
              </ul>
              <p className="text-[10px] mt-3 text-muted-foreground italic">
                Many ads show gross ROI (before OTA & costs). We show net yield—what you actually take home.
              </p>
            </div>

            <div className="mt-6 bg-muted/30 p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Assumptions used:</h4>
              <ul className="grid md:grid-cols-2 gap-2 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">• Medium season occupancy rates based on comparable local villas</li>
                <li className="flex items-start gap-2">• OTA Commissions (Airbnb/Booking.com): averaged at 18%</li>
                <li className="flex items-start gap-2">• Annual housekeeping, pool & garden maintenance: ~€6,000</li>
                <li className="flex items-start gap-2">• Management fee: 20% of gross revenue (Revenue Share model only)</li>
                <li className="flex items-start gap-2">• Utilities and staff costs included in operating expenses</li>
              </ul>
            </div>
            <p className="text-[10px] text-center text-muted-foreground mt-4 italic">
              Projections are estimates and not financial advice. Full assumptions available on request.
            </p>
          </Tabs>
        </div>
      </section>

      {/* Trust, Legal & Purchase Process */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Trust, Legal & Purchase Process</h2>
            <p className="text-muted-foreground text-lg">Clear steps, transparent documentation, and end-to-end support for international buyers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Box 1 - Legal & Notary */}
            <Card className="bg-card border-border flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Legal & Notary (International Buyers)</CardTitle>
                <CardDescription className="text-muted-foreground mt-2">
                  We guide you through the full legal process with clear documentation and notary support.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Ownership structure explained (freehold/leasehold options and eligibility)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Certified notary support for contracts and official steps</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Due diligence document package shared before signing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Contract clarity + payment schedule explained in plain English</span>
                  </li>
                </ul>
                <div className="mt-auto pt-4">
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => {
                      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Get Legal Steps (PDF)
                  </Button>
                  <p className="text-[10px] text-center mt-2 text-muted-foreground">Delivered by email in 2 minutes.</p>
                  <div className="text-center mt-3">
                     <button onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })} className="text-xs text-primary hover:underline">Prefer WhatsApp? Message us →</button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Box 2 - Build Timeline */}
            <Card className="bg-card border-border flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Build Timeline (Estimated)</CardTitle>
                <CardDescription className="text-muted-foreground mt-2">
                  Transparent milestones so you know what happens and when.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Site preparation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Structural works</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>MEP (electrical & plumbing)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Finishes & furnishing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Final inspection & handover</span>
                  </li>
                </ul>
                <p className="text-[11px] text-muted-foreground italic border-l-2 border-primary/20 pl-3 py-1">
                  Timeline is an estimate and may vary due to permits, weather, and construction scheduling. Full milestones shared in the brochure.
                </p>
                <div className="mt-auto pt-4">
                  <Button 
                    variant="outline" 
                    className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                    onClick={() => {
                      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Request Milestone Plan
                  </Button>
                   <p className="text-[10px] text-center mt-2 text-muted-foreground">We’ll email the estimated timeline + key milestones.</p>
                   <div className="text-center mt-3">
                     <button onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })} className="text-xs text-primary hover:underline">Ask on WhatsApp →</button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Box 3 - Step-by-Step Process */}
            <Card className="bg-card border-border flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Step-by-Step Process</CardTitle>
                <CardDescription className="text-muted-foreground mt-2">
                  A simple, guided flow from brochure to handover.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <ol className="space-y-4 text-sm list-none ml-0">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">1</span>
                    <span>Request the brochure & ROI model (2 minutes)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">2</span>
                    <span>Private call (availability + best strategy for you)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">3</span>
                    <span>Reserve your unit (refundable / non-refundable once you decide)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">4</span>
                    <span>Contract + notary (documents, due diligence, signatures)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">5</span>
                    <span>Handover + management setup (ready to rent)</span>
                  </li>
                </ol>
                <div className="mt-auto pt-4">
                  <Button 
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white"
                    onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Check Availability
                  </Button>
                  <p className="text-[10px] text-center mt-2 text-muted-foreground">We confirm within 24 hours.</p>
                  <div className="text-center mt-3">
                     <button 
                       onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
                       className="text-xs text-primary hover:underline"
                     >
                       Or request brochure by email →
                     </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center border-t border-border pt-8 mt-12">
            <h3 className="text-lg font-medium mb-2">Get documents by email or message us on WhatsApp — your choice.</h3>
            <p className="text-sm text-muted-foreground">
              Email: brochure + ROI model + legal steps • WhatsApp: availability + quick answers.
            </p>
          </div>
        </div>
      </section>

      {/* Scarcity Section */}
      <section className="py-24 bg-background border-t border-border/50">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 max-w-4xl">
          <div className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-lg relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <span className="inline-block px-3 py-1 bg-red-500/10 text-red-600 text-xs font-bold tracking-widest uppercase mb-4 rounded-full">
                  Limited Availability
                </span>
                <h2 className="text-3xl md:text-5xl mb-4">
                  Only <span className="text-red-600 font-semibold">2</span> villas remaining
                </h2>
                <p className="text-xl text-muted-foreground font-light">
                  Guaranteed Return: <span className="text-foreground font-medium">1 slot left</span>
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-lg font-medium border-b border-border/50 pb-2">Next Steps</h3>
                  <div className="space-y-4">
                    {[
                      "Check availability (WhatsApp or email)",
                      "15-min private call (choose your best strategy)",
                      "Reserve your unit (terms confirmed in writing before payment)"
                    ].map((step, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center font-mono">
                          {i + 1}
                        </span>
                        <p className="text-sm text-muted-foreground">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 flex flex-col justify-center">
                  <Button 
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white h-14 text-lg shadow-md"
                    onClick={() => window.open('https://wa.me/6281234567890?text=Hi,%20I%20would%20like%20to%20check%20availability%20for%20the%20last%20units.', '_blank')}
                  >
                    WhatsApp: Check Availability (24h)
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="w-full h-12"
                    onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Request Brochure (Email)
                  </Button>
                  
                  <div className="flex items-center justify-center gap-2 mt-4 pt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-[10px] text-muted-foreground italic">
                      Availability changes fast. We confirm within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Contact Form Section (Hidden anchor for scrolls) */}
      <div id="contact-form" className="bg-muted/30 py-16">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 max-w-xl">
           <div className="bg-card p-8 border border-border shadow-sm rounded-lg">
             <div className="text-center mb-6">
               <p className="text-sm font-medium text-red-600 mb-2">Only 2 villas remaining (Guaranteed Return: 1 slot left)</p>
               <h3 className="text-2xl">Request the Brochure + ROI Model (PDF)</h3>
               <p className="text-muted-foreground text-sm mt-2">Includes: ROI scenarios, assumptions, legal steps, and floor plan preview.</p>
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
                        <Label>WhatsApp (optional)</Label>
                        <FormControl>
                          <Input placeholder="+1 234 567 890" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="preferredContact"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <Label>Preferred contact</Label>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="email" />
                              </FormControl>
                              <Label className="font-normal">
                                Email
                              </Label>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="whatsapp" />
                              </FormControl>
                              <Label className="font-normal">
                                WhatsApp
                              </Label>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="pt-2">
                    <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg">
                      Send Me The Package
                    </Button>
                    <p className="text-[10px] text-center mt-2 text-muted-foreground">We reply within 24h • No spam • Unsubscribe anytime</p>
                  </div>
                </form>
              </Form>
           </div>
        </div>
      </div>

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
