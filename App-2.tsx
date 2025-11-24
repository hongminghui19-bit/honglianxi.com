import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Volume2 } from "lucide-react";

import WritePage from "./pages/WritePage";
import VocabularyPage from "./pages/VocabularyPage";
import GrammarPage from "./pages/GrammarPage";
import ChatPage from "./pages/ChatPage";
import SentenceFormationPage from "./pages/SentenceFormationPage";
import ZhongwenPage from "./pages/ZhongwenPage";
import HowToUsePage from "./pages/HowToUsePage";
import SoundPage from "./pages/SoundPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navigation />
          <Routes>
            <Route path="/" element={<WritePage />} />
            <Route path="/write" element={<WritePage />} />
            <Route path="/vocabulary" element={<VocabularyPage />} />
            <Route path="/grammar" element={<GrammarPage />} />
            <Route path="/sound" element={<SoundPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/sentence-formation" element={<SentenceFormationPage />} />
            <Route path="/zhongwen" element={<ZhongwenPage />} />
            <Route path="/how-to-use" element={<HowToUsePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
