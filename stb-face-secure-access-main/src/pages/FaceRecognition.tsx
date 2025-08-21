
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FaceRecognitionCamera } from "@/components/FaceRecognitionCamera";
import { RecognitionResults } from "@/components/RecognitionResults";
import { AzureIntegration } from "@/components/AzureIntegration";
import { Camera, Play, Square, RotateCcw, Settings } from "lucide-react";
import { useState } from "react";

const FaceRecognition = () => {
  const [isRecognitionActive, setIsRecognitionActive] = useState(false);
  const [lastRecognitionResult, setLastRecognitionResult] = useState(null);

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
                  Reconnaissance Faciale
                </h1>
                <p className="text-gray-600 mt-1">
                  Module d'identification et d'analyse Azure AI Visage
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className={`${isRecognitionActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                {isRecognitionActive ? 'Actif' : 'Inactif'}
              </Badge>
              <Button variant="outline" className="border-stb-blue text-stb-blue">
                <Settings className="w-4 h-4 mr-2" />
                Configuration
              </Button>
            </div>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Statut Azure AI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">Connecté</div>
                <Badge className="mt-2 bg-green-100 text-green-800">Opérationnel</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Reconnaissance/min</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">127</div>
                <Badge className="mt-2 bg-blue-100 text-blue-800">Optimal</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-yellow-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Précision Moyenne</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">99.2%</div>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">Excellent</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Visages Analysés</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">3,421</div>
                <Badge className="mt-2 bg-purple-100 text-purple-800">Aujourd'hui</Badge>
              </CardContent>
            </Card>
          </div>

          {/* Main Recognition Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Camera Feed */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-stb-gray-dark flex items-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Flux Caméra Principal</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FaceRecognitionCamera 
                  isActive={isRecognitionActive}
                  onRecognitionResult={setLastRecognitionResult}
                />
                
                <div className="flex justify-center space-x-4 mt-4">
                  <Button 
                    onClick={() => setIsRecognitionActive(!isRecognitionActive)}
                    className={`${isRecognitionActive ? 'bg-red-500 hover:bg-red-600' : 'bg-stb-blue hover:bg-stb-blue-dark'}`}
                  >
                    {isRecognitionActive ? (
                      <>
                        <Square className="w-4 h-4 mr-2" />
                        Arrêter
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Démarrer
                      </>
                    )}
                  </Button>
                  
                  <Button variant="outline" className="border-stb-blue text-stb-blue">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Réinitialiser
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recognition Results */}
            <RecognitionResults result={lastRecognitionResult} />
          </div>

          {/* Azure Integration Status */}
          <AzureIntegration />
        </main>
      </div>
    </SidebarProvider>
  );
};

export default FaceRecognition;
