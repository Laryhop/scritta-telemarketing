import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

export const DataForm: React.FC = () => {
  const { options, addRecord, user } = useAppContext();
  const [formData, setFormData] = useState({
    empresa: '',
    telefone: '',
    comprador: '',
    data_contato: new Date().toISOString().split('T')[0],
    tipo_cliente: options.tipo_cliente[0],
    operacao: options.operacao[0],
    contato_cliente: options.status_contato[0],
    necessidade_cliente: options.necessidade_cliente[0],
    justificativa: '',
    valor_venda: ''
  });

  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      addRecord({
        ...formData,
        valor_venda: formData.contato_cliente === 'Venda Realizada' && formData.valor_venda ? Number(formData.valor_venda) : undefined,
        vendedor: user?.name || 'Desconhecido'
      });
      
      showToast('Registo cadastrado com sucesso!', 'success');
      
      // Reset form
      setFormData({
        empresa: '',
        telefone: '',
        comprador: '',
        data_contato: new Date().toISOString().split('T')[0],
        tipo_cliente: options.tipo_cliente[0],
        operacao: options.operacao[0],
        contato_cliente: options.status_contato[0],
        necessidade_cliente: options.necessidade_cliente[0],
        justificativa: '',
        valor_venda: ''
      });
    } catch (error) {
      showToast('Erro ao cadastrar o registo.', 'error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6">Nova Captação</h3>
      
      {toast && (
        <div className={`fixed top-4 right-4 p-4 rounded-md shadow-lg flex items-center gap-3 z-50 text-white font-medium ${
          toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        }`}>
          <span>{toast.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Empresa</label>
            <input required type="text" name="empresa" value={formData.empresa} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Comprador</label>
            <input required type="text" name="comprador" value={formData.comprador} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Telefone</label>
            <input required type="text" name="telefone" value={formData.telefone} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Data do Contato</label>
            <input required type="date" name="data_contato" value={formData.data_contato} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Vendedor</label>
            <input disabled type="text" value={user?.name || ''} className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2 text-slate-500 dark:text-slate-400 cursor-not-allowed transition-colors" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tipo de Cliente</label>
            <select name="tipo_cliente" value={formData.tipo_cliente} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors">
              {options.tipo_cliente.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Operação</label>
            <select name="operacao" value={formData.operacao} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors">
              {options.operacao.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status do Contato</label>
            <select name="contato_cliente" value={formData.contato_cliente} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors">
              {options.status_contato.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Necessidade</label>
            <select name="necessidade_cliente" value={formData.necessidade_cliente} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors">
              {options.necessidade_cliente.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>

        {formData.contato_cliente === 'Venda Realizada' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Valor da Venda (R$)</label>
            <input required type="number" step="0.01" name="valor_venda" value={formData.valor_venda} onChange={handleChange} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors" />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Justificativa / Observações</label>
          <textarea required name="justificativa" value={formData.justificativa} onChange={handleChange} rows={3} className="w-full rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 p-2 focus:ring-brand-blue focus:border-brand-blue transition-colors"></textarea>
        </div>

        <div className="pt-2">
          <button type="submit" className="w-full md:w-auto px-6 py-2 bg-brand-blue text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
            Guardar Registo
          </button>
        </div>
      </form>
    </div>
  );
};
