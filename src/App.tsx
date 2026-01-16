import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/shared/components/layout';
import ROUTES from '@/shared/constants/routes';
import { LandingPage } from '@/features/public/landing/LandingPage';
import { NosotrosPage } from '@/features/public/nosotros/NosotrosPage';
import { DirectorioPage } from '@/features/public/directorio/DirectorioPage';
import { BeneficiosPage } from '@/features/public/beneficios/BeneficiosPage';
import { NoticiasPage } from '@/features/public/noticias/NoticiasPage';
import { ContactoPage } from '@/features/public/contacto/ContactoPage';
import { AfiliacionPage } from '@/features/public/afiliacion/AfiliacionPage';
import { LoginPage } from '@/features/auth/login/LoginPage';
import { OAuth2CallbackPage } from '@/features/auth/login/OAuth2CallbackPage';
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';
import { AdminDashboardPage } from '@/features/admin/dashboard/AdminDashboardPage';
import { SocioDashboardPage } from '@/features/virtual-office/dashboard/SocioDashboardPage';
import { EditarPerfilPage } from '@/features/virtual-office/perfil/EditarPerfilPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta de Login sin MainLayout */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        
        {/* Ruta de OAuth2 Callback sin MainLayout */}
        <Route path={ROUTES.OAUTH2_CALLBACK} element={<OAuth2CallbackPage />} />
        
        {/* Rutas públicas con MainLayout */}
        <Route path={ROUTES.HOME} element={<MainLayout><LandingPage /></MainLayout>} />
        <Route path={ROUTES.NOSOTROS} element={<MainLayout><NosotrosPage /></MainLayout>} />
        <Route path={ROUTES.DIRECTORIO} element={<MainLayout><DirectorioPage /></MainLayout>} />
        <Route path={ROUTES.AFILIACION} element={<MainLayout><AfiliacionPage /></MainLayout>} />
        <Route path={ROUTES.BENEFICIOS} element={<MainLayout><BeneficiosPage /></MainLayout>} />
        <Route path={ROUTES.NOTICIAS} element={<MainLayout><NoticiasPage /></MainLayout>} />
        <Route path={ROUTES.CONTACTO} element={<MainLayout><ContactoPage /></MainLayout>} />
        
        {/* Rutas protegidas - ADMIN */}
        <Route 
          path={ROUTES.ADMIN_DASHBOARD} 
          element={
            <ProtectedRoute requiredRole="ROLE_ADMIN">
              <AdminDashboardPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Rutas protegidas - SOCIO */}
        <Route 
          path={ROUTES.DASHBOARD} 
          element={
            <ProtectedRoute requiredRole="ROLE_SOCIO">
              <SocioDashboardPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path={ROUTES.VIRTUAL_OFFICE_PERFIL} 
          element={
            <ProtectedRoute requiredRole="ROLE_SOCIO">
              <EditarPerfilPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Redirect */}
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
