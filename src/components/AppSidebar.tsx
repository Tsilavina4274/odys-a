import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Home,
  Search,
  FileText,
  BarChart3,
  Users,
  Settings,
  HelpCircle,
  User,
  GraduationCap,
  Building2,
  Shield,
  MessageSquare,
  Calendar,
  BookOpen,
  Map,
  Trophy,
  ClipboardList,
  Library,
  MessageCircle,
  Bell,
  LogOut,
} from 'lucide-react';

const candidateItems = [
  { title: 'Accueil', url: '/', icon: Home },
  { title: 'Mon Profil', url: '/profile', icon: User },
  { title: 'Rechercher Formations', url: '/search-university', icon: Search },
  { title: 'Mes Candidatures', url: '/applications', icon: FileText },
  { title: 'Suivi Admissions', url: '/track-applications', icon: BarChart3 },
  { title: 'Messages', url: '/messages', icon: MessageCircle },
  { title: 'Notifications', url: '/notifications', icon: Bell },
  { title: 'Ressources', url: '/study-resources', icon: Library },
  { title: 'Calendrier', url: '/calendar', icon: Calendar },
  { title: 'Universités', url: '/universities', icon: Building2 },
];

const establishmentItems = [
  { title: 'Tableau de Bord', url: '/establishment-dashboard', icon: BarChart3 },
  { title: 'Mes Formations', url: '/manage-formations', icon: GraduationCap },
  { title: 'Candidatures Reçues', url: '/received-applications', icon: ClipboardList },
  { title: 'Évaluations', url: '/evaluations', icon: Trophy },
  { title: 'Statistiques', url: '/statistics', icon: BarChart3 },
];

const adminItems = [
  { title: 'Administration', url: '/admin-dashboard', icon: Shield },
  { title: 'Gestion Utilisateurs', url: '/user-management', icon: Users },
  { title: 'Modération', url: '/moderation', icon: Settings },
  { title: 'Rapports', url: '/reports', icon: BarChart3 },
];

const commonItems = [
  { title: 'Assistance', url: '/online-assistance', icon: MessageSquare },
  { title: 'Guide', url: '/orientation-guide', icon: BookOpen },
  { title: 'Blog', url: '/blog', icon: Map },
  { title: 'Support', url: '/support', icon: HelpCircle },
];

export function AppSidebar() {
    const { state, setOpen, setOpenMobile, isMobile } = useSidebar();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [userType, setUserType] = useState<'candidate' | 'establishment' | 'admin'>('candidate');

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.userType === 'lyceen') {
        setUserType('candidate');
      } else if (user.userType === 'universite') {
        setUserType('establishment');
      } else {
        setUserType('admin');
      }
    } else {
      setUserType('candidate');
    }
  }, [isAuthenticated, user]);

  const isActive = (path: string) => location.pathname === path;

  const getNavClassName = (path: string) => {
    return isActive(path)
      ? 'bg-cyan-900/40 text-cyan-300 font-medium border-l-2 border-orange-500'
      : 'hover:bg-cyan-900/20 text-gray-300 hover:text-cyan-300';
  };

  const handleLogout = () => {
    logout();
  };

    // Ferme le sidebar sur clic d'un lien
  // Ferme le sidebar sur clic d'un lien uniquement en mobile
  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
    // Sur desktop, ne rien faire (le sidebar reste ouvert)
  };

  return (
    <Sidebar className="border-r border-cyan-800/30 bg-gray-900 text-white">
      <SidebarHeader className="p-4 border-b border-cyan-800/30">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-orange-500 flex items-center justify-center">
            <span className="font-bold text-gray-900"><img src="./public/images/logo.png" alt="" /></span>
          </div>
          {state === 'expanded' && (
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-orange-500 bg-clip-text text-transparent">
              Odysséa
            </span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="mt-2">
        {/* Menu principal selon le type d'utilisateur */}
        {userType === 'candidate' && (
          <SidebarGroup>
            {state === 'expanded' && <SidebarGroupLabel className="text-cyan-400">Candidat</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {candidateItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all ${getNavClassName(item.url)}`}
                        onClick={handleNavClick}
                      >
                        <item.icon className="h-4 w-4" />
                        {state === 'expanded' && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {userType === 'establishment' && (
          <SidebarGroup>
            {state === 'expanded' && <SidebarGroupLabel className="text-cyan-400">Établissement</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {establishmentItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all ${getNavClassName(item.url)}`}
                        onClick={handleNavClick}
                      >
                        <item.icon className="h-4 w-4" />
                        {state === 'expanded' && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {userType === 'admin' && (
          <SidebarGroup>
            {state === 'expanded' && <SidebarGroupLabel className="text-cyan-400">Administration</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {adminItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all ${getNavClassName(item.url)}`}
                        onClick={handleNavClick}
                      >
                        <item.icon className="h-4 w-4" />
                        {state === 'expanded' && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Menu commun */}
        <SidebarGroup>
          {state === 'expanded' && <SidebarGroupLabel className="text-cyan-400">Aide & Support</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {commonItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all ${getNavClassName(item.url)}`}
                      onClick={handleNavClick}
                    >
                      <item.icon className="h-4 w-4" />
                      {state === 'expanded' && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-cyan-800/30">
        <div className="flex items-center justify-between">
          <SidebarTrigger className="text-gray-400 hover:text-cyan-400 transition-colors" />
          {isAuthenticated && state === 'expanded' && (
            <div className="flex items-center space-x-3">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-cyan-300">
                  {user?.firstName} {user?.lastName}
                </span>
                <span className="text-xs text-orange-400 capitalize">
                  {userType === 'candidate' ? 'Candidat' : userType === 'establishment' ? 'Établissement' : 'Administrateur'}
                </span>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 rounded-md text-gray-400 hover:text-orange-500 hover:bg-gray-800 transition-colors"
                title="Déconnexion"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}