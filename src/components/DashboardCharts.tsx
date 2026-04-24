import React from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import type { TelemarketingRecord } from '../context/AppContext';

interface DashboardChartsProps {
  records: TelemarketingRecord[];
  isAdmin?: boolean;
  isAllSellers?: boolean;
}

const COLORS = ['#1d4ed8', '#dc2626', '#10b981', '#f59e0b', '#8b5cf6'];

export const DashboardCharts: React.FC<DashboardChartsProps> = ({ records, isAdmin, isAllSellers }) => {
  // 1. Gráfico de Valor de Vendas (por dia)
  let totalMes = 0;
  const vendasData = records
    .filter(r => r.valor_venda && r.valor_venda > 0)
    .reduce((acc, record) => {
      if (!record.data_contato) return acc;
      const [year, month, day] = record.data_contato.split('-');
      const label = `${day}/${month}/${year}`;
      if (!acc[label]) acc[label] = { total: 0, dateObj: new Date(Number(year), Number(month) - 1, Number(day)) };
      acc[label].total += record.valor_venda!;
      totalMes += record.valor_venda!;
      return acc;
    }, {} as Record<string, {total: number, dateObj: Date}>);
  
  const chartValorVendas = Object.values(vendasData)
    .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime())
    .map(item => {
       const d = item.dateObj;
       return { 
         name: `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth()+1).toString().padStart(2, '0')}/${d.getFullYear()}`, 
         valor: item.total 
       };
    });

  // 2. Gráfico Tipo de Cliente
  const tipoClienteData = records.reduce((acc, record) => {
    acc[record.tipo_cliente] = (acc[record.tipo_cliente] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const chartTipoCliente = Object.keys(tipoClienteData).map(k => ({ name: k, value: tipoClienteData[k] }));

  // 3. Gráfico Ligações por Dia
  const ligacoesPorDia = records
    .filter(r => r.operacao === 'Ligação' && r.data_contato)
    .reduce((acc, record) => {
      const [year, month, day] = record.data_contato.split('-');
      const label = `${day}/${month}/${year}`;
      if (!acc[label]) acc[label] = { count: 0, dateObj: new Date(Number(year), Number(month) - 1, Number(day)) };
      acc[label].count += 1;
      return acc;
    }, {} as Record<string, {count: number, dateObj: Date}>);
  
  // Ordenar por data
  const chartLigacoes = Object.values(ligacoesPorDia)
    .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime())
    .map(item => {
       const d = item.dateObj;
       return { 
         name: `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth()+1).toString().padStart(2, '0')}/${d.getFullYear()}`, 
         ligacoes: item.count 
       };
    });

  // 4. Gráfico Status do Contato
  const statusData = records.reduce((acc, record) => {
    acc[record.contato_cliente] = (acc[record.contato_cliente] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const chartStatus = Object.keys(statusData).map(k => ({ name: k, value: statusData[k] }));

  // 5. Gráfico de Produtividade (Admin -> Todos os Vendedores)
  const produtividadeData = records
    .filter(r => r.operacao === 'Ligação')
    .reduce((acc, record) => {
      const name = record.vendedor;
      if (!acc[name]) acc[name] = 0;
      acc[name] += 1;
      return acc;
    }, {} as Record<string, number>);
  
  const chartProdutividade = Object.keys(produtividadeData)
    .sort((a, b) => produtividadeData[b] - produtividadeData[a])
    .map(k => ({ name: k, ligacoes: produtividadeData[k] }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Gráfico 1: Valor das Vendas */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6 flex justify-between">
            <span>Valor das Vendas</span>
            <span className="text-brand-blue">Total: R$ {totalMes.toFixed(2)}</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartValorVendas} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#475569" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                <YAxis tick={{ fill: '#94a3b8' }} />
                <Tooltip formatter={(value) => `R$ ${Number(value).toFixed(2)}`} contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#f8fafc', borderRadius: '8px' }} />
                <Bar dataKey="valor" fill="#10b981" radius={[4, 4, 0, 0]} name="Valor (R$)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Tipo de Cliente */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6">Distribuição: Tipo de Cliente</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartTipoCliente}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {chartTipoCliente.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#f8fafc', borderRadius: '8px' }} />
                <Legend wrapperStyle={{ color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gráfico 3: Ligações por Dia */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors md:col-span-2">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6">Evolução: Ligações Realizadas (Por Dia)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartLigacoes} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#475569" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                <YAxis allowDecimals={false} tick={{ fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#f8fafc', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="ligacoes" stroke="#1d4ed8" strokeWidth={3} name="Qtd. Ligações" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 4: Status do Contato */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6">Distribuição: Status do Contato</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartStatus} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#475569" />
                <XAxis type="number" tick={{ fill: '#94a3b8' }} />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#f8fafc', borderRadius: '8px' }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} name="Quantidade">
                  {chartStatus.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 5: Produtividade dos Vendedores (Apenas Admin com "Todos" selecionado) */}
        {isAdmin && isAllSellers && (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6">Produtividade: Ligações por Vendedor</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartProdutividade} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#475569" />
                  <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                  <YAxis tick={{ fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#f8fafc', borderRadius: '8px' }} />
                  <Bar dataKey="ligacoes" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Qtd. Ligações" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
