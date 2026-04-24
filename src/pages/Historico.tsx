import React, { useMemo } from 'react';
import { Layout } from '../components/Layout';
import { DataTable } from '../components/DataTable';
import { useAppContext } from '../context/AppContext';

export const Historico: React.FC = () => {
  const { user, records } = useAppContext();

  // Filtrar registros com base no papel (admin vê tudo, vendedor vê os seus)
  const filteredRecords = useMemo(() => {
    if (user?.role === 'vendedor') {
      return records.filter(r => r.vendedor === user.name);
    }
    return records;
  }, [records, user]);

  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <header>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Histórico de Contatos</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Gira e edite os contatos registados.
          </p>
        </header>

        <div>
          <DataTable records={filteredRecords} />
        </div>
      </div>
    </Layout>
  );
};
