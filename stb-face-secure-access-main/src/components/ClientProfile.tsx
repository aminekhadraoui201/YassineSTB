
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { User, Edit, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ClientProfile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Ahmed Ben Ali",
    email: "ahmed.benali@email.com",
    phone: "+216 22 345 678",
    address: "Avenue Habib Bourguiba, Tunis",
    dateOfBirth: "1985-03-15"
  });
  const [editData, setEditData] = useState(profileData);

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    toast({
      title: "Profil mis à jour",
      description: "Vos informations ont été sauvegardées avec succès.",
    });
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  return (
    <Card className="shadow-lg border-0">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl text-gray-800">
            <User className="w-6 h-6 mr-3 text-blue-600" />
            Mon Profil
          </CardTitle>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant="outline"
            size="sm"
            className="border-blue-200 text-blue-600 hover:bg-blue-50"
          >
            {isEditing ? <X className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
            {isEditing ? "Annuler" : "Modifier"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-gray-700">Nom complet</Label>
            {isEditing ? (
              <Input
                id="name"
                value={editData.name}
                onChange={(e) => setEditData({...editData, name: e.target.value})}
                className="mt-1"
              />
            ) : (
              <p className="mt-1 text-gray-900">{profileData.name}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
            {isEditing ? (
              <Input
                id="email"
                type="email"
                value={editData.email}
                onChange={(e) => setEditData({...editData, email: e.target.value})}
                className="mt-1"
              />
            ) : (
              <p className="mt-1 text-gray-900">{profileData.email}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Téléphone</Label>
            {isEditing ? (
              <Input
                id="phone"
                value={editData.phone}
                onChange={(e) => setEditData({...editData, phone: e.target.value})}
                className="mt-1"
              />
            ) : (
              <p className="mt-1 text-gray-900">{profileData.phone}</p>
            )}
          </div>

          <div>
            <Label htmlFor="dateOfBirth" className="text-sm font-medium text-gray-700">Date de naissance</Label>
            {isEditing ? (
              <Input
                id="dateOfBirth"
                type="date"
                value={editData.dateOfBirth}
                onChange={(e) => setEditData({...editData, dateOfBirth: e.target.value})}
                className="mt-1"
              />
            ) : (
              <p className="mt-1 text-gray-900">{new Date(profileData.dateOfBirth).toLocaleDateString('fr-FR')}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="address" className="text-sm font-medium text-gray-700">Adresse</Label>
            {isEditing ? (
              <Input
                id="address"
                value={editData.address}
                onChange={(e) => setEditData({...editData, address: e.target.value})}
                className="mt-1"
              />
            ) : (
              <p className="mt-1 text-gray-900">{profileData.address}</p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button onClick={handleCancel} variant="outline">
              Annuler
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4 mr-2" />
              Sauvegarder
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ClientProfile;