import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Calendar, User, Eye, MessageCircle, ArrowRight } from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const articles = [
    {
      id: 1,
      title: 'Comment choisir sa filière universitaire en 2024',
      excerpt: 'Guide complet pour t\'aider à faire le bon choix d\'orientation après le baccalauréat.',
      category: 'Orientation',
      author: 'Marie Dubois',
      date: '2024-01-15',
      readTime: '5 min',
      views: 1250,
      comments: 12,
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400',
      featured: true
    },
    {
      id: 2,
      title: 'Les nouvelles formations du numérique à découvrir',
      excerpt: 'Découvrez les formations émergentes dans le domaine du numérique et leurs débouchés.',
      category: 'Formations',
      author: 'Pierre Martin',
      date: '2024-01-12',
      readTime: '7 min',
      views: 980,
      comments: 8,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
      featured: false
    },
    {
      id: 3,
      title: 'Réussir son entretien de motivation : nos conseils',
      excerpt: 'Tous nos conseils pour briller lors de votre entretien de motivation.',
      category: 'Conseils',
      author: 'Sophie Leroux',
      date: '2024-01-10',
      readTime: '6 min',
      views: 1500,
      comments: 15,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      featured: false
    },
    {
      id: 4,
      title: 'Odysséa 2024 : ce qui change cette année',
      excerpt: 'Zoom sur les nouveautés de la plateforme Odysséa pour la rentrée 2024.',
      category: 'Odysséa',
      author: 'Jean Dupont',
      date: '2024-01-08',
      readTime: '4 min',
      views: 2100,
      comments: 25,
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400',
      featured: true
    },
    {
      id: 5,
      title: 'Étudier à l\'étranger : mode d\'emploi',
      excerpt: 'Guide pratique pour préparer ses études à l\'international.',
      category: 'International',
      author: 'Emma Wilson',
      date: '2024-01-05',
      readTime: '8 min',
      views: 750,
      comments: 6,
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=400',
      featured: false
    },
    {
      id: 6,
      title: 'Les métiers d\'avenir selon les experts',
      excerpt: 'Découvrez les secteurs porteurs et les métiers de demain.',
      category: 'Carrière',
      author: 'Thomas Bernard',
      date: '2024-01-03',
      readTime: '10 min',
      views: 1800,
      comments: 22,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
      featured: false
    }
  ];

  const categories = ['Tous', 'Orientation', 'Formations', 'Conseils', 'Odysséa', 'International', 'Carrière'];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === 'Tous' || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = filteredArticles.filter(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured);

  return (
    <div className="bg-black min-h-screen">
      
      <section className="bg-gradient-to-br from-gray-900 via-black to-gray-800 py-20 border-b border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white mb-6 tracking-tight">
              Blog Odysséa
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Conseils d'experts, actualités et guides pour réussir ton orientation professionnelle
            </p>
            
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <Input
                type="text"
                placeholder="Rechercher un article..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-14 h-16 text-lg bg-gray-900/50 border-2 border-gray-700 focus:border-blue-500 text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories Filter */}
        <Card className="mb-12 bg-gray-900/80 border-gray-700 backdrop-blur-sm">
          <CardContent className="pt-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category || (category === 'Tous' && !selectedCategory) ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => setSelectedCategory(category === 'Tous' ? '' : category)}
                  className={`transition-all duration-300 font-medium ${
                    selectedCategory === category || (category === 'Tous' && !selectedCategory)
                      ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                      : 'bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-gray-500 hover:text-white'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-white">Articles à la une</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article, index) => (
                <Card 
                  key={article.id} 
                  className="overflow-hidden bg-gray-900/90 border-gray-700 hover:bg-gray-800/90 transition-all duration-500 hover:scale-[1.02] hover:border-gray-600 backdrop-blur-sm group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                    <div className="absolute top-6 left-6">
                      <Badge className="bg-blue-600 hover:bg-blue-700 text-white border-0 font-medium px-3 py-1">
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl text-white group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-gray-300 leading-relaxed">{article.excerpt}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span className="font-medium">{article.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(article.date).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      <span className="font-medium text-blue-400">{article.readTime}</span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                      <div className="flex items-center gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          <span className="font-medium">{article.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="w-4 h-4" />
                          <span className="font-medium">{article.comments}</span>
                        </div>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-blue-400 hover:text-white hover:bg-blue-600 transition-all duration-300 font-medium"
                      >
                        Lire la suite
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Articles */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-white">Tous les articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article, index) => (
              <Card 
                key={article.id} 
                className="overflow-hidden bg-gray-900/80 border-gray-700 hover:bg-gray-800/90 transition-all duration-500 hover:scale-[1.02] hover:border-gray-600 backdrop-blur-sm group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gray-800/90 text-gray-200 border-gray-600 font-medium">
                      {article.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-white group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm leading-relaxed">{article.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="font-medium">{article.author}</span>
                    <span className="text-blue-400 font-medium">{article.readTime}</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-700">
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        <span className="font-medium">{article.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        <span className="font-medium">{article.comments}</span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-xs text-blue-400 hover:text-white hover:bg-blue-600 transition-all duration-300 font-medium p-2"
                    >
                      Lire
                      <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* No Results Message */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-lg mb-4">Aucun article trouvé</div>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
