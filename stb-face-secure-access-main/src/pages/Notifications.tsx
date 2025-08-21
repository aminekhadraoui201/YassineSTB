
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Mail, AlertTriangle, CheckCircle } from "lucide-react";

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      type: "security",
      title: "Tentative d'accès non autorisée",
      message: "Personne non identifiée détectée à l'entrée principale",
      time: "Il y a 5 minutes",
      status: "unread"
    },
    {
      id: 2,
      type: "success",
      title: "Reconnaissance réussie",
      message: "Marie Dubois a accédé à la salle des coffres",
      time: "Il y a 15 minutes",
      status: "read"
    },
    {
      id: 3,
      type: "warning",
      title: "Qualité d'image faible",
      message: "Caméra 3 nécessite un nettoyage",
      time: "Il y a 1 heure",
      status: "unread"
    }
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
                  Notifications
                </h1>
                <p className="text-gray-600 mt-1">
                  Alertes et notifications du système
                </p>
              </div>
            </div>
            <Button className="bg-stb-blue hover:bg-stb-blue-dark">
              <Mail className="w-4 h-4 mr-2" />
              Configurer Emails
            </Button>
          </div>

          <div className="space-y-4">
            {notifications.map((notification) => (
              <Card key={notification.id} className={`hover:shadow-lg transition-shadow ${
                notification.status === 'unread' ? 'border-l-4 border-l-stb-blue' : ''
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-full ${
                      notification.type === 'security' ? 'bg-red-100' :
                      notification.type === 'success' ? 'bg-green-100' :
                      'bg-orange-100'
                    }`}>
                      {notification.type === 'security' ? <AlertTriangle className="w-5 h-5 text-red-600" /> :
                       notification.type === 'success' ? <CheckCircle className="w-5 h-5 text-green-600" /> :
                       <Bell className="w-5 h-5 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-stb-gray-dark">{notification.title}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{notification.time}</span>
                          {notification.status === 'unread' && (
                            <Badge className="bg-stb-blue text-white">Nouveau</Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-600 mt-1">{notification.message}</p>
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

export default Notifications;
