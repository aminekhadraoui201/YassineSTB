
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Scan, User, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

interface FaceRecognitionCameraProps {
  isActive: boolean;
  onRecognitionResult?: (result: any) => void;
}

interface DetectedFace {
  id: string;
  confidence: number;
  name?: string;
  status: 'recognized' | 'unknown' | 'processing';
  position: { x: number; y: number; width: number; height: number };
}

export function FaceRecognitionCamera({ isActive, onRecognitionResult }: FaceRecognitionCameraProps) {
  const [detectedFaces, setDetectedFaces] = useState<DetectedFace[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Simulation de la détection de visages
  useEffect(() => {
    if (!isActive) {
      setDetectedFaces([]);
      return;
    }

    const interval = setInterval(() => {
      // Simulation de détection aléatoire
      if (Math.random() > 0.7) {
        const mockFace: DetectedFace = {
          id: Math.random().toString(36).substr(2, 9),
          confidence: Math.random() * 40 + 60, // 60-100%
          name: Math.random() > 0.5 ? ['Marie Dubois', 'Ahmed Ben Ali', 'Sophie Martin'][Math.floor(Math.random() * 3)] : undefined,
          status: Math.random() > 0.3 ? 'recognized' : 'unknown',
          position: {
            x: Math.random() * 200 + 50,
            y: Math.random() * 150 + 50,
            width: 120,
            height: 150
          }
        };

        setDetectedFaces([mockFace]);
        setIsProcessing(true);

        // Simuler le temps de traitement Azure
        setTimeout(() => {
          setIsProcessing(false);
          onRecognitionResult?.(mockFace);
        }, 1500);

        // Effacer après 3 secondes
        setTimeout(() => {
          setDetectedFaces([]);
        }, 3000);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive, onRecognitionResult]);

  return (
    <div className="relative">
      {/* Camera Feed Simulation */}
      <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
        {/* Video placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          {isActive ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-stb-blue border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-white text-sm">Flux caméra actif</p>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="w-16 h-16 mx-auto mb-4" />
              <p>Caméra inactive</p>
            </div>
          )}
        </div>

        {/* Overlay for detected faces */}
        {detectedFaces.map((face) => (
          <div
            key={face.id}
            className="absolute border-2 border-stb-blue rounded-lg animate-pulse"
            style={{
              left: face.position.x,
              top: face.position.y,
              width: face.position.width,
              height: face.position.height,
            }}
          >
            {/* Face detection box */}
            <div className="absolute -top-8 left-0 right-0">
              <Badge 
                className={`text-xs ${
                  face.status === 'recognized' 
                    ? 'bg-green-500 text-white' 
                    : face.status === 'unknown'
                    ? 'bg-red-500 text-white'
                    : 'bg-yellow-500 text-white'
                }`}
              >
                {face.name || 'Inconnu'} ({Math.round(face.confidence)}%)
              </Badge>
            </div>
            
            {/* Corner markers */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-stb-blue"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-stb-blue"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-stb-blue"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-stb-blue"></div>
          </div>
        ))}

        {/* Processing indicator */}
        {isProcessing && (
          <div className="absolute top-4 right-4">
            <div className="flex items-center space-x-2 bg-black bg-opacity-50 rounded-lg px-3 py-2">
              <Scan className="w-4 h-4 text-stb-blue animate-pulse" />
              <span className="text-white text-sm">Analyse en cours...</span>
            </div>
          </div>
        )}

        {/* Status indicators */}
        <div className="absolute top-4 left-4 space-y-2">
          <div className="flex items-center space-x-2 bg-black bg-opacity-50 rounded-lg px-3 py-2">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-white text-sm">{isActive ? 'EN DIRECT' : 'HORS LIGNE'}</span>
          </div>
          
          {isActive && (
            <div className="flex items-center space-x-2 bg-black bg-opacity-50 rounded-lg px-3 py-2">
              <User className="w-4 h-4 text-white" />
              <span className="text-white text-sm">{detectedFaces.length} visage(s)</span>
            </div>
          )}
        </div>
      </div>

      {/* Camera Info */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="text-center">
          <p className="text-gray-600">Résolution</p>
          <p className="font-semibold">1920x1080</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600">FPS</p>
          <p className="font-semibold">30</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600">Qualité</p>
          <p className="font-semibold text-green-600">Excellente</p>
        </div>
      </div>
    </div>
  );
}
