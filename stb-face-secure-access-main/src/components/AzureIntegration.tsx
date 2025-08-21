
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Cloud, Activity, Database, RefreshCw, Settings, Zap } from "lucide-react";

const azureMetrics = [
  {
    name: "Quota API Utilisé",
    value: 67,
    limit: 10000,
    unit: "requêtes/jour"
  },
  {
    name: "Vitesse de Traitement",
    value: 89,
    limit: 100,
    unit: "ms moyens"
  },
  {
    name: "Stockage Visages",
    value: 2847,
    limit: 10000,
    unit: "visages"
  }
];

export function AzureIntegration() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-stb-gray-dark flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cloud className="w-5 h-5 text-blue-600" />
            <span>Intégration Azure AI Visage</span>
          </div>
          <Badge className="bg-green-100 text-green-800">
            <Activity className="w-3 h-3 mr-1" />
            Connecté
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Metrics */}
          <div className="space-y-4">
            <h4 className="font-medium text-stb-gray-dark">Métriques de Performance</h4>
            {azureMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{metric.name}</span>
                  <span className="font-medium">
                    {metric.value}/{metric.limit} {metric.unit}
                  </span>
                </div>
                <Progress 
                  value={(metric.value / metric.limit) * 100} 
                  className="h-2"
                />
              </div>
            ))}
          </div>

          {/* Status Information */}
          <div className="space-y-4">
            <h4 className="font-medium text-stb-gray-dark">Informations de Connexion</h4>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Région Azure:</span>
                <span className="font-medium">Europe West</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Version API:</span>
                <span className="font-medium">v1.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Latence moyenne:</span>
                <span className="font-medium text-green-600">89ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dernière sync:</span>
                <span className="font-medium">Il y a 2 min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taux de succès:</span>
                <span className="font-medium text-green-600">99.8%</span>
              </div>
            </div>

            <div className="flex space-x-2 pt-4">
              <Button variant="outline" size="sm" className="flex-1">
                <RefreshCw className="w-4 h-4 mr-2" />
                Synchroniser
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Settings className="w-4 h-4 mr-2" />
                Configurer
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-stb-blue">12.5K</div>
            <p className="text-sm text-gray-600">Reconnaissances/jour</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">99.2%</div>
            <p className="text-sm text-gray-600">Précision</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">3</div>
            <p className="text-sm text-gray-600">Alertes actives</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
