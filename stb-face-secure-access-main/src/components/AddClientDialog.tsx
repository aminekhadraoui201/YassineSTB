
// import { useState } from "react";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { UserPlus } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// const AddClientDialog = () => {
//   const { toast } = useToast();
//   const [open, setOpen] = useState(false);
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     cin: "",
//     address: "",
//     city: "",
//     initialBalance: ""
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     toast({
//       title: "Client ajouté avec succès",
//       description: `Le compte de ${formData.firstName} ${formData.lastName} a été créé`,
//     });
    
//     setOpen(false);
//     setFormData({
//       firstName: "",
//       lastName: "",
//       email: "",
//       phone: "",
//       cin: "",
//       address: "",
//       city: "",
//       initialBalance: ""
//     });
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button className="bg-blue-600 hover:bg-blue-700">
//           <UserPlus className="w-4 h-4 mr-2" />
//           Nouveau Client
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Ajouter un nouveau client</DialogTitle>
//         </DialogHeader>
        
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label htmlFor="firstName">Prénom *</Label>
//               <Input
//                 id="firstName"
//                 value={formData.firstName}
//                 onChange={(e) => setFormData({...formData, firstName: e.target.value})}
//                 required
//               />
//             </div>
//             <div>
//               <Label htmlFor="lastName">Nom *</Label>
//               <Input
//                 id="lastName"
//                 value={formData.lastName}
//                 onChange={(e) => setFormData({...formData, lastName: e.target.value})}
//                 required
//               />
//             </div>
//           </div>

//           <div>
//             <Label htmlFor="email">Email *</Label>
//             <Input
//               id="email"
//               type="email"
//               value={formData.email}
//               onChange={(e) => setFormData({...formData, email: e.target.value})}
//               required
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label htmlFor="phone">Téléphone *</Label>
//               <Input
//                 id="phone"
//                 value={formData.phone}
//                 onChange={(e) => setFormData({...formData, phone: e.target.value})}
//                 placeholder="+216 98 123 456"
//                 required
//               />
//             </div>
//             <div>
//               <Label htmlFor="cin">CIN *</Label>
//               <Input
//                 id="cin"
//                 value={formData.cin}
//                 onChange={(e) => setFormData({...formData, cin: e.target.value})}
//                 placeholder="12345678"
//                 required
//               />
//             </div>
//           </div>

//           <div>
//             <Label htmlFor="address">Adresse *</Label>
//             <Input
//               id="address"
//               value={formData.address}
//               onChange={(e) => setFormData({...formData, address: e.target.value})}
//               required
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label htmlFor="city">Ville *</Label>
//               <Select onValueChange={(value) => setFormData({...formData, city: value})}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Sélectionner" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="tunis">Tunis</SelectItem>
//                   <SelectItem value="sfax">Sfax</SelectItem>
//                   <SelectItem value="sousse">Sousse</SelectItem>
//                   <SelectItem value="ariana">Ariana</SelectItem>
//                   <SelectItem value="gabes">Gabès</SelectItem>
//                   <SelectItem value="bizerte">Bizerte</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div>
//               <Label htmlFor="initialBalance">Solde initial (TND)</Label>
//               <Input
//                 id="initialBalance"
//                 type="number"
//                 step="0.01"
//                 value={formData.initialBalance}
//                 onChange={(e) => setFormData({...formData, initialBalance: e.target.value})}
//                 placeholder="0.00"
//               />
//             </div>
//           </div>

//           <div className="flex justify-end space-x-2 pt-4">
//             <Button type="button" variant="outline" onClick={() => setOpen(false)}>
//               Annuler
//             </Button>
//             <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
//               Créer le compte
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default AddClientDialog;
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { register } from '@/api';

const AddClientDialog = () => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    tel: '',
    cin: '',
    dateNaissance: '',
    adresse: '',
    ville: '',
    codePostale: '',
    role: 'client',
    solde: '0',
    imageCin: null as File | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'imageCin' && value) {
          data.append(key, value);
        } else if (value) {
          data.append(key, value.toString());
        }
      });

      await register(data);
      toast({
        title: 'Succès',
        description: 'Client ajouté avec succès',
      });
      setOpen(false);
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        motDePasse: '',
        tel: '',
        cin: '',
        dateNaissance: '',
        adresse: '',
        ville: '',
        codePostale: '',
        role: 'client',
        solde: '0',
        imageCin: null,
      });
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.response?.data?.error || 'Erreur lors de l\'ajout du client',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700">Ajouter un client</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Ajouter un nouveau client</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="prenom">Prénom *</Label>
              <Input
                id="prenom"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="nom">Nom *</Label>
              <Input
                id="nom"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div>
            <Label htmlFor="motDePasse">Mot de passe *</Label>
            <Input
              id="motDePasse"
              type="password"
              value={formData.motDePasse}
              onChange={(e) => setFormData({ ...formData, motDePasse: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="tel">Téléphone *</Label>
              <Input
                id="tel"
                value={formData.tel}
                onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="cin">CIN *</Label>
              <Input
                id="cin"
                value={formData.cin}
                onChange={(e) => setFormData({ ...formData, cin: e.target.value })}
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="dateNaissance">Date de naissance *</Label>
            <Input
              id="dateNaissance"
              type="date"
              value={formData.dateNaissance}
              onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })}
              required
            />
          </div>
          <div>
            <Label htmlFor="adresse">Adresse *</Label>
            <Input
              id="adresse"
              value={formData.adresse}
              onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="ville">Ville *</Label>
              <Select onValueChange={(value) => setFormData({ ...formData, ville: value })}>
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
              <Label htmlFor="codePostale">Code postal *</Label>
              <Input
                id="codePostale"
                value={formData.codePostale}
                onChange={(e) => setFormData({ ...formData, codePostale: e.target.value })}
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="imageCin">Photo CIN *</Label>
            <Input
              id="imageCin"
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, imageCin: e.target.files?.[0] || null })}
              required
            />
          </div>
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
            Ajouter
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddClientDialog;