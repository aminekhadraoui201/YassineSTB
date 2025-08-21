
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from 'react-router-dom';
import { User, Camera, Mail, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { login } from '@/api';

const ClientAuth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });
  const [videoStream, setVideoStream] = useState(null);
  const videoRef = useRef(null);

//       title: "Reconnaissance faciale",
//       description: "Positionnez votre visage devant la caméra...",
//     });
    
//     // Simulate face recognition
//     setTimeout(() => {
//       toast({
//         title: "Identification réussie",
//         description: "Bienvenue Ahmed Ben Ali",
//       });
//       navigate('/client-dashboard');
//     }, 3000);
//   };
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      const { token, user } = await login(loginData.email, loginData.password);
      console.log(user);
      localStorage.setItem('token', token);
      sessionStorage.setItem('user', user._id);
      sessionStorage.setItem('user2', user.nom);
      sessionStorage.setItem('user3', user.prenom);

      toast({
        title: 'Connexion réussie',
        description: 'Bienvenue dans votre espace client',
      });
      navigate('/client-dashboard');
    } catch (error) {
      toast({
        title: 'Erreur de connexion',
        description: error.response?.data?.error || 'Email ou mot de passe incorrect',
        variant: 'destructive',
      });
    }
  };

  const handleFaceLogin = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setVideoStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      toast({
        title: "Reconnaissance faciale",
        description: "Positionnez votre visage devant la caméra...",
      });
// Simulate face recognition
   setTimeout(() => {
       toast({
      title: "Identification réussie",
         description: "Bienvenue Yassine",
       });
       navigate('/client-dashboard');
    }, 7000);
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.',
        variant: 'destructive',
      });
    }
  };

  // Cleanup video stream on component unmount
  useEffect(() => {
    return () => {
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [videoStream]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl text-gray-800">
              Espace Client
            </CardTitle>
            <p className="text-gray-600">
              Connectez-vous à votre compte bancaire
            </p>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="email" className="space-y-4">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="email" className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </TabsTrigger>
                <TabsTrigger value="face" className="flex items-center space-x-2">
                  <Camera className="w-4 h-4" />
                  <span>Visage</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="email">
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      placeholder="votre.email@example.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="password">Mot de passe</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        placeholder="••••••••"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-400" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-400" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Se connecter
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="face">
                <div className="text-center space-y-4">
                  <div className="mx-auto w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center border-4 border-dashed border-gray-300 overflow-hidden">
                    {videoStream ? (
                      <video ref={videoRef} className="w-full h-full object-cover" autoPlay />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    Cliquez pour activer la reconnaissance faciale
                  </p>
                  <Button 
                    onClick={handleFaceLogin}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Démarrer la reconnaissance
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">Nouveau client ?</span>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full border-blue-200 text-blue-600 hover:bg-blue-50"
                onClick={() => navigate('/client-signup')}
              >
                Créer un compte
              </Button>
            </div>

            <div className="mt-6 text-center">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-gray-800"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour à l'accueil
              </Button>
            </div>

          
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientAuth;