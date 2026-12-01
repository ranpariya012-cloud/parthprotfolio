import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './hooks/useAuth';
import { PortfolioProvider } from './hooks/usePortfolio';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ProtectedRoute from './admin/ProtectedRoute';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Dashboard = lazy(() => import('./admin/Dashboard'));
const ProfileForm = lazy(() => import('./admin/ProfileForm'));
const ProjectForm = lazy(() => import('./admin/ProjectForm'));
const ExperienceForm = lazy(() => import('./admin/ExperienceForm'));
const EducationForm = lazy(() => import('./admin/EducationForm'));
const SkillForm = lazy(() => import('./admin/SkillForm'));
const CertificateForm = lazy(() => import('./admin/CertificateForm'));
const ServiceForm = lazy(() => import('./admin/ServiceForm'));
const SettingsForm = lazy(() => import('./admin/SettingsForm'));

export default function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <BrowserRouter>
          <div className="grid-backdrop" aria-hidden="true" />
          <CustomCursor />
          <Suspense fallback={<LoadingScreen />}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/project/:id" element={<ProjectDetailPage />} />
                <Route path="/admin/login" element={<AdminLogin />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="profile" element={<ProfileForm />} />
                    <Route path="projects" element={<ProjectForm />} />
                    <Route path="experience" element={<ExperienceForm />} />
                    <Route path="education" element={<EducationForm />} />
                    <Route path="skills" element={<SkillForm />} />
                    <Route path="certificates" element={<CertificateForm />} />
                    <Route path="services" element={<ServiceForm />} />
                    <Route path="settings" element={<SettingsForm />} />
                  </Route>
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </BrowserRouter>
      </PortfolioProvider>
    </AuthProvider>
  );
}
