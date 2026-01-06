import { motion } from "framer-motion";
import { Check, TrendingUp, ShieldCheck, Sun, DollarSign, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import Layout from "@/components/layout";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Images
import img1 from "@assets/1_realistica_1767635457571.png";
import img3 from "@assets/3_realistica_1767635457572.png";
import img4 from "@assets/4_realistica_1767635457573.jpg";
import img9 from "@assets/9_realistica_1767635457574.png";
import img11 from "@assets/11_realistica_1767635457575.png";
import img13 from "@assets/13_realistica_1767635457575.png";
import img15 from "@assets/15_realistica_1767635457576.png";

import heroImage from "@assets/image_1766139698809.png";
import uniqueBg from "@assets/1_1766069199928.png";
import groundFloorPlan from "@assets/image_1766224338258.png";
import firstFloorPlan from "@assets/image_1766224348470.png";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  preferredContact: z.enum(["email", "whatsapp"], {
    required_error: "Please select a preferred contact method",
  }),
  email: z.string().optional(),
  phoneCode: z.string().optional(),
  phoneNumber: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.preferredContact === "email" && (!data.email || !z.string().email().safeParse(data.email).success)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Valid email is required",
      path: ["email"],
    });
  }
  if (data.preferredContact === "whatsapp") {
    if (!data.phoneCode || data.phoneCode.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Code required",
        path: ["phoneCode"],
      });
    }
    if (!data.phoneNumber || data.phoneNumber.length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Number required",
        path: ["phoneNumber"],
      });
    }
  }
});

export default function Home() {
  const { toast } = useToast();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const galleryImages = [
    img1,
    img3,
    img4,
    img9,
    img11,
    img13,
    img15
  ];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneCode: "",
      phoneNumber: "",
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
    <Layout>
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
            className="max-w-4xl mx-auto space-y-8 md:space-y-16"
          >
            <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight max-w-5xl mx-auto drop-shadow-lg">
              Invest in Luxury Ocean-View Villas in Lombok
            </motion.h1>
            
            <motion.div variants={fadeIn} className="flex flex-col md:block items-center gap-2 text-base md:text-2xl font-light tracking-[0.15em] uppercase text-white/90 max-w-4xl mx-auto drop-shadow-md mt-12 md:mt-32">
              <span>Fully detached villas</span>
              <span className="hidden md:inline mx-3 opacity-50">|</span>
              <span>Private Pool</span>
              <span className="hidden md:inline mx-3 opacity-50">|</span>
              <span>Ocean view</span>
            </motion.div>

            <motion.div variants={fadeIn} className="pt-4 md:pt-8">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-sm md:text-lg px-6 py-6 md:px-8 h-auto rounded-none w-full md:w-auto whitespace-normal" onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}>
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
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 h-auto rounded-none" onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}>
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
                Luxury tropical villas engineered for privacy, durability and high rental demand.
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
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
              {/* Main Image with Cohesive Neutral Background */}
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-sm shadow-xl aspect-video flex items-center justify-center bg-muted/30 border border-border"
              >
                {/* Crisp foreground image */}
                <img 
                  src={galleryImages[currentImageIndex]} 
                  alt={`Villa Gallery Main`}
                  className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain"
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
                          <CarouselPrevious className="left-2 lg:-left-12 bg-white/80 hover:bg-white border-none shadow-md" />
                          <CarouselNext className="right-2 lg:-right-12 bg-white/80 hover:bg-white border-none shadow-md" />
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

      {/* Investment Strategies - Added from Investment Page */}
      <section className="py-24 bg-[#5c6e4a] text-white">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Investment Strategies</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-16">
            Flexible ownership models designed to match your financial goals and lifestyle.
            Choose between active control, passive income, or guaranteed returns.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left mb-16">
            {/* Option 1 */}
            <div className="bg-white text-foreground p-8 rounded-sm shadow-md">
              <h3 className="text-2xl font-bold mb-1">Self Management</h3>
              <p className="text-sm text-muted-foreground mb-6">Maximum Control</p>
              <div className="text-3xl font-bold text-primary mb-6">100% <span className="text-sm font-normal text-muted-foreground">Profit</span></div>
              <p className="text-sm text-muted-foreground mb-8">
                You own the villa and manage it entirely. Ideal for those who want a holiday home they can also rent out privately.
              </p>
              <ul className="space-y-3 text-sm border-t pt-6">
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Full Usage Rights</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> You Control Pricing</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Low HOA Fees</li>
              </ul>
            </div>

            {/* Option 2 */}
            <div className="bg-[#c2a35d] text-white p-8 rounded-sm shadow-xl transform md:-translate-y-4">
              <h3 className="text-2xl font-bold mb-1">Revenue Share</h3>
              <p className="text-white/80 text-sm mb-6">Passive Income</p>
              <div className="text-3xl font-bold mb-6">80/20 <span className="text-sm font-normal text-white/80">Split</span></div>
              <p className="text-sm mb-8">
                We handle all marketing, guests and maintenance. You receive 80% of the rental profit. Completely hands-off.
              </p>
              <ul className="space-y-3 text-sm border-t border-white/20 pt-6">
                <li className="flex gap-2"><Check className="w-4 h-4" /> Professional Management</li>
                <li className="flex gap-2"><Check className="w-4 h-4" /> Global Marketing</li>
                <li className="flex gap-2"><Check className="w-4 h-4" /> Enjoy your villa anytime — just block your dates in advance.</li>
              </ul>
            </div>

            {/* Option 3 */}
            <div className="bg-white text-foreground p-8 rounded-sm shadow-md relative">
              <div className="absolute top-4 left-4">
                <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">Only 1 slot left</div>
              </div>
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-1">Guaranteed Return</h3>
                <p className="text-sm text-muted-foreground mb-6">Predictable cashflow</p>
                <div className="text-3xl font-bold text-primary mb-6">€20,000 <span className="text-sm font-normal text-muted-foreground">/ Year</span></div>
                <p className="text-sm text-muted-foreground mb-8">
                  Fixed income guaranteed for the first 3 years, regardless of occupancy rates. We take all the risk.
                </p>
                <ul className="space-y-3 text-sm border-t pt-6">
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Fixed Bankable Income</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Routine maintenance included</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> 3 Year Contract</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ROI Footer Strip */}
          <div className="bg-white/5 backdrop-blur-md rounded-sm p-6 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-10 border border-white/10 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
              <div className="text-center md:text-left">
                <div className="text-xl md:text-2xl font-serif font-semibold text-white mb-1">ROI Snapshot</div>
                <div className="text-sm font-medium text-white/70 italic">(Upside Scenario)</div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                <div className="text-center md:text-left group">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">Net Yield</div>
                  <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter transition-transform group-hover:scale-110">13%</div>
                </div>
                <div className="hidden lg:block w-px h-16 bg-white/10 self-center" />
                <div className="text-center md:text-left group">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">Annual Income</div>
                  <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter transition-transform group-hover:scale-110">€32k</div>
                </div>
                <div className="hidden lg:block w-px h-16 bg-white/10 self-center" />
                <div className="text-center md:text-left group">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">Break-even</div>
                  <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter transition-transform group-hover:scale-110">7.5 <span className="text-lg">Yrs</span></div>
                </div>
              </div>
            </div>

            <Button 
              className="bg-accent text-accent-foreground hover:bg-white hover:text-primary transition-all rounded-none px-8 py-8 text-lg font-bold shadow-xl group border-none min-w-[280px]"
              onClick={() => window.location.href = "/investment-strategies#roi-scenarios"}
            >
              See Full ROI Model & Assumptions <TrendingUp className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Removed separate ROI & Cashflow Scenarios section as it's now integrated */}


      {/* Final Contact Form Section (with Integrated Scarcity Header) */}
      <div id="contact-form" className="bg-muted/30 pb-24 pt-24">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 max-w-xl">
           
           {/* Scarcity Strip attached to top of card - COMPACT VERSION */}
           <div className="bg-primary border-b-0 rounded-t-lg py-3 px-4 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-6 shadow-md text-center">
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse flex-shrink-0" />
                 <span className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-white">
                   Only 2 villas remaining
                 </span>
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />
              <p className="text-xs sm:text-sm text-white/90">
                Guaranteed Return: <span className="font-semibold text-white whitespace-nowrap">1 slot left</span>
              </p>
           </div>

           <div className="bg-card p-8 border border-border shadow-sm rounded-b-lg rounded-tr-lg relative overflow-hidden -mt-[1px]">
             
             <div className="text-center mb-6">
               <h3 className="text-2xl font-sans font-semibold text-foreground">Request the Brochure + ROI Model (PDF)</h3>
               <p className="text-muted-foreground text-sm mt-2">Includes: ROI scenarios, assumptions, legal steps, and floor plan preview.</p>
             </div>
             <Form {...form}>

                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                    name="preferredContact"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <Label>How should we send you the package?</Label>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex gap-6"
                          >
                            <FormItem className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="email" />
                              </FormControl>
                              <Label className="font-normal cursor-pointer">
                                Email
                              </Label>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="whatsapp" />
                              </FormControl>
                              <Label className="font-normal cursor-pointer">
                                WhatsApp
                              </Label>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Conditional Logic based on form watch */}
                   {form.watch("preferredContact") === "email" && (
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <Label>Email Address <span className="text-red-500">*</span></Label>
                            <FormControl>
                              <Input placeholder="john@example.com" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                   )}

                   {form.watch("preferredContact") === "whatsapp" && (
                      <div className="space-y-2">
                        <Label>WhatsApp Number <span className="text-red-500">*</span></Label>
                        <div className="flex gap-3">
                          <FormField
                            control={form.control}
                            name="phoneCode"
                            render={({ field }) => (
                              <FormItem className="w-24">
                                <FormControl>
                                  <Input placeholder="+62" {...field} className="bg-background h-11 text-center" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phoneNumber"
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormControl>
                                  <Input placeholder="812 3456 7890" {...field} className="bg-background h-11" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                   )}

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
    </Layout>
  );
}
