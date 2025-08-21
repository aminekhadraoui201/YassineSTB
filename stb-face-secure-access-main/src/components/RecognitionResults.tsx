
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User, Clock, CheckCircle, XCircle, AlertCircle, Eye, Brain } from "lucide-react";

interface RecognitionResultsProps {
  result: any;
}

const mockEmotions = [
  { emotion: "Neutre", confidence: 65.2 },
  { emotion: "Confiance", confidence: 23.1 },
  { emotion: "Concentration", confidence: 8.4 },
  { emotion: "Surprise", confidence: 3.3 }
];

const mockAttributes = {
  age: "28-35 ans",
  gender: "Féminin",
  glasses: "Aucune",
  emotion: "Neutre",
  hairColor: "Châtain",
  faceShape: "Ovale"
};

export function RecognitionResults({ result }: RecognitionResultsProps) {
  const hasResult = result !== null;

  return (
    <div className="space-y-6">
      {/* Main Recognition Result */}
      <Card>
        <CardHeader>
          <CardTitle className="text-stb-gray-dark flex items-center space-x-2">
            <Brain className="w-5 h-5" />
            <span>Résultat de la Reconnaissance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {hasResult ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src="/placeholder.svg" alt="Utilisateur reconnu" />
                  <AvatarFallback className="bg-stb-blue text-white text-lg">
                    {result?.name ? result.name.split(' ').map((n: string) => n[0]).join('') : 'IN'}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-stb-gray-dark">
                    {result?.name || 'Utilisateur Inconnu'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {result?.name ? 'Employé STB - Service Client' : 'Non identifié dans la base'}
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    {result?.status === 'recognized' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                    <span className="text-sm font-medium">
                      Confiance: {Math.round(result?.confidence || 0)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-gray-600">Statut d'accès</p>
                  <Badge className={result?.status === 'recognized' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {result?.status === 'recognized' ? 'Autorisé' : 'Refusé'}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Heure de détection</p>
                  <p className="font-medium">{new Date().toLocaleTimeString('fr-FR')}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Eye className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Aucune reconnaissance en cours</p>
              <p className="text-sm mt-1">Démarrez la caméra pour commencer</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Facial Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-stb-gray-dark flex items-center space-x-2">
            <AlertCircle className="w-5 h-5" />
            <span>Analyse Faciale Azure AI</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {hasResult ? (
            <div className="space-y-4">
              {/* Attributes */}
              <div>
                <h4 className="font-medium text-stb-gray-dark mb-3">Attributs Détectés</h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(mockAttributes).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emotions */}
              <div className="pt-4 border-t">
                <h4 className="font-medium text-stb-gray-dark mb-3">Analyse Émotionnelle</h4>
                <div className="space-y-2">
                  {mockEmotions.map((emotion, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{emotion.emotion}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-stb-blue h-2 rounded-full transition-all duration-300"
                            style={{ width: `${emotion.confidence}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium w-12 text-right">{emotion.confidence}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <p>Analyse disponible après reconnaissance</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      {hasResult && (
        <Card>
          <CardHeader>
            <CardTitle className="text-stb-gray-dark">Actions Rapides</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full bg-stb-blue hover:bg-stb-blue-dark">
              <User className="w-4 h-4 mr-2" />
              Voir le Profil Complet
            </Button>
            <Button variant="outline" className="w-full border-stb-blue text-stb-blue">
              <Clock className="w-4 h-4 mr-2" />
              Historique d'Accès
            </Button>
            <Button variant="outline" className="w-full">
              <AlertCircle className="w-4 h-4 mr-2" />
              Signaler un Problème
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
