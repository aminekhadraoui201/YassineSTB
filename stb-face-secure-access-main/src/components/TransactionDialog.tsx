
import { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Webcam from "react-webcam";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";

interface TransactionDialogProps {
  currentBalance: number;
  trigger: React.ReactNode;
  onSuccess?: () => void;
}

interface User {
  _id: string;
  nom: string;
  prenom: string;
}

const TransactionDialog = ({ currentBalance, trigger, onSuccess }: TransactionDialogProps) => {
  const [type, setType] = useState<  "virement" | "">("");
  const [montant, setMontant] = useState("");
  const [receiver, setReceiver] = useState("");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const webcamRef = useRef<Webcam>(null);

  // Fetch users for receiver dropdown
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(response.data);
      } catch (err) {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les utilisateurs.",
          variant: "destructive",
        });
      }
    };
    fetchUsers();
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!type || !montant || (type === "virement" && !receiver)) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs requis, y compris le destinataire pour un virement.",
        variant: "destructive",
      });
      return;
    }

    const montantNum = parseFloat(montant);
    if (isNaN(montantNum) || montantNum <= 0) {
      toast({
        title: "Erreur",
        description: "Montant doit être un nombre positif.",
        variant: "destructive",
      });
      return;
    }

    if (( type === "virement") && montantNum > currentBalance) {
      toast({
        title: "Erreur",
        description: "Solde insuffisant.",
        variant: "destructive",
      });
      return;
    }

    setIsCameraOpen(true);
  };

  // Capture image from webcam
  const captureImage = () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setImage(imageSrc);
      setIsCameraOpen(false);
      submitTransaction(imageSrc);
    } else {
      toast({
        title: "Erreur",
        description: "Impossible de capturer l'image.",
        variant: "destructive",
      });
    }
  };

  // Convert base64 image to file
  const base64ToFile = (base64: string, filename: string) => {
    const [header, data] = base64.split(",");
    const mime = header.match(/:(.*?);/)?.[1] || "image/jpeg";
    const byteString = atob(data);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      uint8Array[i] = byteString.charCodeAt(i);
    }
    return new File([arrayBuffer], filename, { type: mime });
  };

  // Submit transaction with image
  const submitTransaction = async (imageSrc: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("type", type);
      formData.append("montant", montant);
      if (type === "virement") {
        formData.append("receiver", receiver);
      }
      const imageFile = base64ToFile(imageSrc, "face.jpg");
      formData.append("image", imageFile);

      console.log("Sending FormData:", {
        type,
        montant,
        receiver: type === "virement" ? receiver : undefined,
        image: imageFile,
      }); // Debug: Log FormData

      const response = await axios.post("http://localhost:5000/api/transactions/transactions", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          // Let axios handle Content-Type for multipart/form-data
        },
      });

      toast({
        title: "Succès",
        description: `Transaction ${type} effectuée avec succès${type === "virement" ? ` vers ${users.find(u => u._id === receiver)?.nom} ${users.find(u => u._id === receiver)?.prenom}` : ""}.`,
      });

      // Reset form and trigger refresh
      setType("");
      setMontant("");
      setReceiver("");
      setImage(null);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error("Transaction Error:", err.response?.data || err);
      toast({
        title: "Erreur",
        description: err.response?.data?.error || "Erreur lors de l'envoi de la transaction.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Cancel camera capture
  const cancelCapture = () => {
    setIsCameraOpen(false);
    setImage(null);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nouvelle Transaction</DialogTitle>
        </DialogHeader>
        {!isCameraOpen ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="type">Type de Transaction</Label>
              <Select value={type} onValueChange={(value:  "virement") => setType(value)}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Sélectionnez le type" />
                </SelectTrigger>
                <SelectContent>
                  
                  <SelectItem value="virement">Virement</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="montant">Montant (TND)</Label>
              <Input
                id="montant"
                type="number"
                step="0.01"
                value={montant}
                onChange={(e) => setMontant(e.target.value)}
                placeholder="Entrez le montant"
              />
            </div>
            
              <div>
                <Label htmlFor="receiver">Destinataire</Label>
                <Select value={receiver} onValueChange={setReceiver}>
                  <SelectTrigger id="receiver">
                    <SelectValue placeholder="Sélectionnez le destinataire" />
                  </SelectTrigger>
                  <SelectContent>
                    {users
                      .filter((user) => user._id !== sessionStorage.getItem("user"))
                      .map((user) => (
                        <SelectItem key={user._id} value={user._id}>
                          {user.nom} {user.prenom}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
          
            <div className="flex justify-end space-x-2">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Envoi..." : "Confirmer"}
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                width={320}
                height={240}
                videoConstraints={{ facingMode: "user" }}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button onClick={captureImage}>Capturer</Button>
              <Button variant="outline" onClick={cancelCapture}>
                Annuler
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default TransactionDialog;
