
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Unlock, MapPin, Clock } from "lucide-react";

const AccessControl = () => {
  const accessZones = [
    { id: 1, name: "Entrée Principale", status: "active", level: "Niveau 1", users: 45 },
    { id: 2, name: "Salle des Coffres", status: "secure", level: "Niveau 4", users: 3 },
    { id: 3, name: "Bureau Direction", status: "active", level: "Niveau 3", users: 8 },
    { id: 4, name: "Espace Client", status: "maintenance", level: "Niveau 1", users: 0 },
  ];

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
                  Contrôle d'Accès
                </h1>
                <p className="text-gray-600 mt-1">
                  Gestion des zones sécurisées et autorisations
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {accessZones.map((zone) => (
              <Card key={zone.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-stb-blue" />
                      <span>{zone.name}</span>
                    </div>
                    <Badge className={zone.status === 'active' ? 'bg-green-100 text-green-800' : 
                                   zone.status === 'secure' ? 'bg-blue-100 text-blue-800' : 
                                   'bg-orange-100 text-orange-800'}>
                      {zone.status === 'active' ? 'Actif' : 
                       zone.status === 'secure' ? 'Sécurisé' : 
                       'Maintenance'}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Niveau de sécurité:</span>
                      <span className="font-medium">{zone.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Utilisateurs présents:</span>
                      <span className="font-medium">{zone.users}</span>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Lock className="w-4 h-4 mr-2" />
                        Verrouiller
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Unlock className="w-4 h-4 mr-2" />
                        Déverrouiller
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AccessControl;
