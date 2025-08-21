
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownLeft, Calendar } from "lucide-react";

interface Transaction {
  id: string;
  type: "credit" | "debit";
  montant: number | undefined; 
  description: string;
  date: string;
  time: string;
  status: string;
  receiver: string;
  clientAccount: string;
}

interface TransactionDetailsDialogProps {
  transaction: Transaction;
}

const TransactionDetailsDialog = ({ transaction }: TransactionDetailsDialogProps) => {
  // Fallback for missing amount
  const displayAmount = transaction.montant !== undefined ? transaction.montant.toFixed(2) : "";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer transition-colors w-full">
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
              transaction.type === "credit" 
                ? "bg-green-100" 
                : "bg-red-100"
            }`}>
              {transaction.type === "credit" ? (
                <ArrowDownLeft className="w-5 h-5 text-green-600" />
              ) : (
                <ArrowUpRight className="w-5 h-5 text-red-600" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate text-left">
                {transaction.type || "Sans description"}
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{transaction.date || ""}</span>
                </div>
                <span>{transaction.time || ""}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 flex-shrink-0">
            <div className="text-right">
              <p className={`font-bold text-lg ${
                transaction.type === "credit" 
                  ? "text-green-600" 
                  : "text-red-600"
              }`}>
                {transaction.montant !== undefined 
                  ? `${transaction.type === "credit" ? "+" : "-"}${displayAmount} TND`
                  : "Montant inconnu"}
              </p>
              <Badge 
                variant={transaction.status === "completed" ? "default" : "secondary"}
                className={transaction.status === "completed" 
                  ? "bg-green-100 text-green-800 border-green-200 text-xs"
                  : "bg-green-100 text-green-800 border-green-200 text-xs"}
              >
                {transaction.status === "completed" ? "Terminé" : "Terminé"}
              </Badge>
            </div>
          </div>
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Détails de la Transaction</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">ID Transaction:</span>
            <span className="font-mono text-sm">{transaction.id || "N/A"}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Type:</span>
            <Badge variant={transaction.type === "credit" ? "default" : "destructive"}>
              {transaction.type === "credit" ? "Crédit" : "Débit"}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Montant:</span>
            <span className={`font-bold ${
              transaction.type === "credit" ? "text-green-600" : "text-red-600"
            }`}>
              {transaction.montant !== undefined 
                ? `${transaction.type === "credit" ? "+" : "-"}${displayAmount} TND`
                : "Montant inconnu"}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Description:</span>
            <span className="text-right max-w-48">{transaction.type || "Sans description"}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Client:</span>
            <span className="text-right max-w-48">{transaction.receiver?.nom || "Inconnu"}</span>
          </div>
          
        
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Date:</span>
            <span>{transaction.date}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Statut:</span>
            <Badge variant={transaction.status === "completed" ? "default" : "secondary"}
                   className={transaction.status === "completed" 
                     ? "bg-green-100 text-green-800 border-green-200"
                     : "bg-green-100 text-green-800 border-green-200"}
            >
              {transaction.status === "completed" ? "Terminé" : "Terminé"}
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionDetailsDialog;
