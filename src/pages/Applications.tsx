import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ApplicationForm from '@/components/ApplicationForm';
import ApplicationCard from '@/components/ApplicationCard';

const Applications = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [applications, setApplications] = useState([
    {
      id: 1,
      formation: "Licence Informatique",
      university: "Université Paris-Saclay",
      status: "accepted",
      priority: 1,
      submittedAt: "2024-01-15",
      response: "Félicitations ! Votre candidature a été acceptée.",
    },
    {
      id: 2,
      formation: "DUT Génie Électrique",
      university: "IUT de Cachan",
      status: "waiting",
      priority: 2,
      submittedAt: "2024-01-12",
      response: "Votre candidature est en liste d'attente (Position: 15/120)",
    },
    {
      id: 3,
      formation: "BTS Informatique",
      university: "Lycée Technique Saint-Louis",
      status: "pending",
      priority: 3,
      submittedAt: "2024-01-20",
      response: "En cours d'examen par l'établissement",
    },
    {
      id: 4,
      formation: "Prépa MPSI",
      university: "Lycée Louis-le-Grand",
      status: "rejected",
      priority: 4,
      submittedAt: "2024-01-10",
      response: "Candidature non retenue pour cette session.",
    },
  ]);

  const handleAddApplication = (newApplication: any) => {
    setApplications([...applications, newApplication]);
    setIsDialogOpen(false);
  };

  const handleConfirmAcceptance = (id: number) => {
    setApplications(apps =>
      apps.map(app =>
        app.id === id
          ? { ...app, status: 'confirmed', response: 'Vous avez confirmé votre inscription pour cette formation.' }
          : app
      )
    );
    toast({
      title: "Candidature confirmée",
      description: "Vous avez confirmé votre acceptation pour cette formation.",
    });
  };

  const handleDeclineOffer = (id: number) => {
    setApplications(apps =>
      apps.map(app =>
        app.id === id
          ? { ...app, status: 'declined', response: 'Vous avez décliné cette offre d\'admission.' }
          : app
      )
    );
    toast({
      title: "Offre déclinée",
      description: "Vous avez décliné cette offre d'admission.",
    });
  };

  const handleDeleteApplication = (id: number) => {
    setApplications(apps => apps.filter(app => app.id !== id));
    toast({
      title: "Candidature supprimée",
      description: "La candidature a été supprimée avec succès.",
    });
  };

  const handleViewApplication = (id: number) => {
    toast({
      title: "Détails de la candidature",
      description: `Vue détaillée de la candidature #${id}.`,
    });
  };

  const handleEditApplication = (id: number) => {
    toast({
      title: "Modification de candidature",
      description: `Édition de la candidature #${id} à venir.`,
    });
  };

  const usedSlots = applications.length;
  const maxSlots = 10;

  const filterApplications = (status: string) => {
    if (status === 'all') return applications;
    return applications.filter(app => app.status === status);
  };

  const applicationCardProps = {
    onConfirm: handleConfirmAcceptance,
    onDecline: handleDeclineOffer,
    onEdit: handleEditApplication,
    onDelete: handleDeleteApplication,
    onView: handleViewApplication,
  }

  return (
    <div className="min-h-screen w-full bg-black text-white">
      <div className="px-4 sm:px-6 md:px-8 mx-auto py-6 space-y-6 max-w-7xl">
        {/* Header responsive */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-sky-500">Mes Candidatures</h1>
            <p className="text-sky-400 mt-2 text-sm sm:text-base">
              Gérez vos candidatures et suivez leur progression
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                disabled={usedSlots >= maxSlots}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all duration-300 w-full sm:w-auto"
              >
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle candidature
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-gray-900 border-gray-700 text-white">
              <DialogHeader>
                <DialogTitle className="text-xl sm:text-2xl text-white">Nouvelle candidature</DialogTitle>
                <DialogDescription className="text-sky-400">
                  Ajoutez une nouvelle formation à vos vœux
                </DialogDescription>
              </DialogHeader>
              <ApplicationForm
                onSubmit={handleAddApplication}
                onCancel={() => setIsDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Progress Card */}
        <Card className="bg-gray-900 border-gray-700 shadow-2xl">
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-white">
              <span className="text-lg sm:text-xl">Vos vœux</span>
              <span className="text-sm font-normal text-sky-400">
                {usedSlots}/{maxSlots} vœux utilisés
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <Progress value={(usedSlots / maxSlots) * 100} className="w-full bg-gray-800" />
            <p className="text-sm text-sky-400 mt-2">
              Vous pouvez formuler jusqu'à {maxSlots} vœux au total
            </p>
          </CardContent>
        </Card>

        {/* Tabs responsive */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="bg-gray-900 border border-gray-700 rounded-lg p-1 flex flex-wrap">
            {['all', 'accepted', 'pending', 'waiting'].map((status) => (
              <TabsTrigger
                key={status}
                value={status}
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300 hover:text-white transition-all text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 flex-1 min-w-[80px]"
              >
                {status === 'all' && `Toutes (${applications.length})`}
                {status === 'accepted' && `Acceptées (${filterApplications('accepted').length})`}
                {status === 'pending' && `En attente (${filterApplications('pending').length})`}
                {status === 'waiting' && `Attente (${filterApplications('waiting').length})`}
              </TabsTrigger>
            ))}
          </TabsList>

          {['all', 'accepted', 'pending', 'waiting'].map((status) => (
            <TabsContent key={status} value={status} className="space-y-4">
              {filterApplications(status).map((app) => (
                <ApplicationCard
                  key={app.id}
                  application={app}
                  {...applicationCardProps}
                />
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Applications;