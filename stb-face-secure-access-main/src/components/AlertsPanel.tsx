
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, Info, CheckCircle } from "lucide-react";

const alerts = [
  {
    id: 1,
    type: "critique",
    icon: AlertTriangle,
    title: "Tentative d'accès suspect",
    description: "Zone sécurisée - Étage 3",
    time: "Il y a 15 min",
    status: "En cours",
  },
  {
    id: 2,
    type: "avertissement",
    icon: Shield,
    title: "Qualité image faible",
    description: "Caméra entrée principale",
    time: "Il y a 32 min",
    status: "Résolu",
  },
  {
    id: 3,
    type: "info",
    icon: Info,
    title: "Maintenance programmée",
    description: "Système backup activé",
    time: "Il y a 1h",
    status: "Planifié",
  },
  {
    id: 4,
    type: "succès",
    icon: CheckCircle,
    title: "Mise à jour terminée",
    description: "Azure AI Visage v2.1",
    time: "Il y a 2h",
    status: "Terminé",
  },
];

const getAlertColor = (type: string) => {
  switch (type) {
    case "critique":
      return "text-red-600 bg-red-100";
    case "avertissement":
      return "text-orange-600 bg-orange-100";
    case "info":
      return "text-blue-600 bg-blue-100";
    case "succès":
      return "text-green-600 bg-green-100";
    default:
      return "text-gray-600 bg-gray-100";
  }
};

const getBadgeVariant = (status: string) => {
  switch (status) {
    case "En cours":
      return "destructive";
    case "Résolu":
      return "secondary";
    case "Planifié":
      return "outline";
    case "Terminé":
      return "default";
    default:
      return "secondary";
  }
};

export function AlertsPanel() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-stb-gray-dark flex items-center justify-between">
          <span>Alertes & Notifications</span>
          <Badge variant="outline" className="text-stb-blue border-stb-blue">
            {alerts.filter(alert => alert.status === "En cours").length} actives
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
          >
            <div className={`p-2 rounded-full ${getAlertColor(alert.type)}`}>
              <alert.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-medium text-stb-gray-dark truncate">
                  {alert.title}
                </h4>
                <Badge variant={getBadgeVariant(alert.status)} className="ml-2 text-xs">
                  {alert.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-1">{alert.description}</p>
              <p className="text-xs text-gray-400">{alert.time}</p>
            </div>
          </div>
        ))}
        <div className="pt-2 border-t">
          <button className="w-full text-sm text-stb-blue hover:text-stb-blue-dark font-medium transition-colors">
            Voir toutes les notifications →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
