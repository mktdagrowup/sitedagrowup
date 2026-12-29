import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ScheduleModalProvider } from "@/contexts/ScheduleModalContext";
import { ScheduleVisitModal } from "@/components/shared/ScheduleVisitModal";
import { WhatsAppMenuProvider } from "@/contexts/WhatsAppMenuContext";
import { WhatsAppMenu } from "@/components/shared/WhatsAppMenu";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { isLinksHostname } from "@/lib/host";
import Index from "./pages/Index";
import Links from "./pages/Links";
import Bercario from "./pages/Bercario";
import EducacaoInfantil from "./pages/EducacaoInfantil";
import Fundamental from "./pages/Fundamental";
import Metodologia from "./pages/Metodologia";
import Estrutura from "./pages/Estrutura";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import Visita from "./pages/Visita";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import TermosUso from "./pages/TermosUso";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();
const isLinksHost = isLinksHostname(window.location.hostname);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScheduleModalProvider>
        <WhatsAppMenuProvider>
          <Toaster />
          <Sonner />
          <ScheduleVisitModal />
          <WhatsAppMenu />
          <CookieBanner />
          <BrowserRouter>
            <Routes>
              {isLinksHost ? (
                <>
                  <Route path="/" element={<Links />} />
                  <Route path="/links" element={<Navigate to="/" replace />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </>
              ) : (
                <>
                  <Route path="/" element={<Index />} />
                  <Route path="/links" element={<Links />} />
                  <Route path="/bercario" element={<Bercario />} />
                  <Route path="/educacao-infantil" element={<EducacaoInfantil />} />
                  <Route path="/fundamental" element={<Fundamental />} />
                  <Route path="/metodologia" element={<Metodologia />} />
                  <Route path="/estrutura" element={<Estrutura />} />
                  <Route path="/sobre" element={<Sobre />} />
                  <Route path="/contato" element={<Contato />} />
                  <Route path="/visita/:etapa" element={<Visita />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
                  <Route path="/termos-de-uso" element={<TermosUso />} />
                  <Route path="*" element={<NotFound />} />
                </>
              )}
            </Routes>
          </BrowserRouter>
        </WhatsAppMenuProvider>
        </ScheduleModalProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
