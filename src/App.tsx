import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import Transparency from "./pages/Transparency";
import NotFound from "./pages/NotFound";
import GovernmentDashboard from "./pages/GovernmentDashboard";
import CompanyRequest from "./pages/CompanyRequest";
import CompanyRequests from "./pages/CompanyRequests";
import { GovernmentProvider } from "@/hooks/useGovernmentStore";
import { AuthProvider } from "@/hooks/useAuth";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyDashboard from "./pages/CompanyDashboard";
import CompanyOverview from "./pages/CompanyOverview";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <GovernmentProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/transparency" element={<Transparency />} />
              <Route path="/gov" element={<GovernmentDashboard />} />
              {/* Public company routes removed; use dashboard area */}
              <Route path="/company/login" element={<CompanyLogin />} />
              <Route path="/company" element={<CompanyDashboard />}>
                <Route path="overview" element={<CompanyOverview />} />
                <Route path="register" element={<Onboarding />} />
                <Route path="request" element={<CompanyRequest />} />
                <Route path="requests" element={<CompanyRequests />} />
              </Route>
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </GovernmentProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
