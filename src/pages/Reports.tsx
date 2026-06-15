import React from 'react';
import { useDatabase } from '../services/database';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import {
  TrendingUp,
  Award,
  DollarSign,
  Briefcase,
  Layers,
  ArrowUpRight,
  TrendingDown,
  CheckCircle,
  FileCheck
} from 'lucide-react';

export default function Reports() {
  const { leads, proposals, projects, financials, services } = useDatabase();

  // 1. Analytical calculations
  const totalLeadsCount = leads.length;
  const convertedLeadsCount = leads.filter(l => l.status === 'fechado').length;
  const lostLeadsCount = leads.filter(l => l.status === 'perdido').length;

  const leadConversionRatio = totalLeadsCount > 0
    ? Math.round((convertedLeadsCount / totalLeadsCount) * 100)
    : 0;

  const totalClosedContractsValue = financials.reduce((sum, f) => sum + f.total_value, 0);
  const totalReceivedCash = financials.filter(f => f.status === 'pago_completo').reduce((sum, f) => sum + f.paid_value, 0);
  const totalPendingCash = financials.reduce((sum, f) => sum + f.pending_value, 0);

  const averageContractPrice = financials.length > 0
    ? Math.round(totalClosedContractsValue / financials.length)
    : 0;

  // 2. Charts Data preparation
  // Chart A: Financial received vs pending comparing
  const financeChartData = [
    { name: 'Recebido', valor: totalReceivedCash, fill: '#10b981' },
    { name: 'Pendente', valor: totalPendingCash, fill: '#f59e0b' }
  ];

  // Chart B: Projects completed ratio
  const completedProjects = projects.filter(p => p.status === 'entregue' || p.status === 'finalizado').length;
  const ongoingProjects = projects.length - completedProjects;

  const projectChartData = [
    { name: 'Concluído', value: completedProjects, fill: '#10b981' },
    { name: 'Em Desenvolvimento', value: ongoingProjects, fill: '#3b82f6' }
  ];

  // Chart C: Leads by CRM columns distribution
  const crmDistData = [
    { name: 'Novo Lead', valor: leads.filter(l => l.status === 'novo_lead').length },
    { name: 'Abordado', valor: leads.filter(l => l.status === 'mensagem_enviada').length },
    { name: 'Respondeu', valor: leads.filter(l => l.status === 'respondeu').length },
    { name: 'Interessado', valor: leads.filter(l => l.status === 'interessado').length },
    { name: 'Ganho', valor: convertedLeadsCount },
    { name: 'Perdido', valor: lostLeadsCount }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header and Subtitles */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Relatórios de Desempenho</h1>
        <p className="text-slate-400 text-sm">Visão consolidada da agência em tempo real: conversão de faturamento, andamento de sprint e análise de CRM.</p>
      </div>

      {/* Grid statistics highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Metric Card 1 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-3">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-extrabold uppercase tracking-wider block">Conversão Geral (Leads)</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <span className="text-2xl font-mono text-white font-extrabold">{leadConversionRatio}%</span>
            <div className="flex gap-4 text-[10.5px] text-slate-400 mt-2">
              <span>Ganhas: <strong className="text-green-400">{convertedLeadsCount}</strong></span>
              <span>Perdidas: <strong className="text-red-400">{lostLeadsCount}</strong></span>
              <span>Total: <strong className="text-slate-300">{totalLeadsCount}</strong></span>
            </div>
          </div>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-3">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-extrabold uppercase tracking-wider block">Tíquete Médio de Venda</span>
            <DollarSign className="w-4 h-4 text-blue-500" />
          </div>
          <div>
            <span className="text-2xl font-mono text-white font-extrabold">R$ {averageContractPrice.toLocaleString('pt-BR')}</span>
            <p className="text-[10px] text-slate-500 mt-1.5 font-bold uppercase tracking-wider">Calculado sobre {financials.length} contratos ativos</p>
          </div>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-3">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-extrabold uppercase tracking-wider block">Faturamento Estimado GERAL</span>
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <span className="text-2xl font-mono text-white font-extrabold">R$ {totalClosedContractsValue.toLocaleString('pt-BR')}</span>
            <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2">
              <span>Recebido: <strong className="text-emerald-400">R$ {totalReceivedCash.toLocaleString('pt-BR')}</strong></span>
            </div>
          </div>
        </div>

      </div>

      {/* Grid of Analytical charts representation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Visual Graph 1: CRM funnel distribution block */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Distribuição por Colunas do CRM</h3>
            <p className="text-[10.5px] text-slate-500">Quantidade absoluta de leads em prospecção ativa em cada estágio.</p>
          </div>

          <div className="h-64 font-mono text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crmDistData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                />
                <Bar dataKey="valor" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual Graph 2: Financial Comparison Bar diagram */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Saúde Financeira da Agência</h3>
            <p className="text-[10.5px] text-slate-500">Comparativo entre valores faturados em caixa contra saldo a vencer.</p>
          </div>

          <div className="h-64 font-mono text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financeChartData} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="valor" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual Chart 3: Circle pipeline deliveries */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Sprint Operacional (Projetos)</h3>
            <p className="text-[10.5px] text-slate-500 font-medium">Divisão percentual de contratos finalizados contra esteira em andamento.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around h-64 text-xs">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={projectChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={3}
                  >
                    {projectChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-2 shrink-0">
              {projectChartData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-slate-300 font-medium">{item.name}: <strong>{item.value}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Section 4: Operational Ratios list */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider border-b border-slate-800 pb-2">Relações Críticas de Prospecção</h3>
          
          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between items-center p-3 bg-slate-950/40 rounded border border-slate-850">
              <span className="text-slate-400 font-medium">Total de Propostas Enviadas:</span>
              <span className="font-mono font-extrabold text-slate-250">{proposals.length} propostas</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-950/40 rounded border border-slate-850">
              <span className="text-slate-400 font-medium">Propostas Aceitas (Crescimento):</span>
              <span className="font-mono font-extrabold text-emerald-400">{proposals.filter(p => p.status === 'aceita').length} fechamentos</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-950/40 rounded border border-slate-850">
              <span className="text-slate-400 font-medium font-semibold">Tamanho do catálogo ativo:</span>
              <span className="font-mono font-extrabold text-blue-400">{services.length} escopos mapeados</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
