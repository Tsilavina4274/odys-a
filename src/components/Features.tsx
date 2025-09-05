import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Search,
  MessageCircle,
  FileText,
  BarChart3,
  Shield,
  Clock,
  MapPin,
  Users
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Search,
      title: 'Recherche intelligente',
      description: 'Trouve les universités et formations qui correspondent parfaitement à ton profil avec nos filtres avancés.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: MessageCircle,
      title: 'Échange direct',
      description: 'Communique directement avec les universités, pose tes questions et obtiens des réponses personnalisées.',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: FileText,
      title: 'Dossier unifié',
      description: 'Centralise tous tes documents et candidatures en un seul endroit. Plus besoin de tout recommencer !',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: BarChart3,
      title: 'Suivi en temps réel',
      description: 'Suis l\'évolution de tes candidatures et reçois des notifications pour ne rien manquer.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: MapPin,
      title: 'Cartographie',
      description: 'Visualise les universités sur une carte interactive et découvre celles près de chez toi.',
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: Users,
      title: 'Communauté',
      description: 'Échange avec d\'autres lycéens et bénéficie des témoignages d\'anciens étudiants.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: Shield,
      title: 'Sécurisé',
      description: 'Tes données sont protégées et conformes au RGPD. Ton orientation en toute sécurité.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop&crop=center'
    },
    {
      icon: Clock,
      title: 'Disponible 24/7',
      description: 'Accède à Odysséa quand tu veux, où tu veux. Ton orientation n\'attend pas !',
      image: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=400&h=250&fit=crop&crop=center'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Tout ce dont tu as besoin pour ton{' '}
            <span className="text-green-600">orientation</span>
          </h2>
          <p className="text-xl text-red-600 max-w-3xl mx-auto leading-relaxed">
            Odysséa regroupe tous les outils nécessaires pour t'accompagner dans ton parcours post-bac
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden group"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center shadow-lg">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0 pb-6">
                <CardDescription className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Découvrir Odysséa
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
