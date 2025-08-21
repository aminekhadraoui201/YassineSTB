
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, User, Building } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div 
  className="min-h-screen flex items-center justify-center p-4 relative"
  style={{
    backgroundImage: `url('/public/STB-BANK.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }}
>
      {/* Overlay pour améliorer la lisibilité */}
      <div className="absolute inset-0 " style={{    backgroundColor: 'rgb(217 232 255 / 51%)',
}}></div>
      
      <div className="max-w-4xl w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4" style={{ color: "#2563eb" }}>
             {/* <div className="flex items-center justify-center mb-4">
  <img src="/public/stb-logo.png" alt="STB Banque Logo" className="h-16" />
</div>
            <h1 className="text-4xl font-bold text-bleu-500" >Banque STB</h1> */}
          </div>
          
        </div>

         {/* Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Admin Access */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-300 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
              <CardTitle className="text-xl text-gray-800">
                Espace Administrateur
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Gestion des utilisateurs et administration du système
              </p>
              <Button 
                onClick={() => navigate('/admin-login')}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Accéder à l'administration
              </Button>
            </CardContent>
          </Card>

          {/* Client Access */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-300 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-gray-800">
                Espace Client
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Consultation de compte et services bancaires
              </p>
              <Button 
                onClick={() => navigate('/client-auth')}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Accéder à mon compte
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Security Notice */}
        <div className="mt-12 text-center">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-md max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Sécurité Renforcée
            </h3>
            <p className="text-gray-600">
              Notre système utilise la reconnaissance faciale Azure AI pour garantir 
              la sécurité de vos données bancaires.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;