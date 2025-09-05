import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Eye,
  Edit,
  Trash2,
} from 'lucide-react';

interface Application {
  id: number;
  formation: string;
  university: string;
  status: string;
  priority: number;
  submittedAt: string;
  response: string;
}

interface ApplicationCardProps {
  application: Application;
  onConfirm?: (id: number) => void;
  onDecline?: (id: number) => void;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}

const ApplicationCard = ({
  application,
  onConfirm,
  onDecline,
  onEdit,
  onDelete,
  onView,
}: ApplicationCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'waiting':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-green-700" />;
      case 'declined':
        return <XCircle className="h-4 w-4 text-red-700" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'Accepté';
      case 'rejected':
        return 'Refusé';
      case 'waiting':
        return 'Liste d\'attente';
      case 'pending':
        return 'En attente';
      case 'confirmed':
        return 'Confirmé';
      case 'declined':
        return 'Décliné';
      default:
        return 'Inconnu';
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'default';
      case 'rejected':
        return 'destructive';
      case 'waiting':
        return 'secondary';
      case 'pending':
        return 'outline';
      case 'confirmed':
        return 'default';
      case 'declined':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getCardClassName = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'border-green-200 bg-green-50';
      case 'rejected':
        return 'border-red-200 bg-red-50';
      case 'waiting':
        return 'border-orange-200 bg-orange-50';
      case 'confirmed':
        return 'border-green-300 bg-green-100';
      case 'declined':
        return 'border-red-300 bg-red-100';
      default:
        return 'hover:shadow-md transition-shadow';
    }
  };

  return (
    <Card className={getCardClassName(application.status)}>
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base sm:text-lg leading-tight break-words">{application.formation}</CardTitle>
            <CardDescription className="text-sm break-words">{application.university}</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Badge variant={getStatusVariant(application.status)} className="text-xs">
              {getStatusIcon(application.status)}
              <span className="ml-1">{getStatusLabel(application.status)}</span>
            </Badge>
            <Badge variant="outline" className="text-xs">Vœu #{application.priority}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground">
            Candidature soumise le{' '}
            {new Date(application.submittedAt).toLocaleDateString('fr-FR')}
          </div>

          <div className="p-3 bg-muted rounded-lg">
            <p className="text-sm">{application.response}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
            {/* Action buttons */}
            <div className="flex flex-wrap gap-2">
              {onView && (
                <Button size="sm" variant="outline" onClick={() => onView(application.id)} className="text-xs px-2 py-1">
                  <Eye className="h-3 w-3 mr-1" />
                  <span className="hidden xs:inline">Détails</span>
                  <span className="xs:hidden">Voir</span>
                </Button>
              )}
              {onEdit && (
                <Button size="sm" variant="outline" onClick={() => onEdit(application.id)} className="text-xs px-2 py-1">
                  <Edit className="h-3 w-3 mr-1" />
                  <span className="hidden xs:inline">Modifier</span>
                  <span className="xs:hidden">Edit</span>
                </Button>
              )}
              {(application.status === 'pending' || application.status === 'declined') && onDelete && (
                <Button size="sm" variant="outline" onClick={() => onDelete(application.id)} className="text-xs px-2 py-1">
                  <Trash2 className="h-3 w-3 mr-1" />
                  <span className="hidden xs:inline">Supprimer</span>
                  <span className="xs:hidden">Del</span>
                </Button>
              )}
            </div>

            {/* Confirmation buttons */}
            {application.status === 'accepted' && onConfirm && onDecline && (
              <div className="flex gap-2 w-full sm:w-auto">
                <Button size="sm" variant="outline" onClick={() => onDecline(application.id)} className="text-xs px-2 py-1 flex-1 sm:flex-none">
                  Décliner
                </Button>
                <Button size="sm" onClick={() => onConfirm(application.id)} className="text-xs px-2 py-1 flex-1 sm:flex-none">
                  Confirmer
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ApplicationCard;
