
import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, Upload, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Webcam from "react-webcam";

const ClientSignup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    cin: "",
    dateOfBirth: "",
    address: "",
    city: "",
    postalCode: "",
    cinPhoto: null,
    faceVerified: false,
  });
  const [userId, setUserId] = useState(null);
  const [message, setMessage] = useState("");
  const webcamRef = useRef(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleStep1Submit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Erreur",
        description: "Les mots de passe ne correspondent pas",
        variant: "destructive",
      });
      return;
    }

    const response = await fetch("http://localhost:5000/api/users/register-step1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nom: formData.firstName,
        prenom: formData.lastName,
        dateNaissance: formData.dateOfBirth,
        motDePasse: formData.password,
        email: formData.email,
        tel: formData.phone,
        cin: formData.cin,
        adresse: formData.address,
        codePostale: formData.postalCode,
        ville: formData.city,
      }),
    });
    const data = await response.json();
    if (response.ok) {
      setUserId(data.userId);
      setCurrentStep(2);
    } else {
      setMessage(data.error || "Erreur à l'étape 1");
      toast({
        title: "Erreur",
        description: data.error || "Erreur à l'étape 1",
        variant: "destructive",
      });
    }
  };

  const handleCinUpload = async (e) => {
    e.preventDefault();
    if (!formData.cinPhoto) {
      setMessage("Veuillez sélectionner une image CIN");
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner une image CIN",
        variant: "destructive",
      });
      return;
    }

    const formDataStep2 = new FormData();
    formDataStep2.append("userId", userId);
    formDataStep2.append("cin", formData.cin || "12345678");
    formDataStep2.append("imageCin", formData.cinPhoto);

    try {
      const response = await fetch("http://localhost:5000/api/users/register-step2", {
        method: "POST",
        body: formDataStep2,
      });
      const data = await response.json();
      if (response.ok) {
        setCurrentStep(3);
      } else {
        setMessage(data.error || "Erreur à l'étape 2");
        toast({
          title: "Erreur",
          description: data.error || "Erreur à l'étape 2",
          variant: "destructive",
        });
      }
    } catch (err) {
      setMessage("Erreur serveur : " + err.message);
      toast({
        title: "Erreur",
        description: "Erreur serveur",
        variant: "destructive",
      });
    }
  };

  const handleFaceVerification = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setMessage("Erreur : aucune image capturée");
      toast({
        title: "Erreur",
        description: "Aucune image capturée",
        variant: "destructive",
      });
      return;
    }

    fetch(imageSrc)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "face.jpg", { type: "image/jpeg" });
        const formDataStep3 = new FormData();
        formDataStep3.append("userId", userId);
        formDataStep3.append("image", file);

        fetch("http://localhost:5000/api/users/register-step3", {
          method: "POST",
          body: formDataStep3,
        })
          .then((response) => response.json())
          .then((data) => {
            if (data.ok) {
              setMessage("Compte activé !");
              localStorage.setItem("token", data.token);
              toast({
                title: "Succès",
                description: "Compte activé !",
              });
              setTimeout(() => navigate("/client-dashboard"), 2000);
            } else {
              setMessage(data.error || "Votre demande a ete envoye avec success en attent la confirmation ...");
              
            }
          })
          .catch((err) => {
            setMessage("Erreur serveur");
            toast({
              title: "Erreur",
              description: "Erreur serveur",
              variant: "destructive",
            });
          });
      });
  };

  const renderStep1 = () => (
    <form onSubmit={handleStep1Submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">Prénom *</Label>
          <Input
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <Label htmlFor="lastName">Nom *</Label>
          <Input
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="password">Mot de passe *</Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <Label htmlFor="confirmPassword">Confirmer *</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone">Téléphone *</Label>
          <Input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+216 98 123 456"
            required
          />
        </div>
        <div>
          <Label htmlFor="cin">CIN *</Label>
          <Input
            id="cin"
            name="cin"
            value={formData.cin}
            onChange={handleChange}
            placeholder="12345678"
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="dateOfBirth">Date de naissance *</Label>
        <Input
          id="dateOfBirth"
          name="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <Label htmlFor="address">Adresse *</Label>
        <Input
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="city">Ville *</Label>
          <Select onValueChange={(value) => setFormData({ ...formData, city: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tunis">Tunis</SelectItem>
              <SelectItem value="sfax">Sfax</SelectItem>
              <SelectItem value="sousse">Sousse</SelectItem>
              <SelectItem value="ariana">Ariana</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="postalCode">Code postal *</Label>
          <Input
            id="postalCode"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
        Étape suivante
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </form>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Téléchargement de la CIN</h3>
        <p className="text-gray-600">Veuillez télécharger une photo claire de votre carte d'identité nationale</p>
      </div>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <input
          type="file"
          onChange={(e) => setFormData({ ...formData, cinPhoto: e.target.files[0] })}
          className="w-full p-2 mb-4 border rounded hidden"
          id="cinUpload"
        />
        <label htmlFor="cinUpload" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 cursor-pointer flex items-center justify-center">
          <Upload className="w-4 h-4 mr-2" /> Sélectionner le fichier
        </label>
      </div>
      <div className="bg-yellow-50 p-4 rounded-lg">
        <h4 className="font-medium text-yellow-800 mb-2">Conseils pour une bonne photo :</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Assurez-vous que tous les textes sont lisibles</li>
          <li>• Évitez les reflets et les ombres</li>
          <li>• La photo doit être nette et bien cadrée</li>
        </ul>
      </div>
      <Button onClick={handleCinUpload} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
        Suivant
      </Button>
      <Button variant="outline" onClick={() => setCurrentStep(1)} className="w-full">
        <ArrowLeft className="w-4 h-4 mr-2" /> Retour
      </Button>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Vérification Faciale</h3>
        <p className="text-gray-600">Dernière étape : vérifiez que vous êtes bien la personne sur la CIN</p>
      </div>
      <div className="text-center">
        <div className="mx-auto w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center border-4 border-dashed border-gray-300 mb-4">
          <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-full rounded-full" />
        </div>
        <Button onClick={handleFaceVerification} className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
          <Camera className="w-4 h-4 mr-2" /> Activer le Compte
        </Button>
      </div>
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-800 mb-2">Instructions :</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Regardez directement la caméra</li>
          <li>• Assurez-vous d'avoir un bon éclairage</li>
          <li>• Restez immobile pendant la capture</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Création de Compte Client</CardTitle>
            <div className="flex items-center justify-center space-x-2 mt-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                    {step}
                  </div>
                  {step < 3 && <div className={`w-8 h-0.5 ${step < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <p className="text-gray-600 mt-2">
              {currentStep === 1 && "Informations personnelles"}
              {currentStep === 2 && "Vérification d'identité"}
              {currentStep === 3 && "Reconnaissance faciale"}
            </p>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {message && <p className="mt-4 text-center text-red-600">{message}</p>}
            <div className="mt-6 text-center">
              <Button variant="ghost" onClick={() => navigate('/client-auth')} className="text-gray-600 hover:text-gray-800">
                <ArrowLeft className="w-4 h-4 mr-2" /> Déjà un compte ? Se connecter
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientSignup;