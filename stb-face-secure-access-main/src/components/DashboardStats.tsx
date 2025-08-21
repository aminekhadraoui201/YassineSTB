
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shield, Eye, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

const stats = [
  {
    title: "Utilisateurs Enregistrés",
    value: "2,847",
    change: "+12%",
    changeType: "positive",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Accès Autorisés (24h)",
    value: "1,234",
    change: "+8%",
    changeType: "positive",
    icon: CheckCircle,
    color: "bg-green-500",
  },
  {
    title: "Tentatives Refusées",
    value: "23",
    change: "-15%",
    changeType: "negative",
    icon: Shield,
    color: "bg-red-500",
  },
  {
    title: "Taux de Reconnaissance",
    value: "99.2%",
    change: "+0.3%",
    changeType: "positive",
    icon: Eye,
    color: "bg-stb-blue",
  },
  {
    title: "Alertes Sécurité",
    value: "3",
    change: "0%",
    changeType: "neutral",
    icon: AlertTriangle,
    color: "bg-orange-500",
  },
  {
    title: "Performance Système",
    value: "98.7%",
    change: "+1.2%",
    changeType: "positive",
    icon: TrendingUp,
    color: "bg-purple-500",
  },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow duration-200 animate-fade-in border-l-4 border-l-stb-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-full ${stat.color} bg-opacity-10`}>
              <stat.icon className={`w-4 h-4 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-stb-gray-dark mb-1">
              {stat.value}
            </div>
            <div className="flex items-center text-sm">
              <span
                className={`font-medium ${
                  stat.changeType === "positive"
                    ? "text-green-600"
                    : stat.changeType === "negative"
                    ? "text-red-600"
                    : "text-gray-500"
                }`}
              >
                {stat.change}
              </span>
              <span className="text-gray-500 ml-1">depuis hier</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
