
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Shield, User, CreditCard, Settings, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Documentation = () => {
  const navigate = useNavigate();

  const sections = [
    {
      icon: User,
      title: "Accès Client",
      content: [
        "1. Utilisez la reconnaissance faciale pour vous connecter",
        "2. Votre visage doit être bien éclairé et visible",
        "3. Regardez directement la caméra pendant la reconnaissance",
        "4. En cas d'échec, contactez votre agence"
      ]
    },
    {
      icon: CreditCard,
      title: "Gestion des Transactions", 
      content: [
        "1. Consultez votre solde en temps réel",
        "2. Effectuez des virements sécurisés",
        "3. Vérifiez l'historique de vos transactions",
        "4. Téléchargez vos relevés de compte"
      ]
    },
    {
      icon: Settings,
      title: "Paramètres du Profil",
      content: [
        "1. Accédez à votre profil depuis le tableau de bord",
        "2. Modifiez vos informations personnelles",
        "3. Mettez à jour votre adresse email et téléphone", 
        "4. Sauvegardez vos modifications"
      ]
    },
    {
      icon: Eye,
      title: "Reconnaissance Faciale",
      content: [
        "1. Positionnez-vous face à la caméra",
        "2. Assurez-vous d'avoir un bon éclairage",
        "3. Évitez les lunettes de soleil ou masques",
        "4. Restez immobile pendant le scan"
      ]
    },
    {
      icon: Shield,
      title: "Sécurité",
      content: [
        "1. Ne partagez jamais vos données biométriques",
        "2. Déconnectez-vous après chaque session",
        "3. Signalez toute activité suspecte",
        "4. Utilisez uniquement les terminaux officiels STB"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <Button
          onClick={() => navigate(-1)}
          variant="outline"
          className="mb-4 border-blue-200 text-blue-600 hover:bg-blue-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>
        <div className="flex items-center mb-4">
          <BookOpen className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Documentation</h1>
        </div>
        <p className="text-gray-600">Guide d'utilisation du système de reconnaissance faciale STB</p>
      </div>

      {/* Introduction */}
      <Card className="shadow-xl border-0 mb-8">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
          <CardTitle className="text-xl text-gray-800">Bienvenue dans le système STB</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-gray-700 leading-relaxed">
            Le système de reconnaissance faciale de la Banque STB offre un accès sécurisé et rapide à vos services bancaires. 
            Cette technologie avancée garantit votre sécurité tout en simplifiant votre expérience bancaire. 
            Suivez ce guide pour utiliser efficacement toutes les fonctionnalités disponibles.
          </p>
        </CardContent>
      </Card>

      {/* Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {sections.map((section, index) => (
          <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
              <CardTitle className="flex items-center text-lg text-gray-800">
                <section.icon className="w-6 h-6 mr-3 text-blue-600" />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-gray-700 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Support */}
      <Card className="shadow-xl border-0 mt-8 max-w-2xl mx-auto">
        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
          <CardTitle className="text-xl text-gray-800">Besoin d'aide ?</CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-center">
          <p className="text-gray-700 mb-4">
            Si vous rencontrez des difficultés ou avez des questions, notre équipe support est là pour vous aider.
          </p>
          <Button 
            onClick={() => navigate('/assistance')}
            className="bg-green-600 hover:bg-green-700"
          >
            Contacter le Support
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Documentation;