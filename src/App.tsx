import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/auth/AuthProvider";
import ProtectedRoute from "@/auth/ProtectedRoute";
import Index from "./pages/Index";
import PersonalInfo from "./pages/PersonalInfo";
import Privacy from "./pages/Privacy";
import DeleteAccount from "./pages/DeleteAccount";
import TermsOfService from "./pages/TermsOfService";
import MathLLM from "./pages/MathLLM";
import MathLLMPlayground from "./pages/MathLLMPlayground";
import Phoebe from "./pages/Phoebe";
import Login from "./pages/Login";
import Models from "./pages/Models";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/personal-info" element={<PersonalInfo />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/mathllm" element={<MathLLM />} />
            <Route
              path="/mathllm-playground"
              element={
                <ProtectedRoute>
                  <MathLLMPlayground />
                </ProtectedRoute>
              }
            />
            <Route path="/phoebe" element={<Phoebe />} />
            <Route path="/models" element={<Models />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
