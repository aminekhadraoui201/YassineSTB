
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, MessageCircle, Send, Phone, Mail, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Assistance = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [feedback, setFeedback] = useState({
    subject: "",
    message: "",
    priority: "normal"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message envoyé",
      description: "Votre demande a été transmise à notre équipe support. Nous vous répondrons dans les plus brefs délais.",
    });
    setFeedback({ subject: "", message: "", priority: "normal" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <Button
          onClick={() => navigate(-1)}
          variant="outline"
          className="mb-4 border-blue-200 text-blue-600 hover:bg-blue-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Centre d'Assistance</h1>
        <p className="text-gray-600">Nous sommes là pour vous aider</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Formulaire de contact */}
        <div className="lg:col-span-2">
          <Card className="shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
              <CardTitle className="flex items-center text-xl text-gray-800">
                <MessageCircle className="w-6 h-6 mr-3 text-blue-600" />
                Envoyer un message
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="subject">Objet de votre demande</Label>
                  <Input
                    id="subject"
                    value={feedback.subject}
                    onChange={(e) => setFeedback({...feedback, subject: e.target.value})}
                    placeholder="Décrivez brièvement votre problème..."
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="priority">Priorité</Label>
                  <select
                    id="priority"
                    value={feedback.priority}
                    onChange={(e) => setFeedback({...feedback, priority: e.target.value})}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="low">Faible</option>
                    <option value="normal">Normale</option>
                    <option value="high">Élevée</option>
                    <option value="urgent">Urgente</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message">Votre message</Label>
                  <Textarea
                    id="message"
                    value={feedback.message}
                    onChange={(e) => setFeedback({...feedback, message: e.target.value})}
                    placeholder="Décrivez votre problème en détail..."
                    required
                    rows={6}
                    className="mt-1"
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  <Send className="w-4 h-4 mr-2" />
                  Envoyer le message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Informations de contact */}
        <div className="space-y-6">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
              <CardTitle className="text-lg text-gray-800">Contact Direct</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium">Téléphone</p>
                  <p className="text-sm text-gray-600">+216 71 123 456</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-gray-600">support@stb.tn</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium">Horaires</p>
                  <p className="text-sm text-gray-600">Lun-Ven: 8h-17h</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b">
              <CardTitle className="text-lg text-gray-800">Questions Fréquentes</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left h-auto p-3 hover:bg-gray-50"
                  onClick={() => navigate('/documentation')}
                >
                  <div>
                    <p className="font-medium">Comment utiliser le système?</p>
                    <p className="text-sm text-gray-600">Guide d'utilisation complet</p>
                  </div>
                </Button>
                <div className="border-t pt-3">
                  <p className="text-sm text-gray-600">
                    Pour plus d'informations, consultez notre documentation complète.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Assistance;