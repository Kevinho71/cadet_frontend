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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta de Login sin MainLayout */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        
        {/* Rutas públicas con MainLayout */}
        <Route path={ROUTES.HOME} element={<MainLayout><LandingPage /></MainLayout>} />
        <Route path={ROUTES.NOSOTROS} element={<MainLayout><NosotrosPage /></MainLayout>} />
        <Route path={ROUTES.DIRECTORIO} element={<MainLayout><DirectorioPage /></MainLayout>} />
        <Route path={ROUTES.AFILIACION} element={<MainLayout><AfiliacionPage /></MainLayout>} />
        <Route path={ROUTES.BENEFICIOS} element={<MainLayout><BeneficiosPage /></MainLayout>} />
        <Route path={ROUTES.NOTICIAS} element={<MainLayout><NoticiasPage /></MainLayout>} />
        <Route path={ROUTES.CONTACTO} element={<MainLayout><ContactoPage /></MainLayout>} />
        
        {/* Redirect */}
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
