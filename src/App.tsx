import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ScheduleModalProvider } from "@/contexts/ScheduleModalContext";
import { ScheduleVisitModal } from "@/components/shared/ScheduleVisitModal";
import Index from "./pages/Index";
import Bercario from "./pages/Bercario";
import EducacaoInfantil from "./pages/EducacaoInfantil";
import Fundamental from "./pages/Fundamental";
import Metodologia from "./pages/Metodologia";
import Estrutura from "./pages/Estrutura";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import Blog from "./pages/Blog";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import TermosUso from "./pages/TermosUso";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScheduleModalProvider>
          <Toaster />
          <Sonner />
          <ScheduleVisitModal />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/bercario" element={<Bercario />} />
              <Route path="/educacao-infantil" element={<EducacaoInfantil />} />
              <Route path="/fundamental" element={<Fundamental />} />
              <Route path="/metodologia" element={<Metodologia />} />
              <Route path="/estrutura" element={<Estrutura />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
              <Route path="/termos-de-uso" element={<TermosUso />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ScheduleModalProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
