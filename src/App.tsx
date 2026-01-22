import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { FontSizeProvider } from "@/contexts/FontSizeContext";
import Index from "./pages/Index";
import BibleReading from "./pages/BibleReading";
import Devotional from "./pages/Devotional";
import Donate from "./pages/Donate";
import ThemesIndex from "./pages/ThemesIndex";
import ThemePage from "./pages/ThemePage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <FontSizeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/ler" element={<BibleReading />} />
              <Route path="/ler/:bookId/:chapter" element={<BibleReading />} />
              <Route path="/devocional" element={<Devotional />} />
              {/* Testimonies removed */}
              <Route path="/doar" element={<Donate />} />
              <Route path="/temas" element={<ThemesIndex />} />
              <Route path="/temas/:themeId" element={<ThemePage />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/contato" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </FontSizeProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
