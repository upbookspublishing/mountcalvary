import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/hooks/useLanguage";
import SiteLayout from "@/components/site/SiteLayout";
import Index from "./pages/Index";
import YearEndCampaign from "@/components/year-end/YearEndCampaign";
import WhoWeAre from "./pages/WhoWeAre";
import Media from "./pages/Media";
import Partner from "./pages/Partner";
import OurPastor from "./pages/OurPastor";
import News from "./pages/News";
import LeadershipSchool from "./pages/LeadershipSchool";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/our-history" element={<WhoWeAre />} />
              <Route path="/who-we-are" element={<Navigate to="/our-history" replace />} />
              <Route path="/campaign" element={<YearEndCampaign />} />
              <Route path="/media" element={<Media />} />
              <Route path="/partner" element={<Partner />} />
              <Route path="/our-pastor" element={<OurPastor />} />
              <Route path="/news" element={<News />} />
              <Route path="/leadership-school" element={<LeadershipSchool />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
