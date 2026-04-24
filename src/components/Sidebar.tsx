import React from 'react';
import { LayoutDashboard, LogOut, FilePlus, History } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAppContext();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-screen flex flex-col hidden md:flex">
      <div className="p-6 flex items-center justify-center border-b border-slate-100 dark:border-slate-800">
        <Logo className="h-16" />
      </div>
      
      <div className="p-4">
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 px-3">
          Navegação Principal
        </p>
        <nav className="space-y-1">
          <Link 
            to="/" 
            className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${
              isActive('/') ? 'bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-light' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-blue dark:hover:text-brand-light'
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link 
            to="/nova-captacao" 
            className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${
              isActive('/nova-captacao') ? 'bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-light' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-blue dark:hover:text-brand-light'
            }`}
          >
            <FilePlus size={20} />
            Nova Captação
          </Link>
          <Link 
            to="/historico" 
            className={`flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${
              isActive('/historico') ? 'bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-light' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-blue dark:hover:text-brand-light'
            }`}
          >
            <History size={20} />
            Histórico de Contatos
          </Link>
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="px-3 py-3 mb-2 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{user?.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role}</p>
          </div>
          <ThemeToggle />
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 w-full text-left text-brand-red hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md font-medium transition-colors"
        >
          <LogOut size={20} />
          Sair
        </button>
      </div>
    </aside>
  );
};
