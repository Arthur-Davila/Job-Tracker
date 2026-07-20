import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Briefcase, 
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onPageChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'search', label: 'Pesquisar Vagas', icon: <Search className="w-5 h-5" /> },
    { id: 'applications', label: 'Minhas Candidaturas', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'analytics', label: 'Análises', icon: <BarChart3 className="w-5 h-5" /> },
  ];

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      {/* Botão mobile */}
      <button
        onClick={toggleMobileSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-xl shadow-lg border border-slate-200"
      >
        <Menu className="w-5 h-5 text-slate-600" />
      </button>

      {/* Overlay mobile */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={toggleMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-white/80 backdrop-blur-xl border-r border-slate-200/50 shadow-xl shadow-slate-200/20
          transition-all duration-300 z-40
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 h-16 px-4 border-b border-slate-200/50 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg shadow-blue-500/25 flex-shrink-0">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="font-bold text-slate-800 text-lg">JobTracker</h1>
              <p className="text-xs text-slate-500">Dashboard</p>
            </div>
          )}
        </div>

        {/* Menu */}
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id);
                setIsMobileOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all
                ${activePage === item.id
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              <span className={`${activePage === item.id ? 'text-blue-600' : 'text-slate-400'}`}>
                {item.icon}
              </span>
              {!isCollapsed && (
                <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
              )}
              {!isCollapsed && activePage === item.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className={`absolute bottom-0 left-0 right-0 p-3 border-t border-slate-200/50 bg-white/50 backdrop-blur-sm ${isCollapsed ? 'text-center' : ''}`}>
          <button
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-slate-600 hover:bg-slate-50
              ${isCollapsed ? 'justify-center' : ''}
            `}
          >
            <Settings className="w-5 h-5 text-slate-400" />
            {!isCollapsed && <span className="text-sm font-medium">Configurações</span>}
          </button>
          <button
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-slate-600 hover:bg-red-50 hover:text-red-600
              ${isCollapsed ? 'justify-center' : ''}
            `}
          >
            <LogOut className="w-5 h-5 text-slate-400" />
            {!isCollapsed && <span className="text-sm font-medium">Sair</span>}
          </button>
        </div>

        {/* Botão toggle */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-20 bg-white border border-slate-200 rounded-full p-1 shadow-md hover:shadow-lg transition-shadow hidden lg:block"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          )}
        </button>
      </aside>

      {/* Espaçador para o conteúdo */}
      <div className={`transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-64'} hidden lg:block`} />
      <div className="lg:hidden h-16" />
    </>
  );
};

export default Sidebar;
