import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { AuthProvider } from './components/AuthProvider';
import { AuthRedirect } from './components/AuthRedirect';

// Pages existantes
import Index from './pages/Index';
import Login from './pages/Login';
import Register from './pages/Register';
import Universities from './pages/Universities';
import UniversityDetail from './pages/UniversityDetail';
import StudentDashboard from './pages/StudentDashboard';
import Support from './pages/Support';
import NotFound from './pages/NotFound';
import SearchUniversity from './pages/SearchUniversity';
import CreateApplication from './pages/CreateApplication';
import TrackApplications from './pages/TrackApplications';
import OnlineAssistance from './pages/OnlineAssistance';
import OrientationGuide from './pages/OrientationGuide';
import Blog from './pages/Blog';
import GDPR from './pages/GDPR';

// Nouvelles pages
import Profile from './pages/Profile';
import Applications from './pages/Applications';
import Calendar from './pages/Calendar';
import EstablishmentDashboard from './pages/EstablishmentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StudyResourcesPage from './pages/StudyResourcesPage';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import TestSupabase from './pages/TestSupabase';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AuthRedirect />
          <Routes>
          {/* Pages sans sidebar */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Pages publiques */}
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/universities" element={<Layout><Universities /></Layout>} />
          <Route path="/university/:id" element={<Layout><UniversityDetail /></Layout>} />
          <Route path="/blog" element={<Layout><Blog /></Layout>} />
          <Route path="/orientation-guide" element={<Layout><OrientationGuide /></Layout>} />
          <Route path="/gdpr" element={<Layout><GDPR /></Layout>} />
          <Route path="/test-supabase" element={<Layout><TestSupabase /></Layout>} />
          
          {/* Pages pour lycéens */}
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          <Route path="/applications" element={<Layout><Applications /></Layout>} />
          <Route path="/calendar" element={<Layout><Calendar /></Layout>} />
          <Route path="/dashboard" element={<Layout><StudentDashboard /></Layout>} />
          <Route path="/search-university" element={<Layout><SearchUniversity /></Layout>} />
          <Route path="/create-application" element={<Layout><CreateApplication /></Layout>} />
          <Route path="/track-applications" element={<Layout><TrackApplications /></Layout>} />
          <Route path="/study-resources" element={<Layout><StudyResourcesPage /></Layout>} />
          <Route path="/messages" element={<Layout><Messages /></Layout>} />
          <Route path="/notifications" element={<Layout><Notifications /></Layout>} />
          
          {/* Pages communes authentifiées */}
          <Route path="/support" element={<Layout><Support /></Layout>} />
          <Route path="/online-assistance" element={<Layout><OnlineAssistance /></Layout>} />

          {/* Pages établissement */}
          <Route path="/establishment-dashboard" element={<Layout><EstablishmentDashboard /></Layout>} />
          <Route path="/manage-formations" element={<Layout><EstablishmentDashboard /></Layout>} />
          <Route path="/received-applications" element={<Layout><EstablishmentDashboard /></Layout>} />
          <Route path="/evaluations" element={<Layout><EstablishmentDashboard /></Layout>} />
          <Route path="/statistics" element={<Layout><EstablishmentDashboard /></Layout>} />

          {/* Pages admin */}
          <Route path="/admin-dashboard" element={<Layout><AdminDashboard /></Layout>} />
          <Route path="/user-management" element={<Layout><AdminDashboard /></Layout>} />
          <Route path="/moderation" element={<Layout><AdminDashboard /></Layout>} />
          <Route path="/reports" element={<Layout><AdminDashboard /></Layout>} />
          
          <Route path="*" element={<Layout><NotFound /></Layout>} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
