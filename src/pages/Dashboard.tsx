import React, { useState, useMemo } from 'react';
import { Layout } from '../components/Layout';
import { useAppContext } from '../context/AppContext';
import { KPICard } from '../components/KPICard';
import { DashboardCharts } from '../components/DashboardCharts';
import { PhoneCall, ShoppingCart, Target } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, records } = useAppContext();
  const [selectedSeller, setSelectedSeller] = useState<string>('todos');
  const [timeFilter, setTimeFilter] = useState<'hoje' | 'mes' | 'semana' | 'personalizado' | 'todos'>('hoje');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Obter lista única de vendedores para o filtro do admin
  const sellers = useMemo(() => {
    const unique = Array.from(new Set(records.map(r => r.vendedor)));
    return ['todos', ...unique];
  }, [records]);

  // Filtrar registros com base no papel, vendedor e período
  const filteredRecords = useMemo(() => {
    let filtered = records;

    if (user?.role === 'vendedor') {
      filtered = filtered.filter(r => r.vendedor === user.name);
    } else if (user?.role === 'admin' && selectedSeller !== 'todos') {
      filtered = filtered.filter(r => r.vendedor === selectedSeller);
    }

    if (timeFilter !== 'todos') {
      const hoje = new Date();
      const hojeStr = `${hoje.getFullYear()}-${(hoje.getMonth()+1).toString().padStart(2, '0')}-${hoje.getDate().toString().padStart(2, '0')}`;

      filtered = filtered.filter(r => {
        if (!r.data_contato) return false;
        const [year, month, day] = r.data_contato.split('-').map(Number);
        const dataContato = new Date(year, month - 1, day);
        const dataStr = r.data_contato;
        
        if (timeFilter === 'hoje') {
          return dataStr === hojeStr;
        } else if (timeFilter === 'mes') {
          return dataContato.getMonth() === hoje.getMonth() && dataContato.getFullYear() === hoje.getFullYear();
        } else if (timeFilter === 'semana') {
          const hojeLocal = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
          const diffTime = Math.abs(hojeLocal.getTime() - dataContato.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return diffDays <= 7;
        } else if (timeFilter === 'personalizado') {
          if (customStartDate && dataStr < customStartDate) return false;
          if (customEndDate && dataStr > customEndDate) return false;
          return true;
        }
        return true;
      });
    }

    return filtered;
  }, [records, user, selectedSeller, timeFilter, customStartDate, customEndDate]);

  // Calcular KPIs
  const totalCalls = filteredRecords.length;
  const totalCotacoes = filteredRecords.filter(r => r.operacao === 'Cotação').length;
  const totalVendas = filteredRecords.filter(r => r.contato_cliente === 'Venda Realizada').length;

  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              {user?.role === 'admin' ? 'Dashboard Master' : `Bem-Vindo, ${user?.name}`}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              {user?.role === 'admin' 
                ? 'Visão consolidada do período selecionado.' 
                : 'Aqui está seu Painel do Telemarketing'}
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3 transition-colors">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-300 pl-2">Período:</label>
                <select 
                  value={timeFilter} 
                  onChange={(e) => setTimeFilter(e.target.value as any)}
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm rounded-md focus:ring-brand-blue focus:border-brand-blue block p-2"
                >
                  <option value="hoje">Hoje</option>
                  <option value="semana">Últimos 7 Dias</option>
                  <option value="mes">Este Mês</option>
                  <option value="todos">Todo o Período</option>
                  <option value="personalizado">Personalizado...</option>
                </select>
              </div>

              {timeFilter === 'personalizado' && (
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                  <input type="date" value={customStartDate} onChange={(e) => setCustomStartDate(e.target.value)} className="text-sm p-1.5 border dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 rounded-md" />
                  <span className="text-slate-500 dark:text-slate-400 text-sm">até</span>
                  <input type="date" value={customEndDate} onChange={(e) => setCustomEndDate(e.target.value)} className="text-sm p-1.5 border dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 rounded-md" />
                </div>
              )}
            </div>

            {user?.role === 'admin' && (
              <div className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3 transition-colors">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-300 pl-2">Vendedor:</label>
                <select 
                  value={selectedSeller} 
                  onChange={(e) => setSelectedSeller(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm rounded-md focus:ring-brand-blue focus:border-brand-blue block p-2"
                >
                  {sellers.map(seller => (
                    <option key={seller} value={seller}>
                      {seller === 'todos' ? 'Todos' : seller}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </header>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KPICard 
            title="Total de Interações" 
            value={totalCalls} 
            icon={PhoneCall} 
            colorClass="text-brand-blue" 
          />
          <KPICard 
            title="Total de Cotações" 
            value={totalCotacoes} 
            icon={Target} 
            colorClass="text-yellow-600" 
          />
          <KPICard 
            title="Vendas Realizadas" 
            value={totalVendas} 
            icon={ShoppingCart} 
            colorClass="text-green-600" 
          />
        </div>

        {/* Charts Area */}
        <DashboardCharts records={filteredRecords} isAdmin={user?.role === 'admin'} isAllSellers={selectedSeller === 'todos'} />

      </div>
    </Layout>
  );
};
