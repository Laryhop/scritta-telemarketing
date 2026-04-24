import React from 'react';
import { Layout } from '../components/Layout';
import { DataForm } from '../components/DataForm';

export const NovaCaptacao: React.FC = () => {
  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <header>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Nova Captação</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Registe uma nova interação de telemarketing.
          </p>
        </header>

        <div className="max-w-4xl">
          <DataForm />
        </div>
      </div>
    </Layout>
  );
};
