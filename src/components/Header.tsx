import { Link, useNavigate } from 'react-router-dom'
import { CalendarDays, Map, BookOpen, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Header = () => {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b">
      {/* Top bar */}
      <div className="flex items-center justify-between h-14 px-4 md:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-sm overflow-hidden ring-1 ring-gray-200">
            <div className="w-full h-1/3 bg-red-600"></div>
            <div className="w-full h-1/3 bg-white"></div>
            <div className="w-full h-1/3 bg-green-600"></div>
          </div>
          <span className="text-lg font-semibold tracking-tight">Odysséa</span>
        </Link>

        {/* Quick links */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <Link to="/calendar" className="inline-flex items-center gap-2 hover:text-black">
            <CalendarDays className="w-4 h-4" /> Calendrier
          </Link>
          <Link to="/universities" className="inline-flex items-center gap-2 hover:text-black">
            <Map className="w-4 h-4" /> Cartes des formations
          </Link>
          <Link to="/study-resources" className="inline-flex items-center gap-2 hover:text-black">
            <BookOpen className="w-4 h-4" /> Ressources
          </Link>
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-2">
          <Button onClick={() => navigate('/login')} className="bg-green-600 hover:bg-green-700 text-white">
            <LogIn className="w-4 h-4 mr-2" /> Connexion
          </Button>
        </div>
      </div>

      {/* Secondary nav */}
      <div className="border-t bg-white">
        <nav className="container mx-auto px-4 md:px-8 h-10 flex items-center gap-6 text-sm text-gray-700 overflow-x-auto">
          <Link to="/" className="hover:text-black">Découvrir Odysséa</Link>
          <Link to="/orientation-guide" className="hover:text-black">Construire son projet d'orientation</Link>
          <Link to="/search-university" className="hover:text-black">Trouver une formation</Link>
          <Link to="/create-application" className="hover:text-black">Candidater sur Odysséa</Link>
          <Link to="/study-resources" className="hover:text-black">Préparer sa vie étudiante</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
