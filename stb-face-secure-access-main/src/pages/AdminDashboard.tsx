import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Users, 
  Search, 
  LogOut, 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  CreditCard,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  DollarSign
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import AddClientDialog from "@/components/AddClientDialog";
import ClientDetailsDialog from "@/components/ClientDetailsDialog";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [transactionSearchTerm, setTransactionSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterDate, setFilterDate] = useState("today");
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(true);
  const [errorUsers, setErrorUsers] = useState(null);
  const [errorTransactions, setErrorTransactions] = useState(null);

  // Fetch users from API with Bearer token
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoadingUsers(true);
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("Aucun jeton d'authentification trouvé");
        }

        const response = await fetch("http://localhost:5000/api/users", {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Authentification requise");
          }
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setErrorUsers(err.message);
        toast({
          title: "Erreur",
          description: err.message === "Authentification requise" 
            ? "Veuillez vous connecter pour accéder aux données des clients."
            : "Impossible de charger les données des clients.",
          variant: "destructive",
        });
      } finally {
        setIsLoadingUsers(false);
      }
    };

    fetchUsers();
  }, [toast]);

  // Fetch transactions from API with Bearer token
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setIsLoadingTransactions(true);
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("Aucun jeton d'authentification trouvé");
        }

        const response = await fetch("http://localhost:5000/api/transactions", {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Authentification requise");
          }
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json(); 
        // Transform API response to match frontend expected format
        const transformedTransactions = data.map(transaction => ({
          id: transaction._id,
          date: new Date(transaction.date).toISOString().split('T')[0],
          time: new Date(transaction.date).toTimeString().split(' ')[0].slice(0, 5),
          type: transaction.type === "depot" || (transaction.type === "virement" && transaction.receiver) ? "credit" : "debit",
          amount: transaction.montant,
          client: transaction.sender ? `${transaction.sender.nom} ${transaction.sender.prenom}` : "Inconnu",
          clientAccount: transaction.sender ? `STB-001-${transaction.sender._id.slice(-9)}` : "Inconnu",
          description: transaction.type === "virement" 
            ? `Virement ${transaction.receiver ? `vers ${transaction.receiver.nom} ${transaction.receiver.prenom}` : "inconnu"}`
            : transaction.type === "depot" 
            ? "Dépôt" 
            : "Retrait",
          status: transaction.status || "completed"
        }));
        setTransactions(transformedTransactions);
      } catch (err) {
        setErrorTransactions(err.message);
        toast({
          title: "Erreur",
          description: err.message === "Authentification requise" 
            ? "Veuillez vous connecter pour accéder aux données des transactions."
            : "Impossible de charger les données des transactions.",
          variant: "destructive",
        });
      } finally {
        setIsLoadingTransactions(false);
      }
    };

    fetchTransactions();
  }, [toast]);

  const filteredUsers = users.filter(user =>
    user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.cin.includes(searchTerm)
  );

  // Filtrage des transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.client.toLowerCase().includes(transactionSearchTerm.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(transactionSearchTerm.toLowerCase()) ||
                         transaction.description.toLowerCase().includes(transactionSearchTerm.toLowerCase());
    
    const matchesType = filterType === "all" || transaction.type === filterType;
    
    const today = new Date().toISOString().split('T')[0];
    const matchesDate = filterDate === "all" || 
                       (filterDate === "today" && transaction.date === today) ||
                       (filterDate === "yesterday" && transaction.date === new Date(Date.now() - 86400000).toISOString().split('T')[0]);
    
    return matchesSearch && matchesType && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Actif</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">En attente</Badge>;
      case "suspended":
        return <Badge variant="destructive">Suspendu</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Calcul des statistiques clients
  const clientStats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === "active").length,
    pendingUsers: users.filter(u => u.status === "pending").length,
    totalBalance: users.reduce((sum, user) => {
      if (typeof user.balance === "string" && user.balance) {
        const balance = parseFloat(user.balance.replace(/[^\d.,]/g, '').replace(',', '.'));
        return sum + (isNaN(balance) ? 0 : balance);
      }
      return sum;
    }, 0)
  };

  // Calcul des statistiques transactions
  const todayTransactions = transactions.filter(t => t.date === new Date().toISOString().split('T')[0]);
  const totalCredits = todayTransactions.filter(t => t.type === "credit").reduce((sum, t) => sum + t.amount, 0);
  const totalDebits = todayTransactions.filter(t => t.type === "debit").reduce((sum, t) => sum + t.amount, 0);

  const generateReport = () => {
    try {
      const doc = new jsPDF();
      
      // Apply autoTable to jsPDF
      autoTable(doc, {
        head: [['ID Transaction', 'Date/Heure', 'Client', 'Type', 'Montant', 'Description', 'Statut']],
        body: filteredTransactions.map(transaction => [
          `TXN-${transaction.id}`,
          `${transaction.date} ${transaction.time}`,
          transaction.client,
          transaction.type === "credit" ? "Crédit" : "Débit",
          `${transaction.type === "credit" ? "+" : "-"}${transaction.amount.toFixed(2)} TND`,
          transaction.description,
          transaction.status === "completed" ? "Terminé" : "En attente"
        ]),
        startY: 54,
        theme: 'striped',
        headStyles: { fillColor: [59, 130, 246], textColor: [255, 255, 255] },
        styles: { fontSize: 10 },
        columnStyles: {
          0: { cellWidth: 30 },
          1: { cellWidth: 30 },
          2: { cellWidth: 40 },
          3: { cellWidth: 20 },
          4: { cellWidth: 25 },
          5: { cellWidth: 35 },
          6: { cellWidth: 20 }
        },
        didDrawPage: () => {
          // Add title and metadata
          doc.setFontSize(18);
          doc.text("Rapport des Transactions - STB", 14, 20);
          doc.setFontSize(12);
          doc.text(`Généré le: ${new Date().toLocaleDateString('fr-FR')} ${new Date().toLocaleTimeString('fr-FR')}`, 14, 30);
          doc.text(`Filtre Type: ${filterType === "all" ? "Tous" : filterType === "credit" ? "Crédits" : "Débits"}`, 14, 38);
          doc.text(`Filtre Date: ${filterDate === "today" ? "Aujourd'hui" : filterDate === "yesterday" ? "Hier" : "Toutes"}`, 14, 46);
        }
      });

      // Save the PDF
      doc.save(`rapport_transactions_${new Date().toISOString().split('T')[0]}.pdf`);
      
      toast({
        title: "Rapport généré",
        description: "Le rapport PDF des transactions a été généré et téléchargé.",
      });
    } catch (err) {
      toast({
        title: "Erreur",
        description: "Impossible de générer le rapport PDF.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Administration STB
              </h1>
              <p className="text-gray-600">
                Tableau de bord de gestion
              </p>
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

        <Tabs defaultValue="clients" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="clients">Gestion des Clients</TabsTrigger>
            <TabsTrigger value="transactions">Gestion des Transactions</TabsTrigger>
          </TabsList>

          <TabsContent value="clients">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm font-medium">Total Clients</p>
                      <p className="text-3xl font-bold">{clientStats.totalUsers}</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-200" />
                  </div>
                  <div className="mt-4 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span className="text-sm text-blue-100">+2 ce mois</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm font-medium">Comptes Actifs</p>
                      <p className="text-3xl font-bold">{clientStats.activeUsers}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-200" />
                  </div>
                  <div className="mt-4">
                    <span className="text-sm text-green-100">Opérationnels</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-100 text-sm font-medium">En Attente</p>
                      <p className="text-3xl font-bold">{clientStats.pendingUsers}</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-yellow-200" />
                  </div>
                  <div className="mt-4">
                    <span className="text-sm text-yellow-100">Validation requise</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm font-medium">Total Dépôts</p>
                      <p className="text-2xl font-bold">{clientStats.totalBalance.toLocaleString('fr-TN')} TND</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-purple-200" />
                  </div>
                  <div className="mt-4">
                    <span className="text-sm text-purple-100">Soldes cumulés</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-3 text-xl">
                    <Users className="w-6 h-6 text-blue-600" />
                    <span>Liste des Clients</span>
                  </CardTitle>
                  <AddClientDialog />
                </div>
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Rechercher par nom, email ou CIN..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 h-12 border-gray-200 focus:border-blue-500"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {isLoadingUsers ? (
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-lg font-medium">Chargement des clients...</p>
                  </div>
                ) : errorUsers ? (
                  <div className="text-center py-12 text-red-500">
                    <p className="text-lg font-medium">Erreur: {errorUsers}</p>
                    <p>Impossible de charger les clients. Veuillez vérifier votre connexion ou vos identifiants.</p>
                  </div>
                ) : filteredUsers.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Aucun client trouvé</p>
                    <p>Essayez de modifier votre recherche "{searchTerm}"</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filteredUsers.map((user, index) => (
                      <div key={user.id} className={`flex items-center justify-between p-6 hover:bg-gray-50 transition-colors border-b border-gray-100 ${index === filteredUsers.length - 1 ? 'border-b-0' : ''}`}>
                        <div className="flex items-center space-x-4">
                          {/* <Avatar className="h-12 w-12 border-2 border-gray-200">
                            <AvatarImage src="/placeholder.svg" />
                            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold">
                              {user.nom.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar> */}
                          <div>
                            <div className="font-semibold text-gray-800 text-lg">{user.nom}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                            <div className="text-xs text-gray-400 mt-1">
                              CIN: {user.cin} • ID: {user.id}
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right flex items-center space-x-6">
                          <div>
                            <div className="font-bold text-gray-800 text-lg">{user.solde || "0.00 "} TND</div>
                            <div className="text-sm text-gray-500">Créé le {user.createdAt}</div>
                            <div className="mt-2">{getStatusBadge(user.status)}</div>
                          </div>
                          
                          <div className="flex space-x-2">
                            <ClientDetailsDialog user={user} />
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-blue-600 border-blue-200 hover:bg-blue-50"
                            >
                              Modifier
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Transactions Aujourd'hui</p>
                      <p className="text-2xl font-bold text-gray-900">{todayTransactions.length}</p>
                    </div>
                    <CreditCard className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Crédits Totaux</p>
                      <p className="text-2xl font-bold text-green-600">{totalCredits.toFixed(2)} TND</p>
                    </div>
                    <ArrowDownLeft className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Débits Totaux</p>
                      <p className="text-2xl font-bold text-red-600">{totalDebits.toFixed(2)} TND</p>
                    </div>
                    <ArrowUpRight className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Volume Net</p>
                      <p className="text-2xl font-bold text-blue-600">{(totalCredits - totalDebits).toFixed(2)} TND</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-lg border-0 mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Filter className="w-5 h-5 mr-2 text-blue-600" />
                    Filtres et Recherche
                  </CardTitle>
                  <Button onClick={generateReport} className="bg-green-600 hover:bg-green-700">
                    <Download className="w-4 h-4 mr-2" />
                    Générer Rapport PDF
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Rechercher par client, ID ou description..."
                      value={transactionSearchTerm}
                      onChange={(e) => setTransactionSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="all">Tous les types</option>
                    <option value="credit">Crédits uniquement</option>
                    <option value="debit">Débits uniquement</option>
                  </select>

                  <select
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="today">Aujourd'hui</option>
                    <option value="yesterday">Hier</option>
                    <option value="all">Toutes les dates</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle>
                  Transactions ({filteredTransactions.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {isLoadingTransactions ? (
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-lg font-medium">Chargement des transactions...</p>
                  </div>
                ) : errorTransactions ? (
                  <div className="text-center py-12 text-red-500">
                    <p className="text-lg font-medium">Erreur: {errorTransactions}</p>
                    <p>Impossible de charger les transactions. Veuillez vérifier votre connexion ou vos identifiants.</p>
                  </div>
                ) : filteredTransactions.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Aucune transaction trouvée</p>
                    <p>Essayez de modifier votre recherche ou vos filtres</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID Transaction</TableHead>
                        <TableHead>Date/Heure</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Montant</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Statut</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTransactions.map((transaction) => (
                        <TableRow key={transaction.id} className="hover:bg-gray-50">
                          <TableCell className="font-mono text-sm">TXN{transaction.id}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <div>
                                <p className="text-sm font-medium">{transaction.date}</p>
                                <p className="text-xs text-gray-500">{transaction.time}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{transaction.client}</p>
                              <p className="text-xs text-gray-500">{transaction.clientAccount}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {transaction.type === "credit" ? (
                                <ArrowDownLeft className="w-4 h-4 text-green-600" />
                              ) : (
                                <ArrowUpRight className="w-4 h-4 text-red-600" />
                              )}
                              <span className={transaction.type === "credit" ? "text-green-600" : "text-red-600"}>
                                {transaction.type === "credit" ? "Crédit" : "Débit"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className={`font-semibold ${
                              transaction.type === "credit" ? "text-green-600" : "text-red-600"
                            }`}>
                              {transaction.type === "credit" ? "+" : "-"}{transaction.amount.toFixed(2)} TND
                            </span>
                          </TableCell>
                          <TableCell>{transaction.description}</TableCell>
                          <TableCell>
                            <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                              {transaction.status === "completed" ? "Terminé" : "En attente"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
