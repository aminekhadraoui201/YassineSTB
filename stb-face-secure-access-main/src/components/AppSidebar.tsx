
import {
  Calendar,
  Home,
  Users,
  Shield,
  Settings,
  FileText,
  Bell,
  Scan,
  Eye,
  Database
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

import { useLocation } from "react-router-dom";

const menuItems = [
  {
    title: "Tableau de Bord",
    url: "/",
    icon: Home,
  },
  {
    title: "Gestion Utilisateurs",
    url: "/users",
    icon: Users,
  },
  {
    title: "Reconnaissance Faciale",
    url: "/face-recognition",
    icon: Scan,
  },
  {
    title: "Contrôle d'Accès",
    url: "/access-control",
    icon: Shield,
  },
  {
    title: "Notifications",
    url: "/notifications",
    icon: Bell,
  },
  {
    title: "Rapports",
    url: "/reports",
    icon: FileText,
  },
  {
    title: "Confidentialité",
    url: "/privacy",
    icon: Eye,
  },
  {
    title: "Base de Données",
    url: "/database",
    icon: Database,
  },
  {
    title: "Paramètres",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar className="border-r border-stb-blue/20">
      <SidebarHeader className="p-6 bg-gradient-to-r from-stb-blue to-stb-blue-light">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-stb-blue" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">STB Bank</h2>
            <p className="text-blue-100 text-sm">Face Recognition</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="bg-white">
        <SidebarGroup>
          <SidebarGroupLabel className="text-stb-gray-dark font-semibold">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    className={`transition-all duration-200 hover:bg-stb-blue hover:text-white ${
                      location.pathname === item.url 
                        ? 'bg-stb-blue text-white shadow-md' 
                        : 'text-stb-gray-dark'
                    }`}
                  >
                    <a href={item.url} className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4 bg-stb-gray border-t">
        <div className="text-center text-sm text-stb-gray-dark">
          <p>© 2024 STB Bank</p>
          <p className="text-xs mt-1">Système de Reconnaissance Faciale</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
