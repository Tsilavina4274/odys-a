import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote, GraduationCap } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Marie D.',
      role: 'Étudiante en médecine',
      university: 'Université Paris Descartes',
      content: 'Grâce à Odysséa, j\'ai pu échanger directement avec l\'université avant de postuler. Cela m\'a vraiment aidée à faire le bon choix !',
      rating: 5,
      avatar: 'MD',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c25482ce?w=400&h=400&fit=crop&crop=face',
      background: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=200&fit=crop'
    },
    {
      name: 'Thomas L.',
      role: 'Étudiant en informatique',
      university: 'INSA Lyon',
      content: 'L\'interface est super intuitive et le suivi des candidatures en temps réel m\'a évité beaucoup de stress. Je recommande !',
      rating: 5,
      avatar: 'TL',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      background: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=200&fit=crop'
    },
    {
      name: 'Sarah K.',
      role: 'Étudiante en droit',
      university: 'Université Panthéon-Sorbonne',
      content: 'Fini les dossiers perdus ! Odysséa centralise tout et me permet de garder un œil sur toutes mes candidatures.',
      rating: 5,
      avatar: 'SK',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      background: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=200&fit=crop'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#0aaaf6] rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#0aaaf6] rounded-full blur-lg animate-bounce delay-500"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <GraduationCap className="w-8 h-8 text-[#0aaaf6]" />
            <span className="text-[#0aaaf6] font-semibold text-lg tracking-wide">TÉMOIGNAGES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ils nous font{' '}
            <span className="text-[#0aaaf6] relative">
              confiance
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#0aaaf6] rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Découvre ce que nos utilisateurs pensent d'Odysséa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="bg-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-3 overflow-hidden group relative"
              style={{ 
                animationDelay: `${index * 200}ms`,
                animation: 'fadeInUp 0.8s ease-out forwards'
              }}
            >
              {/* Background Image with Overlay */}
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={testimonial.background} 
                  alt="University background"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0aaaf6]/80 to-[#0aaaf6]/60"></div>
                
                {/* Profile Image */}
                <div className="absolute -bottom-8 left-6">
                  <div className="relative">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full border-4 border-white shadow-lg object-cover"
                    />
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#0aaaf6] rounded-full flex items-center justify-center">
                      <GraduationCap className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="absolute top-4 right-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 text-yellow-300 fill-current drop-shadow-lg"
                      style={{ 
                        animationDelay: `${i * 100}ms`,
                        animation: 'twinkle 1.5s ease-in-out infinite'
                      }}
                    />
                  ))}
                </div>
              </div>

              <CardContent className="p-6 pt-12">
                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-[#0aaaf6]/30 transform rotate-12" />
                  <p className="text-gray-700 leading-relaxed pl-6 italic font-medium">
                    "{testimonial.content}"
                  </p>
                </div>

                {/* User Info */}
                <div className="border-t border-gray-100 pt-4">
                  <div className="font-bold text-gray-900 text-lg group-hover:text-[#0aaaf6] transition-colors duration-300">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 font-medium mb-1">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-[#0aaaf6] font-semibold flex items-center gap-1">
                    <GraduationCap className="w-3 h-3" />
                    {testimonial.university}
                  </div>
                </div>

                {/* Animated Border */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0aaaf6] to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center gap-4">
            <p className="text-gray-300 text-lg">
              Rejoins des milliers d'étudiants satisfaits
            </p>
            <button className="bg-[#0aaaf6] hover:bg-[#0991d4] text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3 group">
              <span>Commencer gratuitement</span>
              <GraduationCap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;