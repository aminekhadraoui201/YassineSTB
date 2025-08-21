
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserTable } from "@/components/UserTable";
import { AddUserDialog } from "@/components/AddUserDialog";
import { Search, UserPlus, Download, Filter } from "lucide-react";
import { useState } from "react";

const UsersManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-stb-gray">
        <AppSidebar />
        <main className="flex-1 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <SidebarTrigger className="text-stb-blue hover:bg-stb-blue hover:text-white transition-colors" />
              <div>
                <h1 className="text-3xl font-bold text-stb-gray-dark">
                  Gestion des Utilisateurs
                </h1>
                <p className="text-gray-600 mt-1">
                  Administration des employés et clients du système
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                className="border-stb-blue text-stb-blue hover:bg-stb-blue hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </Button>
              <Button 
                onClick={() => setShowAddDialog(true)}
                className="bg-stb-blue hover:bg-stb-blue-dark"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Nouvel Utilisateur
              </Button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Total Utilisateurs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">2,847</div>
                <Badge className="mt-2 bg-blue-100 text-blue-800">+12 ce mois</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Employés Actifs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">234</div>
                <Badge className="mt-2 bg-green-100 text-green-800">+3 ce mois</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-orange-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Clients VIP</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">145</div>
                <Badge className="mt-2 bg-orange-100 text-orange-800">+8 ce mois</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-red-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Comptes Suspendus</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-stb-gray-dark">12</div>
                <Badge variant="destructive" className="mt-2">-2 ce mois</Badge>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Rechercher par nom, email ou ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="border-stb-blue text-stb-blue">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtres
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <UserTable searchTerm={searchTerm} />

          {/* Add User Dialog */}
          <AddUserDialog 
            open={showAddDialog} 
            onOpenChange={setShowAddDialog} 
          />
        </main>
      </div>
    </SidebarProvider>
  );
};

export default UsersManagement;
