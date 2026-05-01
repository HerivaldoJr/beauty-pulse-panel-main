import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import { AdminLayout } from "./admin/AdminLayout.tsx";
import { Overview } from "./admin/pages/Overview.tsx";
import { AppointmentsPage } from "./admin/pages/Appointments.tsx";
import { FinancePage } from "./admin/pages/Finance.tsx";
import { TeamPage } from "./admin/pages/Team.tsx";
import { ServicesPage } from "./admin/pages/Services.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Overview />} />
            <Route path="agendamentos" element={<AppointmentsPage />} />
            <Route path="financeiro" element={<FinancePage />} />
            <Route path="equipe" element={<TeamPage />} />
            <Route path="servicos" element={<ServicesPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
