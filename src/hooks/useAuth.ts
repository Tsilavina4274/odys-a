import { useState, useEffect, createContext, useContext } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { authService, type LoginCredentials, type RegisterCredentials } from '../integrations/supabase/services/authService';
import { useNavigate } from 'react-router-dom';

interface UserProfile {
  id: string;
  user_id: string;
  first_name?: string;
  last_name?: string;
  institution?: string;
  user_type?: string;
  phone?: string;
  date_of_birth?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  avatar_url?: string;
  bio?: string;
  current_level?: string;
  specialization?: string;
  grade_average?: number;
  is_active: boolean;
  email_notifications: boolean;
  push_notifications: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (credentials: LoginCredentials) => Promise<{ error: any }>;
  signUp: (credentials: RegisterCredentials) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: any }>;
  refreshProfile: () => Promise<void>;
  // Méthodes legacy pour compatibilité
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  getDashboardPath: (userType?: string) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


export function useAuthProvider(): AuthContextType {
  // AUTHENTIFICATION DÉSACTIVÉE - utilisateur simulé

  const mockUser = {
    id: 'mock-user-id',
    email: 'utilisateur.test@example.com',
    userType: 'lyceen',
    app_metadata: {},
    user_metadata: {},
    aud: 'authenticated',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  } as User;

  const mockProfile = {
    id: 'mock-profile-id',
    user_id: 'mock-user-id',
    first_name: 'Utilisateur',
    last_name: 'Test',
    user_type: 'lyceen',
    is_active: true,
    email_notifications: true,
    push_notifications: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  } as UserProfile;

  const [user, setUser] = useState<User | null>(mockUser);
  const [profile, setProfile] = useState<UserProfile | null>(mockProfile);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Pas de chargement
  const isAuthenticated = true; // Toujours authentifié

  // AUTHENTIFICATION DÉSACTIVÉE - méthodes simplifiées
  const loadUserProfile = async (userId: string) => {
    // Ne fait rien, profil déjà défini
  };

  // Pas d'initialisation d'authentification
  useEffect(() => {
    // Rien à faire, utilisateur déjà connecté
  }, []);

  // AUTHENTIFICATION DÉSACTIVÉE - méthodes simulées
  const signIn = async (credentials: LoginCredentials) => {
    // Simule une connexion réussie
    return { error: null };
  };

  const signUp = async (credentials: RegisterCredentials) => {
    // Simule une inscription réussie
    return { error: null };
  };

  const signOut = async () => {
    // Ne fait rien, reste connecté
  };

  // Mettre à jour le profil (simulé)
  const updateProfile = async (updates: Partial<UserProfile>) => {
    // Simule une mise à jour du profil
    setProfile(prev => prev ? { ...prev, ...updates } : null);
    return { error: null };
  };

  // Rafraîchir le profil (ne fait rien)
  const refreshProfile = async () => {
    // Ne fait rien
  };

  // Méthodes legacy pour compatibilité
  const login = async (email: string, password: string) => {
    return true; // Simule une connexion réussie
  };

  const logout = () => {
   
    // Ne fait rien, reste connecté
  };

  const register = async (credentials: RegisterCredentials) => {
    return true; // Simule une inscription réussie
  };

  const getDashboardPath = (userType?: string) => {
    // Retourne toujours le dashboard étudiant par défaut
    return '/dashboard';
  };

  return {
    user,
    profile,
    session,
    isLoading,
    isAuthenticated,
    signIn,
    signUp,
    signOut,
    updateProfile,
    refreshProfile,
    login,
    logout,
    register,
    getDashboardPath,
  };
}

export { AuthContext };
