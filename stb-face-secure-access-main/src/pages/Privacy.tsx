
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Shield } from "lucide-react";

const Privacy = () => {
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
                  Protection de la Confidentialité
                </h1>
                <p className="text-gray-600 mt-1">
                  Floutage automatique et protection des données
                </p>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-stb-blue" />
                <span>Paramètres de Confidentialité</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Floutage automatique des visages</h3>
                    <p className="text-sm text-gray-600">Active le floutage pour protéger l'identité</p>
                  </div>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Activé
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Cryptage des données faciales</h3>
                    <p className="text-sm text-gray-600">Cryptage AES-256 des données stockées</p>
                  </div>
                  <Button variant="outline">
                    <Shield className="w-4 h-4 mr-2" />
                    Activé
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Privacy;
