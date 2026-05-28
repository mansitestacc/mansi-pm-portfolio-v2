import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Activitybeds from "./pages/Activitybeds";
import TomatoTrails from "./pages/TomatoTrails";
import SupportAutomation from "./pages/SupportAutomation";
import QuoteBuilder from "./pages/QuoteBuilder";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/case-study/activitybeds" element={<Activitybeds />} />
          <Route path="/case-study/tomatotrails" element={<TomatoTrails />} />
          <Route path="/case-study/support-automation" element={<SupportAutomation />} />
          <Route path="/case-study/quote-builder" element={<QuoteBuilder />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
