import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, MapPin, GraduationCap, FileText, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Profile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profil mis à jour",
      description: "Vos informations ont été sauvegardées avec succès.",
    });
  };

  const handleFileUpload = () => {
    toast({
      title: "Document téléchargé",
      description: "Votre document a été ajouté avec succès.",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-sky-500">
            Mon Profil
          </h1>

          <Button 
            onClick={() => setIsEditing(!isEditing)}
            className={`${isEditing 
              ? "bg-gray-800 hover:bg-gray-700 text-white border border-orange-500" 
              : "bg-orange-500 hover:bg-orange-600 text-white"
            } transition-all duration-300 px-4 sm:px-6 py-2 font-semibold w-full sm:w-auto`}
          >
            {isEditing ? "Annuler" : "Modifier"}
          </Button>
        </div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-2 bg-gray-900 border border-gray-700 rounded-lg p-2 h-auto mb-4">
            <TabsTrigger 
              value="personal" 
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300 hover:text-white transition-all text-xs sm:text-sm leading-tight whitespace-normal text-center w-full break-words min-h-[48px] px-2 py-2"
            >
              Informations personnelles
            </TabsTrigger>
            <TabsTrigger 
              value="academic" 
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300 hover:text-white transition-all text-xs sm:text-sm leading-tight whitespace-normal text-center w-full break-words min-h-[48px] px-2 py-2"
            >
              Parcours académique
            </TabsTrigger>
            <TabsTrigger 
              value="documents" 
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300 hover:text-white transition-all text-xs sm:text-sm leading-tight whitespace-normal text-center w-full break-words min-h-[48px] px-2 py-2"
            >
              Documents
            </TabsTrigger>
            <TabsTrigger 
              value="preferences" 
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300 hover:text-white transition-all text-xs sm:text-sm leading-tight whitespace-normal text-center w-full break-words min-h-[48px] px-2 py-2"
            >
              Préférences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <Card className="bg-gray-900 border-gray-700 shadow-2xl">
              <CardHeader className="border-b border-gray-700">
                <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                  <User className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
                  Informations personnelles
                </CardTitle>
                <CardDescription className="text-sky-400 text-sm sm:text-base">
                  Gérez vos informations de base
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="firstName" className="text-sky-400 text-sm font-medium">Prénom</Label>
                    <Input 
                      id="firstName" 
                      defaultValue="Jean" 
                      disabled={!isEditing}
                      className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="lastName" className="text-sky-400 text-sm font-medium">Nom</Label>
                    <Input 
                      id="lastName" 
                      defaultValue="Dupont" 
                      disabled={!isEditing}
                      className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-sky-400 text-sm font-medium">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    defaultValue="jean.dupont@email.com" 
                    disabled={!isEditing}
                    className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-sky-400 text-sm font-medium">Téléphone</Label>
                    <Input 
                      id="phone" 
                      defaultValue="0123456789" 
                      disabled={!isEditing}
                      className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="birthDate" className="text-sky-400 text-sm font-medium">Date de naissance</Label>
                    <Input 
                      id="birthDate" 
                      type="date" 
                      defaultValue="2005-03-15" 
                      disabled={!isEditing}
                      className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="address" className="text-sky-400 text-sm font-medium">Adresse</Label>
                  <Textarea 
                    id="address" 
                    defaultValue="123 Rue de la République, 75001 Paris" 
                    disabled={!isEditing}
                    className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500 resize-none"
                    rows={3}
                  />
                </div>

                {isEditing && (
                  <Button onClick={handleSave} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 transition-all duration-300">
                    Sauvegarder les modifications
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="academic" className="space-y-6">
            <Card className="bg-gray-900 border-gray-700 shadow-2xl">
              <CardHeader className="border-b border-gray-700">
                <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                  <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
                  Parcours académique
                </CardTitle>
                <CardDescription className="text-sky-400 text-sm sm:text-base">
                  Vos diplômes et résultats scolaires
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="border border-gray-700 rounded-xl p-5 bg-gray-800 hover:bg-gray-750 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
                      <h3 className="font-semibold text-white text-lg">Baccalauréat Scientifique</h3>
                      <Badge className="bg-green-500 hover:bg-green-600 text-white font-medium text-xs sm:text-sm px-2 py-0.5">Obtenu</Badge>
                    </div>
                    <p className="text-sky-400 text-sm mb-2">Lycée Victor Hugo - 2024</p>
                    <p className="text-white font-semibold">Mention Très Bien (17.5/20)</p>
                  </div>
                  
                  <div className="border border-gray-700 rounded-xl p-5 bg-gray-800 hover:bg-gray-750 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
                      <h3 className="font-semibold text-white text-lg">Première Générale</h3>
                      <Badge className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs sm:text-sm px-2 py-0.5">En attente</Badge>
                    </div>
                    <p className="text-sky-400 text-sm mb-2">Lycée Victor Hugo - 2023</p>
                    <p className="text-white font-semibold">16.2/20</p>
                  </div>
                </div>
                
                {isEditing && (
                  <Button variant="outline" className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 py-3">
                    Ajouter un diplôme
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card className="bg-gray-900 border-gray-700 shadow-2xl">
              <CardHeader className="border-b border-gray-700">
                <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
                  Documents justificatifs
                </CardTitle>
                <CardDescription className="text-sky-400 text-sm sm:text-base">
                  Gérez vos pièces justificatives
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border border-gray-700 rounded-xl bg-gray-800 hover:bg-gray-750 transition-all duration-300">
                    <div className="flex items-center flex-wrap gap-2 sm:gap-4">
                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500" />
                      <span className="text-white text-sm sm:text-base break-words">Relevé de notes Terminale</span>
                    </div>
                    <Badge className="bg-green-500 hover:bg-green-600 text-white font-medium text-xs sm:text-sm px-2 py-0.5">Vérifié</Badge>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border border-gray-700 rounded-xl bg-gray-800 hover:bg-gray-750 transition-all duration-300">
                    <div className="flex items-center flex-wrap gap-2 sm:gap-4">
                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500" />
                      <span className="text-white text-sm sm:text-base break-words">Certificat de scolarité</span>
                    </div>
                    <Badge className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs sm:text-sm px-2 py-0.5">En attente</Badge>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border border-gray-700 rounded-xl bg-gray-800 hover:bg-gray-750 transition-all duration-300">
                    <div className="flex items-center flex-wrap gap-2 sm:gap-4">
                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500" />
                      <span className="text-white text-sm sm:text-base break-words">Pièce d'identité</span>
                    </div>
                    <Badge className="bg-green-500 hover:bg-green-600 text-white font-medium text-xs sm:text-sm px-2 py-0.5">Vérifié</Badge>
                  </div>
                </div>
                
                <Button onClick={handleFileUpload} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 transition-all duration-300">
                  <Upload className="h-5 w-5 mr-2" />
                  Télécharger un document
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card className="bg-gray-900 border-gray-700 shadow-2xl">
              <CardHeader className="border-b border-gray-700">
                <CardTitle className="text-lg sm:text-xl text-white">Préférences de notification</CardTitle>
                <CardDescription className="text-sky-400 text-sm sm:text-base">
                  Configurez vos préférences de communication
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-4 sm:p-6">
                <div className="space-y-5">
                  <label className="flex items-center space-x-4 cursor-pointer p-3 rounded-lg hover:bg-gray-800 transition-all">
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-orange-500 bg-gray-800 border-gray-600 rounded focus:ring-orange-500" />
                    <span className="text-white font-medium">Notifications par email</span>
                  </label>
                  
                  <label className="flex items-center space-x-4 cursor-pointer p-3 rounded-lg hover:bg-gray-800 transition-all">
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-orange-500 bg-gray-800 border-gray-600 rounded focus:ring-orange-500" />
                    <span className="text-white font-medium">Notifications SMS</span>
                  </label>
                  
                  <label className="flex items-center space-x-4 cursor-pointer p-3 rounded-lg hover:bg-gray-800 transition-all">
                    <input type="checkbox" className="w-5 h-5 text-orange-500 bg-gray-800 border-gray-600 rounded focus:ring-orange-500" />
                    <span className="text-white font-medium">Newsletter hebdomadaire</span>
                  </label>
                  
                  <label className="flex items-center space-x-4 cursor-pointer p-3 rounded-lg hover:bg-gray-800 transition-all">
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-orange-500 bg-gray-800 border-gray-600 rounded focus:ring-orange-500" />
                    <span className="text-white font-medium">Alertes de candidature</span>
                  </label>
                </div>
                
                {isEditing && (
                  <Button onClick={handleSave} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 transition-all duration-300">
                    Sauvegarder les préférences
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;