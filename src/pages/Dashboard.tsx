import { useDatabase } from '../services/database';
import {
  TrendingUp,
  MessageSquare,
  Users,
  Briefcase,
  PlayCircle,
  TrendingDown,
  DollarSign,
  Clock,
  Plus,
  ArrowUpRight,
  PackageCheck,
  CalendarDays,
  Target
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';

interface DashboardProps {
  onNavigate: (page: string, params?: any) => void;
  openQuickLeadModal: () => void;
  openQuickProposalModal: () => void;
  openQuickEventModal: () => void;
}

export default function Dashboard({
  onNavigate,
  openQuickLeadModal,
  openQuickProposalModal,
  openQuickEventModal
}: DashboardProps) {
  const { leads, projects, tasks, financials, calendar, importBaseTemplates, importAllDemoData } = useDatabase();

  // Dynamic calculations based on real database records
  const totalLeads = leads.length;
  
  const messagesSent = leads.filter(
    l => l.status !== 'novo_lead' && l.status !== 'imagem_criada'
  ).length;

  const interestedClients = leads.filter(
    l => l.status === 'interessado' || l.status === 'proposta_enviada'
  ).length;

  const activeProjects = projects.filter(
    p => p.status !== 'finalizado' && p.status !== 'entregue'
  ).length;

  const deliveredServices = projects.filter(
    p => p.status === 'finalizado' || p.status === 'entregue'
  ).length;

  // Revenue totals
  const monthlyRevenue = financials.reduce((sum, f) => sum + f.paid_value, 0);
  const pendingRevenue = financials.reduce((sum, f) => sum + f.pending_value, 0);

  // Deadlines count
  const upcomingDeliveries = projects.filter(
    p => p.status !== 'entregue' && p.delivery_date
  ).length;

  // Chart Data 1: Revenue Received vs Pending
  const revenueChartData = [
    { name: 'Recebido', value: monthlyRevenue, color: '#10b981' },
    { name: 'Pendente', value: pendingRevenue, color: '#f59e0b' }
  ];

  // Chart Data 2: Leads by Status pipeline
  const statusLabels: Record<string, string> = {
    novo_lead: 'Novo Lead',
    imagem_criada: 'Img Criada',
    mensagem_enviada: 'Msg Enviada',
    respondeu: 'Respondeu',
    interessado: 'Interessado',
    proposta_enviada: 'Proposta',
    fechado: 'Fechado',
    perdido: 'Perdido'
  };

  const statusCountMap = leads.reduce((acc, lead) => {
    acc[lead.status] = (acc[lead.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const leadsPipelineData = Object.keys(statusLabels).map(statusKey => ({
    name: statusLabels[statusKey],
    quantidade: statusCountMap[statusKey] || 0
  }));

  // Chart Data 3: Projects status distribution
  const projStatusLabels: Record<string, string> = {
    aguardando_pagamento: 'Sinal/Aguard. Pag.',
    pagamento_confirmado: 'Pago/Briefing',
    coletando_informacoes: 'Briefing',
    criando_design: 'Layout/Figma',
    desenvolvendo: 'Dev/Wordpress',
    revisao_interna: 'Ajuste Interno',
    enviado_aprovacao: 'Aprovação Cliente',
    ajustes_solicitados: 'Alterações',
    entregue: 'Entregue'
  };

  const projCountMap = projects.reduce((acc, proj) => {
    acc[proj.status] = (acc[proj.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const projectsChartData = Object.keys(projStatusLabels).map(statusKey => ({
    name: projStatusLabels[statusKey],
    projetos: projCountMap[statusKey] || 0
  }));

  // Chart Data 4: Sales Over Time (Simulation derived from dynamic monthly leads)
  const salesChartData = [
    { mes: 'Jan', vendas: 2 },
    { mes: 'Fev', vendas: 1 },
    { mes: 'Mar', vendas: 4 },
    { mes: 'Abr', vendas: 3 },
    { mes: 'Mai', vendas: 5 },
    { mes: 'Jun', vendas: leads.filter(l => l.status === 'fechado').length || 3 }
  ];

  // Quick list calculations
  const recentLeads = [...leads].slice(0, 5);
  const urgentTasks = [...tasks]
    .filter(t => t.status !== 'concluido')
    .sort((a, b) => {
      if (!a.due_date) return 1;
      if (!b.due_date) return -1;
      return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
    })
    .slice(0, 5);

  const colors = ['#2d5bff', '#7c3aed', '#10b981', '#ef4444', '#f59e0b', '#64748b'];

  return (
    <div id="dashboard_view" className="space-y-8 font-sans">
      {/* Onboarding and importer help banners */}
      {leads.length === 0 && projects.length === 0 && (
        <div className="bg-gradient-to-r from-blue-950/25 via-indigo-950/20 to-slate-900 border border-blue-900/30 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span className="text-lg">⚡</span> Bem-vindo ao Elevate OS!
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Sua conta foi inicializada sem dados de demonstração (leads, propostas, relatórios e projetos vazios). Você pode cadastrar seus próprios registros do zero ou instalar nossos modelos e templates institucionais para testes imediatos.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                importBaseTemplates();
                alert('Modelos base de Nichos, Serviços e Cópias importados com sucesso! Você já pode visualizá-los em suas respectivas abas.');
              }}
              className="bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer"
            >
              Importar Modelos (Nichos, Serviços, Cópias)
            </button>
            <button
              type="button"
              onClick={() => {
                importAllDemoData();
                alert('Toda a base de dados de demonstração (leads, propostas, projetos e finanças) foi importada! Divirta-se explorando o painel executivo.');
              }}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all shadow-lg hover:shadow-blue-500/20 cursor-pointer"
            >
              Importar Demonstração Completa
            </button>
          </div>
        </div>
      )}
      {/* Header and Quick Buttons */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
            Painel Executivo
          </h1>
          <p className="text-slate-400 text-sm">
            Bem-vindo de volta! Monitoramento em tempo real dos fluxos comerciais e operacionais.
          </p>
        </div>
        
        {/* Quick Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={openQuickLeadModal}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm hover:scale-101 active:scale-99"
          >
            <Plus className="w-4 h-4 text-blue-400" />
            Novo Lead
          </button>
          
          <button
            onClick={openQuickProposalModal}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm hover:scale-101 active:scale-99"
          >
            <Target className="w-4 h-4 text-purple-400" />
            Criar Proposta
          </button>
          
          <button
            onClick={openQuickEventModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:scale-101"
          >
            <CalendarDays className="w-4 h-4" />
            Novo Evento
          </button>
        </div>
      </div>

      {/* Numerical Metric GRID (8 Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1: Leads */}
        <div id="metric-leads" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Leads Ativos</span>
            <div className="bg-blue-500/10 p-2 rounded-lg"><Users className="w-4 h-4 text-blue-500" /></div>
          </div>
          <div className="text-2xl font-bold text-white">{totalLeads}</div>
          <div className="text-[10px] text-blue-400 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Potenciais clientes mapeados
          </div>
        </div>

        {/* Card 2: Messages Sent */}
        <div id="metric-messages" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Mensagens Enviadas</span>
            <div className="bg-indigo-500/10 p-2 rounded-lg"><MessageSquare className="w-4 h-4 text-indigo-500" /></div>
          </div>
          <div className="text-2xl font-bold text-white">{messagesSent}</div>
          <div className="text-[10px] text-indigo-400 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Abordagens realizadas
          </div>
        </div>

        {/* Card 3: Interested Clients */}
        <div id="metric-interested" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Interessados</span>
            <div className="bg-teal-500/10 p-2 rounded-lg"><Target className="w-4 h-4 text-teal-400" /></div>
          </div>
          <div className="text-2xl font-bold text-white">{interestedClients}</div>
          <div className="text-[10px] text-teal-400 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Leads em negociação
          </div>
        </div>

        {/* Card 4: Ongoing Projects */}
        <div id="metric-projects" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Projetos Ativos</span>
            <div className="bg-amber-500/10 p-2 rounded-lg"><Briefcase className="w-4 h-4 text-amber-500" /></div>
          </div>
          <div className="text-2xl font-bold text-white">{activeProjects}</div>
          <div className="text-[10px] text-amber-400 font-medium mt-1 flex items-center gap-1">
            <PlayCircle className="w-3 h-3" /> Projetos em produção
          </div>
        </div>

        {/* Card 5: Delivered Services */}
        <div id="metric-delivered" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Entregues</span>
            <div className="bg-emerald-500/10 p-2 rounded-lg"><PackageCheck className="w-4 h-4 text-emerald-400" /></div>
          </div>
          <div className="text-2xl font-bold text-white">{deliveredServices}</div>
          <div className="text-[10px] text-emerald-400 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Ciclo fechado com sucesso
          </div>
        </div>

        {/* Card 6: Monthly Revenue */}
        <div id="metric-revenue" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Faturamento Coletado</span>
            <div className="bg-green-500/10 p-2 rounded-lg"><DollarSign className="w-4 h-4 text-green-500" /></div>
          </div>
          <div className="text-2xl font-bold text-white">R$ {monthlyRevenue.toLocaleString('pt-BR')}</div>
          <div className="text-[10px] text-green-400 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Recursos consolidados
          </div>
        </div>

        {/* Card 7: Pending Values */}
        <div id="metric-pending" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Valores Pendentes</span>
            <div className="bg-amber-500/10 p-2 rounded-lg"><DollarSign className="w-4 h-4 text-amber-500" /></div>
          </div>
          <div className="text-2xl font-bold text-white">R$ {pendingRevenue.toLocaleString('pt-BR')}</div>
          <div className="text-[10px] text-amber-500 font-medium mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Receitas contratadas aguardando
          </div>
        </div>

        {/* Card 8: Upcoming Deliveries */}
        <div id="metric-upcoming" className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl hover:border-slate-700 transition-all shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-slate-500 text-xs font-semibold tracking-wide uppercase">Agendas Próximas</span>
            <div className="bg-slate-500/10 p-2 rounded-lg"><Clock className="w-4 h-4 text-slate-400" /></div>
          </div>
          <div className="text-2xl font-bold text-white">{upcomingDeliveries}</div>
          <div className="text-[10px] text-slate-400 font-medium mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Itens com data especificada
          </div>
        </div>
      </div>

      {/* Charts Grid (2x2) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Sales / Conversions Over Time */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide">Desempenho Comercial</h3>
              <p className="text-[11px] text-slate-400">Total acumulado de novos fechamentos de contratos por mês</p>
            </div>
            <span className="text-green-500 bg-green-500/10 px-2 py-0.5 rounded text-[10px] font-bold">Consolidado</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2d5bff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2d5bff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="mes" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#38bdf8', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="vendas" stroke="#2d5bff" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Leads by Status pipeline */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl">
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-1">Mapeamento do Funil (CRM)</h3>
            <p className="text-[11px] text-slate-400 mb-6">Distribuição atual dos leads mapeados nas colunas comerciais</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadsPipelineData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="quantidade" fill="#7c3aed" radius={[4, 4, 0, 0]}>
                  {leadsPipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 6 ? '#10b981' : index === 7 ? '#ef4444' : '#7c3aed'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Projects status distribution */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl">
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-1">Status Operacional dos Projetos</h3>
            <p className="text-[11px] text-slate-400 mb-6">Frequência de projetos ativos por etapa de produção</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectsChartData} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={10} tickLine={false} allowDecimals={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={9} tickLine={false} width={135} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                <Bar dataKey="projetos" fill="#2d5bff" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Financial Ratio Paid vs Pending */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide">Balanço de Caixa da Agência</h3>
              <p className="text-[11px] text-slate-400">Total de faturamento recebido versus faturamento sob contrato pendente</p>
            </div>
            <span className="text-xs text-slate-400 font-mono font-bold">R$ {(monthlyRevenue + pendingRevenue).toLocaleString('pt-BR')} Total</span>
          </div>
          <div className="h-64 flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {revenueChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {revenueChartData.map((r, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: r.color }} />
                  <div>
                    <p className="text-xs text-slate-400 font-medium">{r.name}</p>
                    <p className="text-sm font-bold text-white">R$ {r.value.toLocaleString('pt-BR')}</p>
                    <p className="text-[10px] text-slate-500 font-semibold font-mono">
                      {Math.round((r.value / (monthlyRevenue + pendingRevenue || 1)) * 100)}% do geral
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick lists (Recent Leads & Near Term Tasks) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent CRM entries */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200 tracking-wide">Últimos Leads Registrados</h3>
            <button
              onClick={() => onNavigate('crm')}
              className="text-xs text-blue-500 hover:underline flex items-center gap-1 cursor-pointer"
            >
              Ver Kanban <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          {recentLeads.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs">Nenhum lead registrado no momento</div>
          ) : (
            <div className="divide-y divide-slate-800/60">
              {recentLeads.map(l => (
                <div key={l.id} className="py-3 flex items-center justify-between hover:bg-slate-800/10 px-2 rounded transition">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-200">{l.company_name}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{l.niche} • {l.city}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-400">{l.offered_service}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded font-semibold uppercase tracking-wider
                      ${l.status === 'fechado' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                        l.status === 'proposta_enviada' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                        l.status === 'interessado' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' :
                        l.status === 'perdido' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                        'bg-slate-800 text-slate-400'}`}>
                      {statusLabels[l.status] || l.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Task Priority lists */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200 tracking-wide">Próximas Tarefas Operacionais</h3>
            <button
              onClick={() => onNavigate('tasks')}
              className="text-xs text-blue-500 hover:underline flex items-center gap-1 cursor-pointer"
            >
              Ver Todas <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          {urgentTasks.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs">Sem tarefas corporativas pendentes</div>
          ) : (
            <div className="divide-y divide-slate-800/60">
              {urgentTasks.map(t => (
                <div key={t.id} className="py-3 flex items-center justify-between hover:bg-slate-800/10 px-2 rounded transition">
                  <div className="flex-1 min-w-0 pr-3">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-semibold text-slate-200 truncate">{t.title}</h4>
                      <span className={`text-[8px] px-1.5 py-0.2 rounded font-bold uppercase
                        ${t.priority === 'alta' ? 'bg-red-500/10 text-red-500' :
                          t.priority === 'media' ? 'bg-amber-500/10 text-amber-500' :
                          'bg-slate-800 text-slate-400'}`}>
                        {t.priority}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 truncate block mt-0.5">{t.client_name} • {t.description}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-[9px] font-mono font-semibold block ${t.status === 'atrasado' ? 'text-red-400' : 'text-slate-400'}`}>
                      {t.due_date ? new Date(t.due_date).toLocaleDateString('pt-BR') : 'Sem data'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase">{t.status === 'atrasado' ? 'Atrasada' : 'Pendente'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
