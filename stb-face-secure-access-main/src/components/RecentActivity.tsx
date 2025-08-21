
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, MapPin } from "lucide-react";

const activities = [
  {
    id: 1,
    user: "Marie Dubois",
    action: "Accès autorisé",
    location: "Salle des coffres",
    time: "09:45",
    status: "success",
    avatar: "/placeholder.svg",
    confidence: 99.8,
  },
  {
    id: 2,
    user: "Ahmed Ben Ali",
    action: "Accès autorisé", 
    location: "Bureau direction",
    time: "09:32",
    status: "success",
    avatar: "/placeholder.svg",
    confidence: 98.5,
  },
  {
    id: 3,
    user: "Inconnu",
    action: "Accès refusé",
    location: "Entrée principale",
    time: "09:28",
    status: "error",
    avatar: "/placeholder.svg",
    confidence: 45.2,
  },
  {
    id: 4,
    user: "Sophie Martin",
    action: "Accès autorisé",
    location: "Espace client",
    time: "09:15",
    status: "success",
    avatar: "/placeholder.svg",
    confidence: 97.3,
  },
  {
    id: 5,
    user: "Jean Leclerc",
    action: "Reconnaissance",
    location: "Guichet automatique",
    time: "09:08",
    status: "pending",
    avatar: "/placeholder.svg",
    confidence: 89.1,
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "success":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "error":
      return <XCircle className="w-4 h-4 text-red-600" />;
    case "pending":
      return <Clock className="w-4 h-4 text-orange-600" />;
    default:
      return null;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "success":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Autorisé</Badge>;
    case "error":
      return <Badge variant="destructive">Refusé</Badge>;
    case "pending":
      return <Badge variant="outline" className="text-orange-600 border-orange-600">En attente</Badge>;
    default:
      return null;
  }
};

export function RecentActivity() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-stb-gray-dark flex items-center justify-between">
          <span>Activité Récente</span>
          <button className="text-sm text-stb-blue hover:text-stb-blue-dark transition-colors">
            Voir tout
          </button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src={activity.avatar} alt={activity.user} />
                <AvatarFallback className="bg-stb-blue text-white">
                  {activity.user.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="text-sm font-medium text-stb-gray-dark truncate">
                    {activity.user}
                  </h4>
                  {getStatusIcon(activity.status)}
                </div>
                <p className="text-sm text-gray-600 mb-1">{activity.action}</p>
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <MapPin className="w-3 h-3" />
                  <span>{activity.location}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
              
              <div className="text-right space-y-2">
                {getStatusBadge(activity.status)}
                <div className="text-xs text-gray-500">
                  Confiance: {activity.confidence}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
