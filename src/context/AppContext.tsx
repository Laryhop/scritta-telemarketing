import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { mockData } from '../data/mockData';

export type UserRole = 'admin' | 'vendedor';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface TelemarketingRecord {
  id: number;
  data_contato: string;
  empresa: string;
  telefone: string;
  comprador: string;
  vendedor: string;
  tipo_cliente: string;
  operacao: string;
  contato_cliente: string;
  necessidade_cliente: string;
  justificativa: string;
  valor_venda?: number;
}

interface AppContextType {
  user: User | null;
  login: (role: UserRole, name?: string) => void;
  logout: () => void;
  records: TelemarketingRecord[];
  addRecord: (record: Omit<TelemarketingRecord, 'id'>) => void;
  updateRecord: (id: number, updates: Partial<TelemarketingRecord>) => void;
  deleteRecord: (id: number) => void;
  deleteRecords: (ids: number[]) => void;
  options: typeof mockData.opcoes_de_preenchimento;
  metrics: typeof mockData.metricas_globais_referencia;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('telemarketing_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [records, setRecords] = useState<TelemarketingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('telemarketing_records');
      return saved ? JSON.parse(saved) : mockData.dados_iniciais_exemplo;
    } catch {
      return mockData.dados_iniciais_exemplo;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('telemarketing_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('telemarketing_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('telemarketing_records', JSON.stringify(records));
  }, [records]);

  const login = (role: UserRole, name?: string) => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: role === 'admin' ? 'Administrador' : name || 'Jefferson',
      role,
    });
  };

  const logout = () => setUser(null);

  const addRecord = (newRecord: Omit<TelemarketingRecord, 'id'>) => {
    const id = records.length > 0 ? Math.max(...records.map(r => r.id)) + 1 : 1;
    setRecords([...records, { ...newRecord, id }]);
  };

  const updateRecord = (id: number, updates: Partial<TelemarketingRecord>) => {
    setRecords(records.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteRecord = (id: number) => {
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  const deleteRecords = (ids: number[]) => {
    setRecords(prev => prev.filter(r => !ids.includes(r.id)));
  };

  return (
    <AppContext.Provider value={{
      user,
      login,
      logout,
      records,
      addRecord,
      updateRecord,
      deleteRecord,
      deleteRecords,
      options: mockData.opcoes_de_preenchimento,
      metrics: mockData.metricas_globais_referencia
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
