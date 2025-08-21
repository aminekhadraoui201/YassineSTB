
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Edit, Trash2, Eye, Shield, User } from "lucide-react";
import { useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "employee" | "client" | "admin" | "vip";
  status: "active" | "inactive" | "suspended";
  lastAccess: string;
  accessLevel: string;
  avatar?: string;
}

const mockUsers: User[] = [
  {
    id: "EMP001",
    name: "Marie Dubois",
    email: "marie.dubois@stb.tn",
    role: "employee",
    status: "active",
    lastAccess: "Il y a 2 heures",
    accessLevel: "Niveau 3",
    avatar: "/placeholder.svg"
  },
  {
    id: "CLI002",
    name: "Ahmed Ben Ali",
    email: "ahmed.benali@email.com",
    role: "vip",
    status: "active",
    lastAccess: "Il y a 1 jour",
    accessLevel: "VIP",
    avatar: "/placeholder.svg"
  },
  {
    id: "EMP003",
    name: "Sophie Martin",
    email: "sophie.martin@stb.tn",
    role: "admin",
    status: "active",
    lastAccess: "Il y a 30 min",
    accessLevel: "Admin",
    avatar: "/placeholder.svg"
  },
  {
    id: "CLI004",
    name: "Jean Leclerc",
    email: "jean.leclerc@email.com",
    role: "client",
    status: "inactive",
    lastAccess: "Il y a 5 jours",
    accessLevel: "Standard",
    avatar: "/placeholder.svg"
  },
  {
    id: "EMP005",
    name: "Fatma Trabelsi",
    email: "fatma.trabelsi@stb.tn",
    role: "employee",
    status: "suspended",
    lastAccess: "Il y a 2 semaines",
    accessLevel: "Niveau 2",
    avatar: "/placeholder.svg"
  }
];

interface UserTableProps {
  searchTerm: string;
}

const getRoleIcon = (role: string) => {
  switch (role) {
    case "admin":
      return <Shield className="w-4 h-4" />;
    case "employee":
      return <User className="w-4 h-4" />;
    case "vip":
      return <Star className="w-4 h-4" />;
    default:
      return <User className="w-4 h-4" />;
  }
};

const getRoleBadge = (role: string) => {
  const variants = {
    admin: "bg-purple-100 text-purple-800",
    employee: "bg-blue-100 text-blue-800", 
    vip: "bg-yellow-100 text-yellow-800",
    client: "bg-gray-100 text-gray-800"
  };
  
  return (
    <Badge className={variants[role as keyof typeof variants]}>
      {role.toUpperCase()}
    </Badge>
  );
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge className="bg-green-100 text-green-800">Actif</Badge>;
    case "inactive":
      return <Badge variant="secondary">Inactif</Badge>;
    case "suspended":
      return <Badge variant="destructive">Suspendu</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

function Star({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export function UserTable({ searchTerm }: UserTableProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-stb-gray-dark flex items-center justify-between">
          <span>Liste des Utilisateurs ({filteredUsers.length})</span>
          {selectedUsers.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                {selectedUsers.length} sélectionné(s)
              </span>
              <Button variant="outline" size="sm">
                Actions groupées
              </Button>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Utilisateur</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Rôle</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Statut</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Niveau d'accès</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Dernier accès</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-stb-blue text-white text-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-stb-gray-dark">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                        <div className="text-xs text-gray-400">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      {getRoleIcon(user.role)}
                      {getRoleBadge(user.role)}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {getStatusBadge(user.status)}
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant="outline" className="border-stb-blue text-stb-blue">
                      {user.accessLevel}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    {user.lastAccess}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="text-stb-blue hover:bg-stb-blue hover:text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-100">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredUsers.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun utilisateur trouvé pour "{searchTerm}"
          </div>
        )}
      </CardContent>
    </Card>
  );
}
