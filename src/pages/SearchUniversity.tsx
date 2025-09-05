import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Filter, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const SearchUniversity = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedType, setSelectedType] = useState('');

const universities = [
  {
    id: 1,
    name: 'Université Paris Descartes',
    city: 'Paris',
    region: 'Île-de-France',
    type: 'Public',
    students: 45000,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400',
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  {
    id: 2,
    name: 'INSA Lyon',
    city: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    type: 'Public',
    students: 6500,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
    coordinates: { lat: 45.7640, lng: 4.8357 }
  },
  {
    id: 3,
    name: 'Université Panthéon-Sorbonne',
    city: 'Paris',
    region: 'Île-de-France',
    type: 'Public',
    students: 42000,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  // 🔹 Ajout des 3 universités privées
  {
    id: 4,
    name: 'Université Catholique de Lyon (UCLy)',
    city: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    type: 'Privé',
    students: 11000,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1581091215367-59ab6cdd0a4e?w=400',
    coordinates: { lat: 45.7500, lng: 4.8500 }
  },
  {
    id: 5,
    name: 'Université Paris Dauphine - PSL (Privée)',
    city: 'Paris',
    region: 'Île-de-France',
    type: 'Privé',
    students: 9000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400',
    coordinates: { lat: 48.8698, lng: 2.2773 }
  },
  {
    id: 6,
    name: 'Université Internationale de Monaco',
    city: 'Monaco',
    region: 'Provence-Alpes-Côte d\'Azur',
    type: 'Privé',
    students: 800,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
    coordinates: { lat: 43.7384, lng: 7.4246 }
  }
];

  const regions = ['Toutes', 'Île-de-France', 'Auvergne-Rhône-Alpes', 'Provence-Alpes-Côte d\'Azur'];
  const types = ['Tous', 'Public', 'Privé'];

  const filteredUniversities = universities.filter(uni => {
    const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         uni.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = !selectedRegion || selectedRegion === 'Toutes' || uni.region === selectedRegion;
    const matchesType = !selectedType || selectedType === 'Tous' || uni.type === selectedType;
    
    return matchesSearch && matchesRegion && matchesType;
  });

  return (
    <div className="bg-black">
      
      <section className="bg-gradient-to-br from-black via-gray-900 to-black py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
           <h1 className="text-4xl font-bold text-sky-400 mb-4 animate-fade-in">
          Rechercher une université
          </h1>

            <p className="text-xl text-white mb-8 animate-slide-up">
              Trouve l'université parfaite pour ton parcours
            </p>
            
            <div className="relative max-w-2xl mx-auto animate-fade-in">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Rechercher une université, une ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 text-lg bg-gray-900 border-2 border-sky-500/30 text-white placeholder:text-gray-400 focus:border-orange-400 hover:border-sky-400/50 transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="animate-fade-in mb-8 bg-gray-900 border-sky-500/30">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium text-sky-300">Filtres :</span>
              </div>
              
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-4 py-2 border border-sky-500/30 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition-colors"
              >
                {regions.map(region => (
                  <option key={region} value={region === 'Toutes' ? '' : region} className="bg-gray-800">
                    {region}
                  </option>
                ))}
              </select>
              
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-orange-500/30 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition-colors"
              >
                {types.map(type => (
                  <option key={type} value={type === 'Tous' ? '' : type} className="bg-gray-800">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredUniversities.map((university, index) => (
            <Card 
              key={university.id} 
              className="overflow-hidden bg-gray-900 border-sky-500/30 hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative">
                <img
                  src={university.image}
                  alt={university.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Badge 
                    variant={university.type === 'Public' ? 'default' : 'secondary'}
                    className={university.type === 'Public' 
                      ? 'bg-orange-600 text-white hover:bg-orange-500' 
                      : 'bg-sky-700 text-white hover:bg-sky-600'
                    }
                  >
                    {university.type}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <CardTitle className="text-xl mb-2 text-sky-400">{university.name}</CardTitle>
                <div className="flex items-center justify-between text-sm text-orange-300">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-sky-400" />
                    <span className="text-white">{university.city}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-white">{university.rating}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-sky-300 mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-orange-400" />
                    <span className="text-white">{university.students.toLocaleString()} étudiants</span>
                  </div>
                </div>
                
                <Link to={`/university/${university.id}`}>
                 <Button className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25">
                  Découvrir
                </Button>

                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default SearchUniversity;