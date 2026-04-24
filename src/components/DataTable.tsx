import React, { useState } from 'react';
import type { TelemarketingRecord } from '../context/AppContext';
import { useAppContext } from '../context/AppContext';
import { Edit2, Trash2, Check, X } from 'lucide-react';

interface DataTableProps {
  records: TelemarketingRecord[];
}

export const DataTable: React.FC<DataTableProps> = ({ records }) => {
  const { options, updateRecord, deleteRecord, deleteRecords } = useAppContext();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<TelemarketingRecord>>({});
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const startEditing = (record: TelemarketingRecord) => {
    setEditingId(record.id);
    setEditForm(record);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEditing = (id: number) => {
    // If status changed to something else, remove valor_venda? Let's just keep the value or let user clear it.
    const updates = { ...editForm };
    if (updates.contato_cliente !== 'Venda Realizada') {
      updates.valor_venda = undefined;
    }
    updateRecord(id, updates);
    setEditingId(null);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === records.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(records.map(r => r.id));
    }
  };

  const toggleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Tem certeza que deseja excluir ${selectedIds.length} registo(s)?`)) {
      deleteRecords(selectedIds);
      setSelectedIds([]);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
      {selectedIds.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {selectedIds.length} selecionado(s)
          </span>
          <button
            onClick={handleBulkDelete}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Trash2 size={16} />
            Apagar Selecionados
          </button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={records.length > 0 && selectedIds.length === records.length}
                  onChange={toggleSelectAll}
                  className="rounded border-slate-300 text-brand-blue focus:ring-brand-blue dark:border-slate-600 dark:bg-slate-800"
                />
              </th>
              <th className="px-4 py-3 font-medium">Data</th>
              <th className="px-4 py-3 font-medium">Empresa</th>
              <th className="px-4 py-3 font-medium">Comprador</th>
              <th className="px-4 py-3 font-medium">Telefone</th>
              <th className="px-4 py-3 font-medium">Vendedor</th>
              <th className="px-4 py-3 font-medium">Tipo Cliente</th>
              <th className="px-4 py-3 font-medium">Operação</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Necessidade</th>
              <th className="px-4 py-3 font-medium">Valor (R$)</th>
              <th className="px-4 py-3 font-medium">Justificativa</th>
              <th className="px-4 py-3 font-medium text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-600 dark:text-slate-300">
            {records.map((record) => {
              const isEditing = editingId === record.id;

              return (
                <tr key={record.id} className={`hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${selectedIds.includes(record.id) ? 'bg-blue-50/50 dark:bg-slate-800/80' : ''}`}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(record.id)}
                      onChange={() => toggleSelect(record.id)}
                      className="rounded border-slate-300 text-brand-blue focus:ring-brand-blue dark:border-slate-600 dark:bg-slate-800"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {isEditing ? (
                      <input 
                        type="date" 
                        value={editForm.data_contato || ''} 
                        onChange={(e) => setEditForm({...editForm, data_contato: e.target.value})}
                        className="p-1 border dark:border-slate-600 rounded w-full dark:bg-slate-900"
                      />
                    ) : record.data_contato ? new Date(record.data_contato).toLocaleDateString('pt-BR') : '-'}
                  </td>
                  <td className="px-4 py-3">{record.empresa}</td>
                  <td className="px-4 py-3">{record.comprador}</td>
                  <td className="px-4 py-3">{record.telefone}</td>
                  <td className="px-4 py-3">{record.vendedor}</td>
                  
                  {/* Editable Fields */}
                  <td className="px-4 py-3">
                    {isEditing ? (
                      <select 
                        value={editForm.tipo_cliente} 
                        onChange={(e) => setEditForm({...editForm, tipo_cliente: e.target.value})}
                        className="p-1 border rounded w-full"
                      >
                        {options.tipo_cliente.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : record.tipo_cliente}
                  </td>
                  
                  <td className="px-4 py-3">
                    {isEditing ? (
                      <select 
                        value={editForm.operacao} 
                        onChange={(e) => setEditForm({...editForm, operacao: e.target.value})}
                        className="p-1 border rounded w-full"
                      >
                        {options.operacao.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : record.operacao}
                  </td>

                  <td className="px-4 py-3">
                    {isEditing ? (
                      <select 
                        value={editForm.contato_cliente} 
                        onChange={(e) => setEditForm({...editForm, contato_cliente: e.target.value})}
                        className="p-1 border rounded w-full"
                      >
                        {options.status_contato.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : record.contato_cliente}
                  </td>

                  <td className="px-4 py-3">
                    {isEditing ? (
                      <select 
                        value={editForm.necessidade_cliente} 
                        onChange={(e) => setEditForm({...editForm, necessidade_cliente: e.target.value})}
                        className="p-1 border rounded w-full"
                      >
                        {options.necessidade_cliente.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : record.necessidade_cliente}
                  </td>

                  <td className="px-4 py-3">
                    {isEditing && editForm.contato_cliente === 'Venda Realizada' ? (
                      <input 
                        type="number" 
                        value={editForm.valor_venda || ''} 
                        onChange={(e) => setEditForm({...editForm, valor_venda: Number(e.target.value)})}
                        className="p-1 border rounded w-20"
                      />
                    ) : record.valor_venda ? `R$ ${record.valor_venda.toFixed(2)}` : '-'}
                  </td>

                  <td className="px-4 py-3 max-w-xs truncate" title={record.justificativa}>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={editForm.justificativa || ''} 
                        onChange={(e) => setEditForm({...editForm, justificativa: e.target.value})}
                        className="p-1 border rounded w-full"
                      />
                    ) : record.justificativa}
                  </td>

                  <td className="px-4 py-3 text-center">
                    {isEditing ? (
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => saveEditing(record.id)} className="text-green-600 hover:bg-green-50 p-1 rounded">
                          <Check size={16} />
                        </button>
                        <button onClick={cancelEditing} className="text-slate-500 hover:bg-slate-100 p-1 rounded">
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => startEditing(record)} className="text-brand-blue hover:bg-blue-50 p-1 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => {
                          if (window.confirm('Tem certeza que deseja excluir?')) deleteRecord(record.id);
                        }} className="text-brand-red hover:bg-red-50 p-1 rounded">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
            {records.length === 0 && (
              <tr>
                <td colSpan={13} className="px-6 py-8 text-center text-slate-500">
                  Nenhum registo encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
