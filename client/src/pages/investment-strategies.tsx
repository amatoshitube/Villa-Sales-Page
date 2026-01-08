import { useEffect } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, ShieldCheck, Calendar, TrendingUp, DollarSign } from "lucide-react";

export default function InvestmentStrategies() {
  useEffect(() => {
    if (window.location.hash === "#roi-section") {
      setTimeout(() => {
        const element = document.getElementById("roi-section");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, []);
  return (
    <Layout>
      <div className="pb-12 bg-background min-h-screen">
        
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-32">
          <div className="container mx-auto px-8 md:px-12 lg:px-20 text-center">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-white">Investment Strategies</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Flexible ownership models designed to match your financial goals and lifestyle.
              Choose between active control, passive income, or guaranteed returns.
            </p>
          </div>
        </section>

        {/* Strategy Cards */}
        <section className="py-16 bg-background">
            <div className="container mx-auto px-8 md:px-12 lg:px-20">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Option 1 */}
                <Card className="bg-white border-border shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl">Self Management</CardTitle>
                    <CardDescription>Maximum Control</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-3xl font-bold text-primary">100% <span className="text-sm font-normal text-muted-foreground">Profit</span></div>
                    <p className="text-sm text-muted-foreground">
                      You own the villa and manage it entirely. Ideal for those who want a holiday home they can also rent out privately.
                    </p>
                    <Separator />
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Full Usage Rights</li>
                      <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> You Control Pricing</li>
                      <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Low HOA Fees</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Option 2 */}
                <Card className="bg-accent text-accent-foreground border-none shadow-xl relative overflow-hidden transform md:-translate-y-4">
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary/20"></div>
                  <CardHeader>
                    <CardTitle className="text-2xl">Revenue Share</CardTitle>
                    <CardDescription className="text-accent-foreground/70">Passive Income</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-3xl font-bold">80/20 <span className="text-sm font-normal text-accent-foreground/70">Split</span></div>
                    <p className="text-sm">
                      We handle all marketing, guests and maintenance. You receive 80% of the rental profit. Completely hands-off.
                    </p>
                    <Separator className="bg-black/10" />
                    <ul className="space-y-2 text-sm font-medium">
                      <li className="flex gap-2"><Check className="w-4 h-4" /> Professional Management</li>
                      <li className="flex gap-2"><Check className="w-4 h-4" /> Global Marketing</li>
                      <li className="flex gap-2"><Check className="w-4 h-4" /> Enjoy your villa anytime — just block your dates in advance.</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Option 3 */}
                <Card className="bg-white border-border shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
                  <div className="p-4 pb-0">
                    <div className="inline-block bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide mb-2">Only 1 slot left</div>
                    <p className="text-[11px] text-muted-foreground leading-tight">2 villas remaining • Guaranteed Return available for 1 villa only. Allocation is first-come, first-served.</p>
                  </div>
                  <CardHeader className="pt-4">
                    <CardTitle className="text-2xl">Guaranteed Return</CardTitle>
                    <CardDescription>Predictable cashflow</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-3xl font-bold text-primary">€20,000 <span className="text-sm font-normal text-muted-foreground">/ Year</span></div>
                    <p className="text-sm text-muted-foreground">
                      Fixed income guaranteed for the first 3 years, regardless of occupancy rates. We take all the risk.
                    </p>
                    <Separator />
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Fixed Bankable Income</li>
                      <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> Routine maintenance included</li>
                      <li className="flex gap-2"><Check className="w-4 h-4 text-primary" /> 3 Year Contract</li>
                    </ul>
                    <div className="pt-2">
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                        Reserve Guaranteed Return Slot
                      </Button>
                      <p className="text-[10px] text-center mt-2 text-muted-foreground">We confirm availability within 24h.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
        </section>

        {/* ROI Calculator Section */}
        <section id="roi-section" className="py-24 bg-card">
          <div className="container mx-auto px-8 md:px-12 lg:px-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl mb-4 font-serif">ROI & Cashflow Scenarios</h2>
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
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { label: "Estimated Net Yield *", value: "13%", sub: "" },
                    { label: "Annual Net Income", value: "€32k", sub: "" },
                    { label: "Break-even", value: "7.5 Years", sub: "" },
                  ].map((stat, i) => (
                    <Card key={i} className="bg-background border-border">
                      <CardContent className="p-6 text-center">
                        <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                        <div className="text-3xl font-bold text-primary font-mono">{stat.value} <span className="text-sm font-normal text-muted-foreground block">{stat.sub}</span></div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Table */}
                <div className="border border-border rounded-lg overflow-hidden bg-background shadow-sm">
                  <div className="grid grid-cols-3 bg-muted/50 p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border">
                    <div>Metric</div>
                    <div className="text-right">Conservative</div>
                    <div className="text-right">Upside</div>
                  </div>
                  {[
                    { label: "ADR gross", cons: "140 €", up: "180 €", highlight: false },
                    { label: "ADR after OTA (18%)", cons: "115 €", up: "148 €", highlight: false },
                    { label: "Occupancy", cons: "65%", up: "85%", highlight: false },
                    { label: "Net revenue after OTA", cons: "27.236 €", up: "45.793 €", highlight: false },
                    { label: "Operating costs", cons: "6.000 €", up: "5.000 €", highlight: false },
                    { label: "Managment fee", cons: "4.247 €", up: "8.159 €", highlight: false },
                    { label: "Net income", cons: "16.989 €", up: "32.634 €", highlight: false, fontClass: "font-bold" },
                    { label: "Estimated Net Yield", cons: "6,9%", up: "13,3%", highlight: false },
                    { label: "Total Return", cons: "7,6%", up: "14,4%", highlight: true, fontClass: "font-bold text-lg text-primary" },
                  ].map((row, i) => (
                    <div key={i} className={`grid grid-cols-3 p-4 border-b border-border last:border-0 items-center hover:bg-muted/20 transition-colors ${row.highlight ? "bg-primary/5" : ""}`}>
                      <div className={`${row.fontClass || "font-medium"} ${row.textClass || "text-foreground"}`}>{row.label}</div>
                      <div className={`text-right font-mono ${row.fontClass || "text-muted-foreground"} ${row.textClass || ""}`}>{row.cons}</div>
                      <div className={`text-right font-mono ${row.fontClass || "text-muted-foreground"} ${row.textClass || ""}`}>{row.up}</div>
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
                <ul className="space-y-2 text-sm font-medium text-foreground ml-8">
                  <li>✓ OTA fees (18%)</li>
                  <li>✓ Operating costs</li>
                  <li>✓ Management fee (20% of operating profit)</li>
                </ul>
                <p className="text-sm font-medium text-foreground mt-4 italic">
                  Many ads show gross ROI (before OTA & costs). We show net yield—what you actually take home.
                </p>
                <p className="text-xs text-muted-foreground mt-6 italic">
                  Operating costs include: utilities, housekeeping, pool & garden, minor repairs, guest support.
                </p>
                <p className="text-xs text-muted-foreground mt-4 italic">
                  Total Return includes a conservative land appreciation assumption (11%).
                </p>
              </div>
            </Tabs>
          </div>
        </section>

        {/* Trust & Legal */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-8 md:px-12 lg:px-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl mb-4 font-serif">Trust, Legal & Purchase Process</h2>
              <p className="text-muted-foreground text-lg">Clear steps, transparent documentation and end-to-end support for international buyers.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {/* Box 1 - Legal & Notary */}
              <div className="flex flex-col h-full text-center md:text-left">
                <div className="mb-4 flex justify-center md:justify-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                     <ShieldCheck className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl font-medium mb-3">Legal & Notary</h3>
                <p className="text-muted-foreground text-sm mb-6 h-10">We guide you through the full legal process with clear documentation and notary support.</p>
                
                <ul className="space-y-3 text-sm text-left">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Freehold ownership</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Certified notary support for contracts and official steps</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Due diligence document package shared before signing</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Contract clarity + payment schedule explained in plain English</span>
                  </li>
                </ul>
              </div>

              {/* Box 2 - Build Timeline */}
              <div className="flex flex-col h-full text-center md:text-left">
                <div className="mb-4 flex justify-center md:justify-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                     <Calendar className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl font-medium mb-3">Build Timeline</h3>
                <p className="text-muted-foreground text-sm mb-6 h-10">Transparent milestones so you know what happens and when.</p>
                
                <ul className="space-y-3 text-sm text-left">
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Site preparation</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Structural works</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>MEP (electrical & plumbing)</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Finishes & furnishing</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-primary mt-0.5">•</span>
                    <span>Final inspection & handover</span>
                  </li>
                </ul>
                <p className="text-[11px] text-muted-foreground italic border-l-2 border-primary/20 pl-3 py-1 mt-4 text-left">
                  Timeline is an estimate and may vary due to permits, weather, and construction scheduling. Full milestones shared in the brochure.
                </p>
              </div>

              {/* Box 3 - Step-by-Step Process */}
              <div className="flex flex-col h-full text-center md:text-left">
                <div className="mb-4 flex justify-center md:justify-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                     <Check className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl font-medium mb-3">Step-by-Step Process</h3>
                <p className="text-muted-foreground text-sm mb-6 h-10">A simple, guided flow from brochure to handover.</p>
                
                <ol className="space-y-4 text-sm list-none ml-0 text-left">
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
                    <span>Reserve your unit</span>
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
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
