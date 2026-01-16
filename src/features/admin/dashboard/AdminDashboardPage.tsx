import { useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import ROUTES from '@/shared/constants/routes';
import { 
  Users, 
  Building2, 
  FileText, 
  LogOut,
} from 'lucide-react';
// Admin dashboard tabs
import SociosTab from './tabs/SociosTab';
import EmpresasTab from './tabs/EmpresasTab';
import PublicacionesTab from './tabs/PublicacionesTab';

export function AdminDashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('socios');
  const userEmail = localStorage.getItem('userEmail') || '';

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Panel de Administración</h1>
                <p className="text-sm text-gray-500">CADET</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Administrador</p>
                <p className="text-xs text-gray-500">{userEmail}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-8 bg-white border border-gray-200">
            <TabsTrigger value="socios" className="flex items-center gap-2 data-[state=active]:bg-green-50 data-[state=active]:text-green-700">
              <Users className="w-4 h-4" />
              Socios
            </TabsTrigger>
            <TabsTrigger value="empresas" className="flex items-center gap-2 data-[state=active]:bg-green-50 data-[state=active]:text-green-700">
              <Building2 className="w-4 h-4" />
              Empresas
            </TabsTrigger>
            <TabsTrigger value="publicaciones" className="flex items-center gap-2 data-[state=active]:bg-green-50 data-[state=active]:text-green-700">
              <FileText className="w-4 h-4" />
              Publicaciones
            </TabsTrigger>
          </TabsList>

          <TabsContent value="socios" className="mt-0">
            <SociosTab />
          </TabsContent>

          <TabsContent value="empresas" className="mt-0">
            <EmpresasTab />
          </TabsContent>

          <TabsContent value="publicaciones" className="mt-0">
            <PublicacionesTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default AdminDashboardPage;
