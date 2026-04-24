import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Rocket, 
  Target, 
  ShieldCheck, 
  Briefcase, 
  User,
  Menu,
  X,
  ChevronRight,
  TrendingUp,
  Award,
  Globe,
  Plus,
  ArrowLeft,
  ExternalLink,
  History,
  CheckCircle2,
  DollarSign,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types & Components
import { UserRole, Proyecto, Desafio, Hito, Oferta } from './types';
import { ProjectCard } from './components/ProjectCard';
import { ChallengeCard } from './components/ChallengeCard';
import { CreateProjectModal } from './components/CreateProjectModal';

// Mock Data
const MOCK_PROJECTS: Proyecto[] = [
  {
    id: '1',
    idProponente: 'user_1',
    titulo: 'Sistema de Logística con IA',
    tesis: 'Optimización de rutas de última milla utilizando algoritmos genéticos y predicción de tráfico en tiempo real para reducir costos operativos en un 15%.',
    urlDespliegue: 'https://demo-logistica.example.com',
    indiceMadurez: 'MVP',
    createdAt: '2024-03-10T10:00:00Z'
  },
  {
    id: '2',
    idProponente: 'user_1',
    titulo: 'Analizador de Suelos IoT',
    tesis: 'Dispositivo y plataforma de análisis de nutrientes en tiempo real para agricultura de precisión, permitiendo una fertilización focalizada.',
    urlDespliegue: 'https://agrotech-demo.example.com',
    indiceMadurez: 'Prototipo',
    createdAt: '2024-03-05T14:30:00Z'
  },
  {
    id: '3',
    idProponente: 'user_2',
    titulo: 'Blockchain para Trazabilidad Alimentaria',
    tesis: 'Red descentralizada para el seguimiento de la cadena de frío en productos perecederos, garantizando la seguridad alimentaria.',
    indiceMadurez: 'Concepto',
    createdAt: '2024-03-12T09:15:00Z'
  }
];

const MOCK_CHALLENGES: Desafio[] = [
  {
    id: 'c1',
    idCazador: 'hunter_1',
    planteamiento: 'Necesitamos una solución para predecir el rendimiento de cultivos de café basado en datos satelitales y sensores de humedad.',
    presupuesto: 2500,
    estado: 'Abierto',
    createdAt: '2024-03-11T16:00:00Z'
  },
  {
    id: 'c2',
    idCazador: 'hunter_2',
    planteamiento: 'Optimización de consumo energético en plantas industriales mediante el análisis de patrones de uso histórico.',
    presupuesto: 5000,
    estado: 'Abierto',
    createdAt: '2024-03-13T11:00:00Z'
  }
];

const MOCK_HITOS: Hito[] = [
  { id: 'h1', idProyecto: '1', descripcion: 'Lanzamiento de versión alfa con algoritmo base.', timestamp: '2024-01-15T10:00:00Z' },
  { id: 'h2', idProyecto: '1', descripcion: 'Integración con API de Google Maps para tráfico real.', timestamp: '2024-02-10T10:00:00Z' },
  { id: 'h3', idProyecto: '1', descripcion: 'Pruebas de campo con 3 vehículos de reparto.', timestamp: '2024-03-01T10:00:00Z' }
];

const MOCK_OFFERS: Oferta[] = [
  {
    id: 'o1',
    idCazador: 'hunter_1',
    idProponente: 'user_1',
    idProyecto: '1',
    monto: 3500,
    estado: 'Pendiente',
    createdAt: '2024-03-14T10:00:00Z'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('proponente');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'proyectos', label: 'Mis Proyectos', icon: Rocket, role: 'proponente' },
    { id: 'desafios', label: 'Desafíos', icon: Target },
    { id: 'validaciones', label: 'Validaciones', icon: ShieldCheck },
    { id: 'mercado', label: 'Mercado', icon: Briefcase, role: 'cazador' },
  ];

  const filteredNav = navItems.filter(item => !item.role || item.role === userRole);

  const selectedProject = MOCK_PROJECTS.find(p => p.id === selectedProjectId);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans flex">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-white border-r border-gray-200 flex flex-col sticky top-0 h-screen z-50 shadow-sm"
      >
        <div className="p-6 flex items-center gap-3 overflow-hidden whitespace-nowrap border-b border-gray-50">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Globe className="text-white w-5 h-5" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-gray-900">BRIDGE</span>}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {filteredNav.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSelectedProjectId(null);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-600 font-medium' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span>{item.label}</span>}
              {isSidebarOpen && activeTab === item.id && (
                <motion.div layoutId="active-nav" className="ml-auto w-1.5 h-1.5 bg-indigo-600 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center gap-3 p-3 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            {isSidebarOpen && <span>Colapsar</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            {selectedProjectId && (
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div>
              <h1 className="text-xl font-semibold text-gray-900 capitalize">
                {selectedProjectId ? 'Detalle del Proyecto' : activeTab.replace('-', ' ')}
              </h1>
              <p className="text-sm text-gray-500">
                {userRole === 'proponente' ? 'Perfil de Academia' : 'Perfil de Industria'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setUserRole('proponente')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${userRole === 'proponente' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              >
                Academia
              </button>
              <button 
                onClick={() => setUserRole('cazador')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${userRole === 'cazador' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              >
                Industria
              </button>
            </div>
            
            <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
              <User className="text-gray-400 w-6 h-6" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProjectId || activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {selectedProjectId && selectedProject ? (
                <ProjectDetailView proyecto={selectedProject} hitos={MOCK_HITOS.filter(h => h.idProyecto === selectedProjectId)} />
              ) : (
                <>
                  {activeTab === 'dashboard' && <DashboardView role={userRole} onViewProject={setSelectedProjectId} />}
                  {activeTab === 'proyectos' && <ProyectosView onViewProject={setSelectedProjectId} onOpenCreate={() => setIsCreateModalOpen(true)} />}
                  {activeTab === 'desafios' && <DesafiosView />}
                  {activeTab === 'mercado' && <MercadoView />}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <CreateProjectModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onSave={(p) => {
          console.log('Saving project:', p);
          setIsCreateModalOpen(false);
        }} 
      />
    </div>
  );
}

function DashboardView({ role, onViewProject }: { role: UserRole, onViewProject: (id: string) => void }) {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Activos Publicados', value: '12', icon: Rocket, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Ofertas Recibidas', value: '5', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Validaciones', value: '8', icon: Award, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`${stat.bg} p-3 rounded-xl`}>
              <stat.icon className={`${stat.color} w-6 h-6`} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Rocket className="w-5 h-5 text-indigo-600" />
              Proyectos Recientes
            </h3>
            <button className="text-sm text-indigo-600 font-medium hover:underline">Ver todos</button>
          </div>
          <div className="space-y-4">
            {MOCK_PROJECTS.slice(0, 3).map((proyecto) => (
              <div 
                key={proyecto.id} 
                onClick={() => onViewProject(proyecto.id)}
                className="group p-4 rounded-xl border border-gray-50 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all cursor-pointer"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{proyecto.titulo}</h4>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 px-2 py-1 rounded">{proyecto.indiceMadurez}</span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                  {proyecto.tesis}
                </p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> Juan Palacio</span>
                  <span>•</span>
                  <span>{new Date(proyecto.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" />
              Desafíos de la Industria
            </h3>
            <button className="text-sm text-indigo-600 font-medium hover:underline">Explorar</button>
          </div>
          <div className="space-y-4">
            {MOCK_CHALLENGES.map((desafio) => (
              <ChallengeCard key={desafio.id} desafio={desafio} onApply={() => {}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProyectosView({ onViewProject, onOpenCreate }: { onViewProject: (id: string) => void, onOpenCreate: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Exhibición de Activos</h2>
        <button 
          onClick={onOpenCreate}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Publicar Proyecto
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PROJECTS.map((proyecto) => (
          <ProjectCard key={proyecto.id} proyecto={proyecto} onViewDetails={onViewProject} />
        ))}
      </div>
    </div>
  );
}

function DesafiosView() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Banco de Problemas Corporativos</h2>
      <div className="bg-indigo-900 text-white p-10 rounded-3xl relative overflow-hidden shadow-xl shadow-indigo-200">
        <div className="relative z-10 max-w-lg">
          <h3 className="text-3xl font-bold mb-4">¿Tienes un desafío técnico?</h3>
          <p className="text-indigo-100 text-lg mb-8">Publica tus necesidades y deja que el talento académico proponga soluciones innovadoras basadas en activos reales.</p>
          <button className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-all transform hover:scale-105">
            Publicar Desafío
          </button>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-800 rounded-full -mr-32 -mt-32 opacity-30 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-800 rounded-full -ml-32 -mb-32 opacity-20 blur-3xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_CHALLENGES.map((desafio) => (
          <ChallengeCard key={desafio.id} desafio={desafio} onApply={() => {}} />
        ))}
      </div>
    </div>
  );
}

function MercadoView() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Mercado de Activos</h2>
        <div className="flex gap-2">
          <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">
            <Filter className="w-5 h-5" />
          </button>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar activos..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <Globe className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_PROJECTS.map((proyecto) => (
            <ProjectCard key={proyecto.id} proyecto={proyecto} onViewDetails={() => {}} />
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-indigo-600">
              <TrendingUp className="w-5 h-5" /> Ofertas Activas
            </h3>
            <div className="space-y-4">
              {MOCK_OFFERS.map((oferta) => (
                <div key={oferta.id} className="p-4 rounded-xl border border-gray-50 bg-gray-50/50">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-bold text-gray-900">Oferta por Logística IA</h4>
                    <span className="text-xs font-bold text-indigo-600">${oferta.monto}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded">{oferta.estado}</span>
                    <span>•</span>
                    <span>Hace 1 hora</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-600 p-6 rounded-2xl text-white">
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <DollarSign className="w-5 h-5" /> Liquidez de Mercado
            </h3>
            <p className="text-xs text-emerald-100 mb-4">Total transaccionado este mes en activos académicos.</p>
            <p className="text-3xl font-bold">$12,450</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailView({ proyecto, hitos }: { proyecto: Proyecto, hitos: Hito[] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        {/* Main Info */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full mb-4 inline-block">
                {proyecto.indiceMadurez}
              </span>
              <h2 className="text-3xl font-bold text-gray-900">{proyecto.titulo}</h2>
            </div>
            {proyecto.urlDespliegue && (
              <a 
                href={proyecto.urlDespliegue} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Demo en Vivo <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="prose prose-indigo max-w-none">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Tesis del Proyecto</h3>
            <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-wrap">
              {proyecto.tesis}
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-50 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                <User className="text-indigo-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Autor</p>
                <p className="text-sm font-bold text-gray-900">Juan Palacio</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                <Globe className="text-emerald-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Publicado</p>
                <p className="text-sm font-bold text-gray-900">{new Date(proyecto.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Evolution Log */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600" />
            Bitácora de Evolución
          </h3>
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-200 before:via-indigo-100 before:to-transparent">
            {hitos.map((hito, i) => (
              <div key={hito.id} className="relative flex items-start gap-6 pl-10">
                <div className="absolute left-0 w-10 h-10 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center z-10 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">
                    {new Date(hito.timestamp).toLocaleDateString('es-ES', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                  <p className="text-gray-700 font-medium">{hito.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {/* Validation Panel */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            Validación Profesional
          </h3>
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
              <div className="flex items-center gap-2 mb-2">
                <Award className="text-emerald-600 w-5 h-5" />
                <span className="font-bold text-emerald-700">Sello de Excelencia</span>
              </div>
              <p className="text-xs text-emerald-600 font-medium mb-3">Certificado por Dr. Roberto Gómez</p>
              <p className="text-sm text-gray-700 italic">"Arquitectura robusta y escalable. La lógica de optimización es innovadora y bien documentada."</p>
            </div>
            
            <button className="w-full py-4 rounded-2xl border-2 border-dashed border-gray-200 text-gray-400 font-bold text-sm hover:border-indigo-300 hover:text-indigo-500 transition-all">
              Solicitar Mentoría
            </button>
          </div>
        </div>

        {/* Action Panel */}
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-xl font-bold mb-4">¿Interesado en este activo?</h3>
          <p className="text-indigo-100 text-sm mb-8 leading-relaxed">
            Puedes realizar una oferta directa para adquirir la licencia o vincular al autor para un proyecto corporativo.
          </p>
          <div className="space-y-3">
            <button className="w-full bg-white text-indigo-600 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-colors shadow-sm">
              Emitir Oferta Directa
            </button>
            <button className="w-full bg-indigo-500 text-white py-4 rounded-2xl font-bold hover:bg-indigo-400 transition-colors border border-indigo-400">
              Contactar Autor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}



