
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ClientAuth from "./pages/ClientAuth";
import ClientSignup from "./pages/ClientSignup";
import ClientDashboard from "./pages/ClientDashboard";
import Assistance from "./pages/Assistance";
import Documentation from "./pages/Documentation";
import LoginFace from "./pages/LoginFace";

import Register from './pages/Registrr';
import Transaction from './pages/tran';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/reg" element={<Register />} />
          <Route path="/tran" element={<Transaction />} />
           <Route path="/test" element={<LoginFace />} />
          <Route path="/" element={<Index />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/client-auth" element={<ClientAuth />} />
          <Route path="/client-signup" element={<ClientSignup />} />
          <Route path="/client-dashboard" element={<ClientDashboard />} />
           <Route path="/assistance" element={<Assistance />} />
          <Route path="/documentation" element={<Documentation />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
