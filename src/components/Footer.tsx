import { Input } from '@/components/ui/input';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const footerLinks = {
    'Plateforme': [
      { name: 'Rechercher une université', href: '/search-university' },
      { name: 'Créer son dossier', href: '/create-application' },
      { name: 'Suivre ses candidatures', href: '/track-applications' },
      { name: 'Assistance en ligne', href: '/online-assistance' }
    ],
    'Ressources': [
      { name: "Guide d'orientation", href: '/orientation-guide' },
      { name: 'FAQ', href: '/support' },
      { name: 'Témoignages', href: '/universities' },
      { name: 'Blog', href: '/blog' }
    ],
    'À propos': [
      { name: 'Notre mission', href: '/about' },
      { name: 'Équipe', href: '/team' },
      { name: 'Presse', href: '/press' },
      { name: 'Carrières', href: '/careers' }
    ],
    'Légal': [
      { name: "Conditions d'utilisation", href: '/terms' },
      { name: 'Politique de confidentialité', href: '/privacy' },
      { name: 'Mentions légales', href: '/legal' },
      { name: 'RGPD', href: '/gdpr' }
    ]
  } as const;

  return (
    <footer className="bg-white text-gray-800">
      {/* Newsletter section */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">Reste informé</h3>
            <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
              Reçois les dernières actualités sur l'orientation et les nouveautés d'Odysséa
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md w-full mx-auto min-w-0">
              <Input 
                placeholder="Ton adresse email" 
                className="w-full bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
              />
              <Button 
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white border-none"
              >
                <Send className="w-4 h-4 mr-2" />
                S'abonner
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Mobile accordion */}
        <div className="md:hidden space-y-6 text-gray-800">
          {/* Brand section (mobile) */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-green-600"
              >
                <span className="text-white font-bold text-sm">O</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Odysséa</span>
            </div>
            <p className="text-gray-600 mb-4 max-w-sm break-words">
              La plateforme qui connecte lycéens et universités pour faciliter l'orientation post-bac.
            </p>
            {/* Contact info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 mr-2 text-green-600" />
                contact@odyssea.fr
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 mr-2 text-green-600" />
                01 23 45 67 89
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2 text-green-600" />
                Paris, France
              </div>
            </div>
            {/* Social links */}
            <div className="flex space-x-2 sm:space-x-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors text-white"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Accordion links */}
          <div className="divide-y divide-gray-200 rounded-md overflow-hidden">
            {Object.entries(footerLinks).map(([title, links], idx) => (
              <details key={title} open={idx === 0} className="group">
                <summary className="flex justify-between items-center py-3 cursor-pointer select-none">
                  <span className="font-semibold text-gray-900">{title}</span>
                  <span className="text-gray-500 transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <ul className="pb-3 pl-1 space-y-2">
                  {links.map((link, i) => (
                    <li key={i}>
                      <a 
                        href={link.href} 
                        className="text-gray-600 hover:text-green-700 transition-colors text-sm break-words"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>

        {/* Desktop / tablet grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-6 gap-8 text-gray-800">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-green-600"
              >
                <span className="text-white font-bold text-sm">O</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Odysséa</span>
            </div>
            <p className="text-gray-600 mb-6 max-w-sm break-words">
              La plateforme qui connecte lycéens et universités pour faciliter l'orientation post-bac.
            </p>
            {/* Contact info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 mr-2 text-green-600" />
                contact@odyssea.fr
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 mr-2 text-green-600" />
                01 23 45 67 89
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2 text-green-600" />
                Paris, France
              </div>
            </div>
            {/* Social links */}
            <div className="flex space-x-2 sm:space-x-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors text-white"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-gray-900">{title}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-gray-600 hover:text-green-700 transition-colors text-sm break-words"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-[env(safe-area-inset-bottom)]">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2025 Odysséa. Tous droits réservés.
            </p>
            <p className="text-gray-600 text-sm mt-2 sm:mt-0">
              Fait avec <span className="text-red-600">❤️</span> pour les lycéens Madagascar
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
