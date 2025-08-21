
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  Calendar,
  Shield,
  Edit
} from "lucide-react";
import axios from "axios";
interface ClientDetailsDialogProps {
  user: {
    _id: string;
    nom: string;
    prenom: string;
    email: string;
    tel: string;
    cin: string;
    status: string;
    createdAt: string;
    solde: string;
  };

}

const ClientDetailsDialog = ({ user }: ClientDetailsDialogProps) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Actif</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">En attente</Badge>;
      case "suspended":
        return <Badge variant="destructive">Suspendu</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
    
  };
 const handleDelete = async () => {
    if (!window.confirm(`Voulez-vous vraiment supprimer l'utilisateur ${user.nom} ?`)) return;
    
    try {
      const token = localStorage.getItem("token"); // ou ton stockage d'authentification
      await axios.delete(`http://localhost:5000/api/users/${user._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert("Utilisateur supprimé avec succès");

    } catch (error) {
      console.error("Erreur lors de la suppression", error);
      
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Détails
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback className="bg-blue-100 text-blue-600">
                {/* {user.name.split(' ').map(n => n[0]).join('')} */}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{user.prenom} {user.nom} </h2>
              <p className="text-gray-500">ID: STB{user._id.slice(-8)}</p>
            </div>
            {getStatusBadge(user.status)}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations personnelles */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Informations Personnelles</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Téléphone</p>
                  <p className="font-medium">{user.tel}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Shield className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">CIN</p>
                  <p className="font-medium">{user.cin}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Date de création</p>
                  <p className="font-medium">{user.createdAt}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informations bancaires */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Informations Bancaires</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Solde actuel</p>
                <p className="text-2xl font-bold text-green-600">{user.solde}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Type de compte</p>
                <p className="font-medium">Compte Courant</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Statut du compte</p>
                {getStatusBadge(user.status)}
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Dernière transaction</p>
                <p className="font-medium">Il y a 2 jours</p>
              </div>
            </CardContent>
          </Card>

          {/* Historique récent */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Activités Récentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Connexion - Reconnaissance faciale</p>
                    <p className="text-sm text-gray-500">15 Mars 2024, 14:30</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Succès</Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Virement reçu - 500.00 TND</p>
                    <p className="text-sm text-gray-500">14 Mars 2024, 10:15</p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Crédit</Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Retrait DAB - 120.00 TND</p>
                    <p className="text-sm text-gray-500">13 Mars 2024, 16:20</p>
                  </div>
                  <Badge className="bg-red-100 text-red-800">Débit</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button variant="outline" className="border-blue-200 text-blue-600">
            <Edit className="w-4 h-4 mr-2" />
            Modifier
          </Button>
          <Button onClick={handleDelete} variant="outline" className="border-red-200 text-red-600">
            Suspendre le compte
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ClientDetailsDialog;


