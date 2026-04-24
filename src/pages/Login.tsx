import React, { useState } from 'react';
import { User, ShieldAlert, Lock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Logo } from '../components/Logo';

export const Login: React.FC = () => {
  const { login } = useAppContext();
  const [loginType, setLoginType] = useState<'vendedor' | 'admin'>('vendedor');
  const [selectedSeller, setSelectedSeller] = useState('Jefferson');
  const [sellerPassword, setSellerPassword] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');

  const handleSellerLogin = () => {
    const validPasswords: Record<string, string> = {
      'Jefferson': '1234',
      'Eliene': '5678',
      'Fernando': '0000'
    };

    if (sellerPassword === validPasswords[selectedSeller]) {
      login('vendedor', selectedSeller);
    } else {
      setError('Senha incorreta para o vendedor selecionado.');
    }
  };

  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') {
      login('admin');
    } else {
      setError('Senha de administrador incorreta.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-light dark:bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
          <Logo className="h-24" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 dark:text-slate-100">
          A Scritta
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
          Gestão de Telemarketing
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-800 py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-slate-200 dark:border-slate-700 transition-colors">
          
          <div className="flex justify-center mb-8">
            <div className="bg-slate-100 dark:bg-slate-700 p-1 rounded-lg inline-flex">
              <button 
                onClick={() => { setLoginType('vendedor'); setError(''); }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  loginType === 'vendedor' 
                    ? 'bg-white dark:bg-slate-800 text-brand-blue shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Vendedor
              </button>
              <button 
                onClick={() => { setLoginType('admin'); setError(''); }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  loginType === 'admin' 
                    ? 'bg-white dark:bg-slate-800 text-brand-blue shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Administrador
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <ShieldAlert className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700 dark:text-red-400">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {loginType === 'vendedor' ? (
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSellerLogin(); }}>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Selecione o Vendedor
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <select
                    value={selectedSeller}
                    onChange={(e) => setSelectedSeller(e.target.value)}
                    className="focus:ring-brand-blue focus:border-brand-blue block w-full pl-10 sm:text-sm border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 rounded-md p-2.5 transition-colors"
                  >
                    <option value="Jefferson">Jefferson</option>
                    <option value="Eliene">Eliene</option>
                    <option value="Fernando">Fernando</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Senha de Acesso
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={sellerPassword}
                    onChange={(e) => setSellerPassword(e.target.value)}
                    className="focus:ring-brand-blue focus:border-brand-blue block w-full pl-10 sm:text-sm border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 rounded-md p-2.5 transition-colors"
                    placeholder="Sua senha..."
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors"
                >
                  Entrar
                </button>
              </div>
            </form>
          ) : (
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleAdminLogin(); }}>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Senha do Administrador
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="focus:ring-brand-blue focus:border-brand-blue block w-full pl-10 sm:text-sm border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 rounded-md p-2.5 transition-colors"
                    placeholder="admin123"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors"
                >
                  Entrar como Administrador
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
