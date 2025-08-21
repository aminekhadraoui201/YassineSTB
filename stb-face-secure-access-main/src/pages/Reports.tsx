
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar } from "lucide-react";

const Reports = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-stb-gray">
        <AppSidebar />
        <main className="flex-1 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <SidebarTrigger className="text-stb-blue hover:bg-stb-blue hover:text-white transition-colors" />
              <div>
                <h1 className="text-3xl font-bold text-stb-gray-dark">
                  Rapports & Statistiques
                </h1>
                <p className="text-gray-600 mt-1">
                  Génération et exportation de rapports PDF
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-stb-blue" />
                  <span>Rapport d'Accès</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Historique complet des accès et tentatives</p>
                <Button className="w-full bg-stb-blue hover:bg-stb-blue-dark">
                  <Download className="w-4 h-4 mr-2" />
                  Générer PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-stb-blue" />
                  <span>Rapport Mensuel</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Statistiques mensuelles d'utilisation</p>
                <Button className="w-full bg-stb-blue hover:bg-stb-blue-dark">
                  <Download className="w-4 h-4 mr-2" />
                  Générer PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Reports;
