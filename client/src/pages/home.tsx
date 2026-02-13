import { motion } from "framer-motion";
import { Check, TrendingUp, ShieldCheck, Sun, DollarSign, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { useLanguage } from "@/lib/translations";
import { cn } from "@/lib/utils";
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
import groundFloorPlan from "@assets/floorplan_gf_new.png";
import firstFloorPlan from "@assets/floorplan_ff_new_v2.png";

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
  const { t, lang } = useLanguage();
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
      title: t.home.formSuccess,
      description: t.home.formSuccessDesc,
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
      <div key={lang}>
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
                {t.home.heroTitle}
              </motion.h1>
              
              <motion.div variants={fadeIn} className="flex flex-col md:flex-row items-center justify-center gap-2 text-base md:text-xl lg:text-2xl font-light tracking-[0.15em] uppercase text-white/90 max-w-5xl mx-auto drop-shadow-md mt-12 md:mt-32 whitespace-nowrap">
                <span>{t.home.heroSub.split(" | ")[0]}</span>
                <span className="hidden md:inline mx-3 opacity-50">|</span>
                <span>{t.home.heroSub.split(" | ")[1]}</span>
                <span className="hidden md:inline mx-3 opacity-50">|</span>
                <span>{t.home.heroSub.split(" | ")[2]}</span>
              </motion.div>

              <motion.div variants={fadeIn} className="pt-4 md:pt-8">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-sm md:text-lg px-6 py-6 md:px-8 h-auto rounded-none w-full md:w-auto whitespace-normal" onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}>
                  {lang === 'FR' ? "Recevoir la brochure complète & les détails du ROI" : lang === 'NL' ? "Stuur mij het Investment Deck" : t.home.requestBrochure}
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* The Product (Villas) */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-8 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl leading-tight">{t.home.villasTitle}</h2>
                <p className="text-lg text-muted-foreground">
                  {t.home.villasDesc}
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-base mb-3">{t.home.keyFeatures}</h4>
                    <ul className="space-y-2">
                      {t.home.featuresList.map((feat, i) => (
                        <li key={i} className="flex items-center space-x-3">
                          <Check className="w-5 h-5 text-primary" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-base mb-3">{t.home.amenities}</h4>
                    <ul className="space-y-2">
                      {t.home.amenitiesList.map((amenity, i) => (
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
                    <div className="text-2xl font-bold text-primary">140 m²</div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{t.home.livingArea}</div>
                  </div>
                  <div className="text-center p-4 border border-border">
                    <div className="text-2xl font-bold text-primary">32 m²</div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{t.home.deck}</div>
                  </div>
                  <div className="text-center p-4 border border-border">
                    <div className="text-2xl font-bold text-primary">€245,000</div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{t.home.price}</div>
                    <div className="text-[11px] text-muted-foreground mt-3">{t.home.paymentScheduleNote}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="relative overflow-hidden rounded-sm shadow-xl aspect-video flex items-center justify-center bg-muted/30 border border-border"
                >
                  <img 
                    src={galleryImages[currentImageIndex]} 
                    alt={`Villa Gallery Main`}
                    className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain"
                  />
                </motion.div>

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

                <div className="pt-8">
                  <h3 className="text-xl mb-4">{t.home.floorPlan}</h3>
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
                            {t.home.viewZoom}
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

        {/* Unique Investment Section */}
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
              <h2 className="text-4xl mb-8 text-white">{t.home.investmentTitle}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                { icon: TrendingUp, ...t.home.uniqueFeatures[0] },
                { icon: DollarSign, ...t.home.uniqueFeatures[1] },
                { icon: ShieldCheck, ...t.home.uniqueFeatures[2] },
                { icon: Sun, ...t.home.uniqueFeatures[3] }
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
                {t.home.requestBrochure}
              </Button>
            </div>
          </div>
        </section>

        {/* Investment Strategies */}
        <section className="py-24 bg-[#5c6e4a] text-white">
          <div className="container mx-auto px-8 md:px-12 lg:px-20 text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">{t.home.strategiesTitle}</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-16">
              {t.home.strategiesDesc}
            </p>

            <div className="grid md:grid-cols-3 gap-8 text-left mb-16">
              {t.investment.strategies.map((strategy, idx) => (
                <div key={idx} className={cn(
                  "p-8 rounded-sm shadow-md flex flex-col relative",
                  idx === 1 ? "bg-[#c2a35d] text-white transform md:-translate-y-4 shadow-xl" : "bg-white text-foreground"
                )}>
                  {idx === 2 && strategy.slotLeft && (
                    <div className="absolute top-4 left-4">
                      <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">{strategy.slotLeft}</div>
                    </div>
                  )}
                  <div className={cn(idx === 2 ? "mt-8" : "")}>
                    <h3 className="text-2xl font-bold mb-1">{strategy.title}</h3>
                    <p className={cn("text-sm mb-6", idx === 1 ? "text-white/80" : "text-muted-foreground")}>{strategy.tag}</p>
                    <div className={cn("text-3xl font-bold mb-6", idx === 1 ? "" : "text-primary")}>
                      {strategy.profit} <span className={cn("text-sm font-normal", idx === 1 ? "text-white/80" : "text-muted-foreground")}>{strategy.profitLabel}</span>
                    </div>
                    <p className={cn("text-sm mb-8", idx === 1 ? "" : "text-muted-foreground")}>
                      {strategy.desc}
                    </p>
                    <ul className={cn("space-y-3 text-sm border-t pt-6", idx === 1 ? "border-white/20" : "")}>
                      {strategy.points.map((point, i) => (
                        <li key={i} className="flex gap-2">
                          <Check className={cn("w-4 h-4", idx === 1 ? "" : "text-primary")} /> {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* ROI Footer Strip */}
            <div className="bg-white/5 backdrop-blur-md rounded-sm p-6 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-10 border border-white/10 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
                <div className="text-center md:text-left">
                  <div className="text-xl md:text-2xl font-serif font-semibold text-white mb-1">{t.home.roiSnapshot}</div>
                  <div className="text-sm font-medium text-white/70 italic">{t.home.upsideScenario}</div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                <div className="text-center group">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">{t.investment.stats.yield}</div>
                  <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter transition-transform group-hover:scale-110">13%</div>
                </div>
                <div className="hidden lg:block w-px h-16 bg-white/10 self-center" />
                <div className="text-center group">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">{t.investment.stats.income}</div>
                  <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter transition-transform group-hover:scale-110">€32k</div>
                </div>
                <div className="hidden lg:block w-px h-16 bg-white/10 self-center" />
                <div className="text-center group">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">{t.investment.stats.breakeven}</div>
                  <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter transition-transform group-hover:scale-110">7,5 <span className="text-lg">{lang === 'DE' ? 'Jahre' : lang === 'NL' ? 'Jaar' : 'Yrs'}</span></div>
                </div>
                </div>
              </div>

              <Button 
                className="bg-accent text-accent-foreground hover:bg-white hover:text-primary transition-all rounded-none px-6 py-4 text-base font-bold shadow-xl group border-none min-w-[200px]"
                onClick={() => window.location.href = "/investment#roi-section"}
              >
                {lang === 'FR' ? "Programmer un appel privé (en anglais)" : lang === 'NL' ? "Plan een privégesprek (in het Engels)" : t.home.seeFullModel} <TrendingUp className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>

        {/* Final Contact Form Section */}
        <div id="contact-form" className="bg-muted/30 pb-24 pt-24">
          <div className="container mx-auto px-8 md:px-12 lg:px-20 max-w-xl">
             <div className="bg-primary border-b-0 rounded-t-lg py-3 px-4 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-6 shadow-md text-center">
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse flex-shrink-0" />
                   <span className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-white">
                     {t.home.remainingVillas}
                   </span>
                </div>
             </div>

             <Card className="rounded-t-none border-t-0 shadow-xl overflow-hidden">
              <CardContent className="p-8 md:p-10 space-y-8">
                <div className="text-center space-y-2">
                  <h3 className="text-3xl font-serif">{t.home.formTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t.home.formSub}
                  </p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">{t.home.formName}</Label>
                          <FormControl>
                            <Input placeholder="John Doe" className="rounded-none border-0 border-b border-border bg-transparent px-0 h-10 focus-visible:ring-0 focus-visible:border-primary transition-colors text-lg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preferredContact"
                      render={({ field }) => (
                        <FormItem className="space-y-4">
                          <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">{t.home.formWhatsApp}</Label>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex gap-8"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="email" id="email" />
                                <Label htmlFor="email" className="font-medium">Email</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="whatsapp" id="whatsapp" />
                                <Label htmlFor="whatsapp" className="font-medium">WhatsApp</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {form.watch("preferredContact") === "email" ? (
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">{t.home.formEmail}</Label>
                            <FormControl>
                              <Input placeholder="john@example.com" className="rounded-none border-0 border-b border-border bg-transparent px-0 h-10 focus-visible:ring-0 focus-visible:border-primary transition-colors text-lg" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ) : (
                      <div className="grid grid-cols-[80px_1fr] gap-4">
                        <FormField
                          control={form.control}
                          name="phoneCode"
                          render={({ field }) => (
                            <FormItem>
                              <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Code</Label>
                              <FormControl>
                                <Input placeholder="+49" className="rounded-none border-0 border-b border-border bg-transparent px-0 h-10 focus-visible:ring-0 focus-visible:border-primary transition-colors text-lg text-center" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phoneNumber"
                          render={({ field }) => (
                            <FormItem>
                              <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">{t.home.formPhone}</Label>
                              <FormControl>
                                <Input placeholder="123 456789" className="rounded-none border-0 border-b border-border bg-transparent px-0 h-10 focus-visible:ring-0 focus-visible:border-primary transition-colors text-lg" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 rounded-none text-base font-bold shadow-lg">
                      {t.home.formSubmit}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
