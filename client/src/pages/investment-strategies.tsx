import { useEffect } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, ShieldCheck, Calendar, TrendingUp, DollarSign } from "lucide-react";
import { useLanguage } from "@/lib/translations";
import { cn } from "@/lib/utils";

export default function InvestmentStrategies() {
  const { lang, t } = useLanguage();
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
        <section className="bg-primary text-primary-foreground pt-32 pb-12">
          <div className="container mx-auto px-8 md:px-12 lg:px-20 text-center">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-white">{t.investment.heroTitle}</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              {t.investment.heroSub}
            </p>
          </div>
        </section>

        {/* Strategy Cards */}
        <section className="pb-24 pt-4 bg-[#5c6e4a] text-white">
          <div className="container mx-auto px-8 md:px-12 lg:px-20 text-center">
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
          </div>
        </section>

        {/* ROI Calculator Section */}
        <section id="roi-section" className="py-24 bg-card">
          <div className="container mx-auto px-8 md:px-12 lg:px-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl mb-4 font-serif">{t.investment.roiTitle}</h2>
              <p className="text-muted-foreground mb-4">{t.investment.roiSub}</p>
              
              <div className="text-muted-foreground mb-12 mt-3 text-xs md:text-sm whitespace-normal md:whitespace-nowrap">
                <span className="font-bold text-foreground/80 tracking-tight">{t.investment.netYieldWarning.split(":")[0]}</span>: <span className="text-primary italic font-bold">{t.investment.netYieldWarning.split(":")[1]}</span>
              </div>
            </div>

            <Tabs defaultValue="revenue-share" className="max-w-4xl mx-auto mb-12">
              <div className="flex justify-center mb-12">
                <TabsList className="grid w-full max-w-xl grid-cols-3">
                  <TabsTrigger value="self-managed">{t.investment.tabs.self}</TabsTrigger>
                  <TabsTrigger value="revenue-share">{t.investment.tabs.revenue}</TabsTrigger>
                  <TabsTrigger value="guaranteed">{t.investment.tabs.guaranteed}</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="revenue-share" className="space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { label: t.investment.stats.yield, value: "13%", sub: "" },
                    { label: t.investment.stats.income, value: "€32k", sub: "" },
                    { label: t.investment.stats.breakeven, value: lang === 'FR' ? "7,5 ans" : lang === 'NL' ? "7,5 Jaar" : "7,5 Jahre", sub: "" },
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
                    <div>{t.investment.table.metric}</div>
                    <div className="text-right">{t.investment.table.conservative}</div>
                    <div className="text-right">{t.investment.table.upside}</div>
                  </div>
                  {[
                    { label: lang === 'DE' ? "ADR brutto" : lang === 'FR' ? "ADR brut" : lang === 'NL' ? "ADR bruto" : "ADR gross", cons: "140 €", up: "180 €", highlight: false },
                    { label: lang === 'DE' ? "ADR nach OTA (18%)" : lang === 'FR' ? "ADR après OTA (18%)" : lang === 'NL' ? "ADR na OTA (18%)" : "ADR after OTA (18%)", cons: "115 €", up: "148 €", highlight: false },
                    { label: lang === 'DE' ? "Auslastung" : lang === 'FR' ? "Occupation" : lang === 'NL' ? "Bezettingsgraad" : "Occupancy", cons: "65%", up: "85%", highlight: false },
                    { label: lang === 'DE' ? "Netto-Umsatz nach OTA" : lang === 'FR' ? "Revenu net après OTA" : lang === 'NL' ? "Netto omzet na OTA" : "Net revenue after OTA", cons: "27.236 €", up: "45.793 €", highlight: false },
                    { label: lang === 'DE' ? "Betriebskosten" : lang === 'FR' ? "Coûts d'exploitation" : lang === 'NL' ? "Operationele kosten" : "Operating costs", cons: "6.000 €", up: "5.000 €", highlight: false },
                    { label: lang === 'DE' ? "Managementgebühr" : lang === 'FR' ? "Frais de gestion" : lang === 'NL' ? "Beheerkosten" : "Managment fee", cons: "4.247 €", up: "8.159 €", highlight: false },
                    { label: lang === 'DE' ? "Nettoertrag" : lang === 'FR' ? "100% du bénéfice" : lang === 'NL' ? "Netto inkomen" : "Net income", cons: "16.989 €", up: "32.634 €", highlight: false, fontClass: "font-bold" },
                    { label: t.investment.stats.yield, cons: "6,9%", up: "13,3%", highlight: false },
                    { label: lang === 'DE' ? "Gesamtrendite" : lang === 'FR' ? "Rendement total" : lang === 'NL' ? "Totaal rendement" : "Total Return", cons: "7,6%", up: "14,4%", highlight: true, fontClass: "font-bold text-lg text-primary" },
                  ].map((row, i) => (
                    <div key={i} className={`grid grid-cols-3 p-4 border-b border-border last:border-0 items-center hover:bg-muted/20 transition-colors ${row.highlight ? "bg-primary/5" : ""}`}>
                      <div className={`${row.fontClass || "font-medium"}`}>{row.label}</div>
                      <div className={`text-right font-mono ${row.fontClass || "text-muted-foreground"}`}>{row.cons}</div>
                      <div className={`text-right font-mono ${row.fontClass || "text-muted-foreground"}`}>{row.up}</div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
               <TabsContent value="guaranteed" className="space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { label: t.investment.stats.yield, value: "8.3%", sub: "" },
                    { label: t.investment.stats.guaranteedIncome, value: "€20,000", sub: lang === 'DE' ? "fest" : lang === 'FR' ? "fixe" : lang === 'NL' ? "vast" : "fixed" },
                    { label: t.investment.stats.duration, value: lang === 'DE' ? "3 Jahre" : lang === 'FR' ? "3 ans" : lang === 'NL' ? "3 Jaar" : "3 years", sub: lang === 'DE' ? "verlängerbar" : lang === 'FR' ? "renouvelable" : lang === 'NL' ? "verlengbaar" : "renewable" },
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
                  <h3 className="text-2xl mb-6">{t.investment.worryFreeTitle}</h3>
                  <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto text-left">
                    <div>
                      <h4 className="font-bold mb-4 text-green-600">{t.investment.includedTitle}</h4>
                      <ul className="space-y-2 text-sm">
                        {t.investment.included.map((item, i) => (
                          <li key={i} className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-4 text-primary">{t.investment.responsibilitiesTitle}</h4>
                      <ul className="space-y-2 text-sm">
                        {t.investment.responsibilities.map((item, i) => (
                          <li key={i} className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="self-managed" className="space-y-8">
                <div className="text-center py-12 bg-background border border-border rounded-lg">
                  <h3 className="text-2xl md:text-3xl font-serif font-semibold mb-4 tracking-tight">{t.investment.freedomTitle}</h3>
                  <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                    {t.investment.freedomDesc}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto px-4">
                    {t.investment.freedomPoints.map((point, i) => (
                      <div key={i} className="p-4 bg-muted/30 rounded-lg">
                        <div className="text-2xl font-bold mb-1">{i === 0 ? "100%" : i === 1 ? (lang === 'NL' ? "Flex" : "Flex") : i === 2 ? (lang === 'NL' ? "Volledig" : "Full") : (lang === 'NL' ? "DIY" : "DIY")}</div>
                        <div className="text-xs uppercase text-muted-foreground">{point}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <div className="mt-8 p-6 rounded-lg border border-border/50 bg-blue-50/30 dark:bg-blue-950/20">
                <h4 className="font-bold text-sm mb-4 text-primary">{t.investment.yieldIncludeTitle}</h4>
                <ul className="space-y-2 text-sm font-medium text-foreground ml-8">
                  {t.investment.yieldInclude.map((item, i) => (
                    <li key={i}>✓ {item}</li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-6 italic">
                  {t.investment.operatingCostsDesc}
                </p>
                <p className="text-xs text-muted-foreground mt-4 italic">
                  {t.investment.appreciationNote}
                </p>
              </div>
            </Tabs>
          </div>
        </section>

        {/* Trust & Legal */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-8 md:px-12 lg:px-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl mb-4 font-serif">{t.investment.trustTitle}</h2>
              <p className="text-muted-foreground text-lg">{t.investment.trustSub}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {t.investment.trustCards.map((card, idx) => (
                <div key={idx} className="flex flex-col h-full text-center md:text-left p-6 rounded-xl border border-border/50 bg-muted/5 hover:bg-muted/10 transition-colors">
                  <div className="mb-6 flex justify-center md:justify-start">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                       {idx === 0 ? <ShieldCheck className="w-7 h-7" /> : idx === 1 ? <Calendar className="w-7 h-7" /> : <Check className="w-7 h-7" />}
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif mb-4 text-foreground tracking-tight">{card.title}</h3>
                  <p className="text-muted-foreground text-sm mb-8 leading-relaxed">{card.desc}</p>
                  
                  {idx < 2 ? (
                    <ul className="space-y-4 text-sm text-left mt-auto">
                      {card.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-primary font-bold">{idx === 0 ? `0${i+1}` : "•"}</span>
                          <span className="text-foreground/80">{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ol className="space-y-4 text-sm list-none ml-0 text-left mt-auto">
                      {card.points.map((point, i) => (
                        <li key={i} className="flex gap-4">
                          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shadow-sm">{i+1}</span>
                          <span className="text-foreground/80">{point}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {card.note && (
                    <p className="text-[10px] text-muted-foreground italic mt-6 pt-4 border-t border-border/50">
                      {card.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
