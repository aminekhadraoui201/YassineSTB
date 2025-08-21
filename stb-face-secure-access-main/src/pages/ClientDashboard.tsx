import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  LogOut, 
  Eye, 
  EyeOff, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft,
  Calendar,
  MapPin,
  Send,
  Receipt,
  Building,
  Settings,
  HelpCircle,
  BookOpen
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import TransactionDetailsDialog from "@/components/TransactionDetailsDialog";
import TransactionDialog from "@/components/TransactionDialog";

const ClientDashboard = () => {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [clientData, setClientData] = useState({
    name: "",
    accountNumber: "",
    balance: "",
    lastLogin: "",
    status: "",
    _id: "",
    email :"",
    tel:"",
    address:"",
    birthDate:""



    // Ajout de l'ID pour les transactions
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [transactions, setTransactions] = useState([]); // État pour les transactions

  const currentBalance = clientData.balance ? parseFloat(clientData.balance.replace(" TND", "").replace(",", ".")) : 0;

  useEffect(() => {
    const fetchUserProfileAndTransactions = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Aucun token trouvé, veuillez vous connecter.");
        navigate("/client-auth");
        return;
      }

      try {
        // Récupérer le profil utilisateur
        const profileResponse = await fetch("http://localhost:5000/api/users/profile", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (profileResponse.ok) {
          const data = await profileResponse.json();
          setClientData({
            name: `${data.nom} ${data.prenom}`,
            accountNumber: `STB-001-${data._id.slice(-8)}`,
            balance: `${data.solde.toFixed(2)} TND`,
            lastLogin: new Date().toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" }),
            status: data.status,
            _id: data._id ,
            email :`${data.email}`,
    tel:`${data.tel}`,
    address:`${data.adresse}`,
    birthDate:`${data.dateNaissance}`

          });
        } else {
          setError("Impossible de récupérer le profil.");
          navigate("/client-auth");
          return;
        }
const idtran =sessionStorage.getItem("user");

        // Récupérer les transactions de l'utilisateur
        const transactionsResponse = await fetch(`http://localhost:5000/api/transactions/my-transactions/${idtran}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (transactionsResponse.ok) {
          const transactionsData = await transactionsResponse.json();
          setTransactions(transactionsData);
        } else {
          setError("Impossible de récupérer les transactions.");
        }
      } catch (err) {
        setError("Erreur serveur.");
        navigate("/client-auth");
      } finally {
        setLoading(false);
      }
    };


    fetchUserProfileAndTransactions();
  }, [navigate]);
   const handleInputChange = (e) => {
    setClientData({ ...clientData, [e.target.name]: e.target.value });
  };

const handleUpdateUser = async () => {
  try {
    const token = localStorage.getItem("token");
   // Créer un objet avec les données du formulaire
    const updatedData = {
      nom: clientData.name,
      email: clientData.email,
      tel: clientData.tel,
      birthDate: clientData.birthDate,
      address: clientData.address,
    };
  console.log(JSON.stringify(updatedData));
    const res = await fetch("http://localhost:5000/api/users/profile", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
       body: JSON.stringify({
        nom: clientData.name,
        dateNaissance: clientData.birthDate,
        email: clientData.email,
        tel: clientData.tel,
      }), // Conversion de l'objet en JSON
    });

    const data = await res.json();

    if (res.ok) {
      alert("Profil mis à jour ✅");
      setClientData({ ...clientData, ...data }); // Mettre à jour avec les données renvoyées par le serveur
    } else {
      alert(`Erreur lors de la mise à jour ❌: ${data.error || "Erreur inconnue"}`);
    }
  } catch (err) {
    console.error("Erreur lors de la mise à jour du profil:", err);
    alert("Erreur lors de la mise à jour ❌");
  }
};
  const renderContent = () => {
    if (loading) return <div className="text-center">Chargement...</div>;
    if (error) return <div className="text-center text-red-600">{error}</div>;

    switch (activeTab) {
     case "profile":
  return (
    <div className="max-w-full">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-xl text-gray-800">Mon Profil</CardTitle>
          <Button
            variant="outline"
            onClick={() => setActiveTab("dashboard")}
            className="mt-2"
          >
            Retour
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nom compet</label>
              <input
                type="text"
                name="name"
                value={clientData.name}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={clientData.email || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Téléphone</label>
              <input
                type="tel"
                name="phone"
                value={clientData.tel || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Date de naissance</label>
              <input
                type="date"
                name="birthDate"
                value={clientData.birthDate || "1985-03-15"}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Adresse</label>
              <input
                type="text"
                name="address"
                value={clientData.address || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-4">
            <Button
              variant="outline"
              onClick={() => setActiveTab("dashboard")}
            >
              Annuler
            </Button>
            <Button
              onClick={handleUpdateUser}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Sauvegarder
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
      case "dashboard":
      default:
        return (
          <div className="max-w-full">
            {/* Account Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Balance Card */}
              <Card className="lg:col-span-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-white">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="w-6 h-6" />
                      <span className="text-xl">Solde du Compte</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowBalance(!showBalance)}
                      className="text-white hover:bg-white/20"
                    >
                      {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <p className="text-blue-100 text-sm mb-2">Compte courant</p>
                      <p className="text-4xl font-bold text-white mb-2">
                        {showBalance ? clientData.balance : "••••••"}
                      </p>
                      <p className="text-blue-100 text-sm">
                        N° compte : {clientData.accountNumber}
                      </p>
                    </div>
                    <div className="flex space-x-3">
                       <TransactionDialog 
                        currentBalance={currentBalance}
                        trigger={
                          <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">
                            <Send className="w-4 h-4 mr-2" />
                            Virement
                          </Button>
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <CardTitle className="text-lg text-gray-800">Actions Rapides</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-6">
                  <TransactionDialog 
                    currentBalance={currentBalance}
                    trigger={
                      <Button variant="outline" className="w-full justify-start hover:bg-blue-50 border-blue-200">
                        <ArrowUpRight className="w-4 h-4 mr-3 text-blue-600" />
                        <span>Faire un virement</span>
                      </Button>
                    }
                  />
                  <Button 
                    variant="outline" 
                    className="w-full justify-start hover:bg-purple-50 border-purple-200"
                    onClick={() => navigate('/assistance')}
                  >
                    <HelpCircle className="w-4 h-4 mr-3 text-purple-600" />
                    <span>Assistance</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start hover:bg-orange-50 border-orange-200"
                    onClick={() => navigate('/documentation')}
                  >
                    <BookOpen className="w-4 h-4 mr-3 text-orange-600" />
                    <span>Documentation</span>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card className="shadow-xl border-0 w-full max-w-none">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-gray-800">Dernières Transactions</CardTitle>
                  <Button variant="outline" size="sm" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                    Voir tout
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0 w-full max-w-none">
                <div className="w-full overflow-x-auto">
                  <div className="min-w-full">
                    {transactions.map((transaction, index) => (
                      <div key={transaction._id} className={`border-b border-gray-100 last:border-b-0 w-full ${index === transactions.length - 1 ? '' : 'border-b'}`}>
                        <TransactionDetailsDialog transaction={transaction} />
                      </div>
                    ))}
                  </div>
                </div>
                {transactions.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <Building className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Aucune transaction récente</p>
                    <p>Vos prochaines transactions apparaîtront ici</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 w-full max-w-none">
      {/* Header */}
      <div className="mb-8 w-full max-w-none">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
              <AvatarImage src="/stb-logo.png" />
              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xl font-bold">
                {clientData.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Bienvenue, {clientData.name}
              </h1>
              <p className="text-gray-600">
                Dernière connexion : {clientData.lastLogin}
              </p>
              <Badge className="bg-green-100 text-green-800 border-green-200 mt-2">
                {clientData.status}
              </Badge>
            </div>
          </div>
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
            className="border-red-200 text-red-600 hover:bg-red-50 shadow-sm"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </Button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-6">
          <Button
            onClick={() => setActiveTab("dashboard")}
            variant={activeTab === "dashboard" ? "default" : "outline"}
            className="flex items-center space-x-2"
          >
            <Building className="w-4 h-4" />
            <span>Tableau de bord</span>
          </Button>
          <Button
            onClick={() => setActiveTab("profile")}
            variant={activeTab === "profile" ? "default" : "outline"}
            className="flex items-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>Mon Profil</span>
          </Button>
        </div>
      </div>

      <div className="w-full max-w-none">
        {renderContent()}
      </div>
    </div>
  );
};

export default ClientDashboard;