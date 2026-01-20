import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AvailableVillas from "@/pages/available-villas";
import InvestmentStrategies from "@/pages/investment-strategies";
import WhyLombok from "@/pages/why-lombok";
import { LanguageProvider } from "@/lib/translations.tsx";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/villas" component={AvailableVillas} />
      <Route path="/investment" component={InvestmentStrategies} />
      <Route path="/why-lombok" component={WhyLombok} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
