import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { FinancialRecord } from '../types';
import {
  DollarSign,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Search,
  CheckCircle,
  MoreVertical,
  Edit2,
  Trash2,
  TrendingUp,
  CreditCard,
  Building,
  Activity,
  Award
} from 'lucide-react';

interface FinancialProps {
  onEditRecord: (record: FinancialRecord) => void;
  openCreateRecordModal: () => void;
}

export default function Financial({ onEditRecord, openCreateRecordModal }: FinancialProps) {
  const { financials, deleteFinancialRecord, updateFinancialRecord } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  // Calculating cash indicators
  const totalReceived = financials
    .filter(f => f.status === 'pago_completo')
    .reduce((sum, f) => sum + f.paid_value, 0);

  const totalPending = financials
    .reduce((sum, f) => sum + f.pending_value, 0);

  const totalRevenueExpectancy = totalReceived + totalPending;

  const totalExpenses = financials
    .filter(f => f.type === 'despesa')
    .reduce((sum, f) => sum + f.total_value, 0);

  const agencyNetProfit = totalReceived - totalExpenses;

  // Filtering records pool
  const filteredRecords = financials.filter(rec => {
    const matchesSearch =
      rec.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rec.description && rec.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = typeFilter === 'all' || rec.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleMarkAsPaid = (id: string) => {
    const record = financials.find(f => f.id === id);
    if (record) {
      updateFinancialRecord(id, {
        status: 'pago_completo',
        paid_value: record.total_value,
        pending_value: 0
      });
      alert('Transação conciliada! Faturamento recebido integralmente.');
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Remover lançamento financeiro de "${name}"?`)) {
      deleteFinancialRecord(id);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and trigger */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Fluxo Financeiro</h1>
          <p className="text-slate-400 text-sm">Controle de caixa, faturamento de sinal, parcelamento de contratos de desenvolvimento e despesas.</p>
        </div>
        <button
          onClick={openCreateRecordModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Registrar Entrada / Saída
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">Recebido (Sinal/Quitação)</span>
            <span className="text-xl font-mono text-green-400 font-bold block mt-1">R$ {totalReceived.toLocaleString('pt-BR')}</span>
            <span className="text-[10px] text-slate-400 mt-1 block font-semibold">+ Entrada em caixa realizada</span>
          </div>
          <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 border border-green-500/10">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">Valores Pendentes</span>
            <span className="text-xl font-mono text-amber-500 font-bold block mt-1">R$ {totalPending.toLocaleString('pt-BR')}</span>
            <span className="text-[10px] text-slate-400 mt-1 block font-semibold">+ Boletos emitidos a vencer</span>
          </div>
          <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 border border-amber-500/10">
            <CreditCard className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">Custos / Despesas</span>
            <span className="text-xl font-mono text-red-400 font-bold block mt-1">R$ {totalExpenses.toLocaleString('pt-BR')}</span>
            <span className="text-[10px] text-slate-400 mt-1 block font-semibold">- Servidores, APIs e Tráfego</span>
          </div>
          <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 border border-red-500/10">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">Resultado / Lucro Líquido</span>
            <span className="text-xl font-mono text-blue-400 font-bold block mt-1">R$ {agencyNetProfit.toLocaleString('pt-BR')}</span>
            <span className="text-[10px] text-slate-400 mt-1 block font-semibold">+ Caixa real deduzido</span>
          </div>
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/10">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

      </div>

      {financials.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-emerald-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <DollarSign className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Histórico de Caixa Limpo</h3>
            <p className="text-slate-400 text-xs">Nenhum pagamento registrado ainda. Lance recebíveis automáticos aprovando propostas ou fature despesas operacionais manualmente.</p>
          </div>
          <button
            onClick={openCreateRecordModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all mx-auto cursor-pointer"
          >
            Registrar Lançamento Avulso
          </button>
        </div>
      ) : (
        <>
          {/* Filter panel */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-3 shadow-md">
        
        {/* Search Input */}
        <div className="relative flex-grow">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar registros por sacado / cliente, descrição ou fatura..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
          />
        </div>

        {/* Type Category Filter */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs shrink-0">
          <Filter className="w-3.5 h-3.5 text-blue-400" />
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
          >
            <option value="all" className="bg-slate-900 text-white">Todos os Registros</option>
            <option value="receita" className="bg-slate-900 text-white">Apenas Receitas (Entradas)</option>
            <option value="despesa" className="bg-slate-900 text-white">Apenas Despesas (Saídas)</option>
          </select>
        </div>

      </div>

      {/* Ledger Table Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/40 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-4.5 px-5">Origem / Destino</th>
                <th className="py-4.5 px-4">Categoria</th>
                <th className="py-4.5 px-4">Data Venc.</th>
                <th className="py-4.5 px-4 text-right">Valor Total</th>
                <th className="py-4.5 px-4 text-right">Valor Pago</th>
                <th className="py-4.5 px-4">Status</th>
                <th className="py-4.5 px-5 text-right">Controles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850/80">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-slate-500 text-xs text-center italic">
                    Nenhum lançamento financeiro cadastrado para os parâmetros de busca informados.
                  </td>
                </tr>
              ) : (
                filteredRecords.map(record => (
                  <tr key={record.id} className="hover:bg-slate-850/20 transition">
                    
                    {/* Origin destination */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg border shrink-0
                          ${record.type === 'receita'
                            ? 'bg-green-600/10 border-green-500/10 text-green-400'
                            : 'bg-red-600/10 border-red-500/10 text-red-400'
                          }`}>
                          {record.type === 'receita' ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <span className="font-bold text-slate-100 block tracking-tight">{record.client_name}</span>
                          {record.description && <span className="text-[10px] text-slate-400 block mt-0.5">{record.description}</span>}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4">
                      <span className="bg-slate-950 border border-slate-850 rounded px-2.5 py-0.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        {record.category}
                      </span>
                    </td>

                    {/* Due Date */}
                    <td className="py-4 px-4 font-mono text-slate-350">
                      {record.due_date ? new Date(record.due_date).toLocaleDateString('pt-BR') : '-'}
                    </td>

                    {/* Value */}
                    <td className="py-4 px-4 text-right font-mono font-bold text-slate-300">
                      R$ {record.total_value.toLocaleString('pt-BR')}
                    </td>

                    {/* Paid */}
                    <td className="py-4 px-4 text-right font-mono text-emerald-400 font-semibold">
                      R$ {record.paid_value.toLocaleString('pt-BR')}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider
                        ${record.status === 'pago_completo' ? 'bg-green-500/10 text-green-400 border border-green-500/15' :
                          record.status === 'pago_parcialmente' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/15' :
                          'bg-red-500/10 text-red-500 border border-red-500/15'}`}>
                        {record.status === 'pago_completo' ? 'Pago' : record.status === 'pago_parcialmente' ? 'Sinal' : 'Pendente'}
                      </span>
                    </td>

                    {/* Controles triggers */}
                    <td className="py-4 px-5 text-right shrink-0">
                      <div className="flex items-center justify-end gap-2.5">
                        {record.status !== 'pago_completo' && (
                          <button
                            onClick={() => handleMarkAsPaid(record.id)}
                            className="bg-green-600/15 hover:bg-green-600 text-green-400 hover:text-white border border-green-500/20 px-2 py-1 rounded text-[10px] font-bold transition cursor-pointer"
                            title="Dar baixa completa"
                          >
                            Baixa
                          </button>
                        )}
                        <button
                          onClick={() => onEditRecord(record)}
                          className="bg-slate-905 hover:bg-slate-800 text-slate-400 p-1.5 rounded-lg border border-slate-850 cursor-pointer"
                          title="Editar"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(record.id, record.client_name)}
                          className="bg-slate-905 hover:bg-red-950/25 text-slate-400 hover:text-red-500 p-1.5 rounded-lg border border-slate-850 cursor-pointer"
                          title="Excluir"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      </>
      )}
    </div>
  );
}
