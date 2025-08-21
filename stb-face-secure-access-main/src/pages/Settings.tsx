
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon, Save } from "lucide-react";

const Settings = () => {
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
                  Paramètres du Système
                </h1>
                <p className="text-gray-600 mt-1">
                  Configuration générale et préférences
                </p>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <SettingsIcon className="w-5 h-5 text-stb-blue" />
                <span>Configuration Azure AI</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apiKey">Clé API Azure</Label>
                <Input id="apiKey" type="password" placeholder="••••••••••••••••" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="endpoint">Point de terminaison</Label>
                <Input id="endpoint" placeholder="https://westeurope.api.cognitive.microsoft.com/" />
              </div>

              <Button className="bg-stb-blue hover:bg-stb-blue-dark">
                <Save className="w-4 h-4 mr-2" />
                Sauvegarder
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Settings;
