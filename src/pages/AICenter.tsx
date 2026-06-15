import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { AITool } from '../types';
import {
  Brain,
  Cpu,
  Bot,
  Sparkles,
  Search,
  Plus,
  Download,
  Copy,
  Check,
  Eye,
  Edit2,
  Trash2,
  Calendar,
  DollarSign,
  ExternalLink,
  X,
  Layers,
  Compass,
  AlertTriangle,
  Info
} from 'lucide-react';

const CATEGORIES = [
  'Criação de sistemas',
  'Programação',
  'Design',
  'Imagens',
  'Vídeos',
  'Copywriting',
  'Pesquisa',
  'Atendimento',
  'Organização',
  'Automação',
  'Apresentações',
  'Marketing',
  'Produtividade',
  'Outros'
];

const STATUSES = [
  { value: 'ativo', label: 'Ativa' },
  { value: 'testando', label: 'Testando' },
  { value: 'favorito', label: 'Favorita' },
  { value: 'pausado', label: 'Pausada' },
  { value: 'substituido', label: 'Substituída' },
  { value: 'nao_usar', label: 'Não usar' }
];

const PLAN_TYPES = [
  'Gratuita',
  'Freemium',
  'Paga',
  'Teste grátis',
  'Open source'
];

const PRIORITIES = [
  { value: 'alta', label: 'Alta' },
  { value: 'media', label: 'Média' },
  { value: 'baixa', label: 'Baixa' }
];

const SUGGESTED_SERVICES = [
  'Landing page',
  'Cardapio digital',
  'Sistema de agendamento',
  'CRM simples',
  'Sistema personalizado',
  'Copy de prospecção',
  'Criação de imagens',
  'Vídeos',
  'Apresentações'
];

export default function AICenter() {
  const { aiTools, addAITool, updateAITool, deleteAITool, importBaseTemplates } = useDatabase();

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPlan, setSelectedPlan] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');

  // Modal active states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Selected tool states
  const [currentTool, setCurrentTool] = useState<AITool | null>(null);

  // Clipboard copies trackers
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    category: 'Criação de sistemas',
    description: '',
    main_function: '',
    use_cases: '',
    services_related: '',
    tool_url: '',
    pricing_type: 'Gratuita',
    monthly_cost: 0,
    status: 'ativo',
    priority: 'media',
    prompts: '',
    example_usage: '',
    notes: ''
  });

  // Services related helper array
  const [selectedServicesList, setSelectedServicesList] = useState<string[]>([]);

  // Open creation modal
  const openCreateModal = () => {
    setFormData({
      name: '',
      category: 'Criação de sistemas',
      description: '',
      main_function: '',
      use_cases: '',
      services_related: '',
      tool_url: '',
      pricing_type: 'Gratuita',
      monthly_cost: 0,
      status: 'ativo',
      priority: 'media',
      prompts: '',
      example_usage: '',
      notes: ''
    });
    setSelectedServicesList([]);
    setIsCreateModalOpen(true);
  };

  // Open edit modal
  const openEditModal = (tool: AITool) => {
    setCurrentTool(tool);
    setFormData({
      name: tool.name || '',
      category: tool.category || 'Criação de sistemas',
      description: tool.description || '',
      main_function: tool.main_function || '',
      use_cases: tool.use_cases || '',
      services_related: tool.services_related || '',
      tool_url: tool.tool_url || '',
      pricing_type: tool.pricing_type || 'Gratuita',
      monthly_cost: tool.monthly_cost || 0,
      status: tool.status || 'ativo',
      priority: tool.priority || 'media',
      prompts: tool.prompts || '',
      example_usage: tool.example_usage || '',
      notes: tool.notes || ''
    });
    // Parse related services string into list
    const parsedServices = tool.services_related
      ? tool.services_related.split(',').map(s => s.trim()).filter(Boolean)
      : [];
    setSelectedServicesList(parsedServices);
    setIsEditModalOpen(true);
  };

  // Open detail modal
  const openDetailModal = (tool: AITool) => {
    setCurrentTool(tool);
    setIsDetailModalOpen(true);
  };

  // Toggle dynamic related services
  const handleServiceTagToggle = (service: string) => {
    setSelectedServicesList(prev => {
      const alreadySelected = prev.includes(service);
      if (alreadySelected) {
        return prev.filter(s => s !== service);
      } else {
        return [...prev, service];
      }
    });
  };

  // Handle Form submitting for create
  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    // Join related services tags to string
    const servicesString = selectedServicesList.join(', ');

    addAITool({
      ...formData,
      services_related: servicesString
    });

    setIsCreateModalOpen(false);
  };

  // Handle Form submitting for update
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTool || !formData.name) return;

    const servicesString = selectedServicesList.join(', ');

    updateAITool(currentTool.id, {
      ...formData,
      services_related: servicesString
    });

    setIsEditModalOpen(false);
    setCurrentTool(null);
  };

  // Delete AI tool
  const handleDeleteTool = (id: string, name: string) => {
    if (confirm(`Excluir permanentemente a inteligência artificial "${name}" da Central de IAs?`)) {
      deleteAITool(id);
      if (currentTool?.id === id) {
        setIsDetailModalOpen(false);
      }
    }
  };

  // Prompt copy to clipboard UI callback
  const handleCopyPrompt = (promptText: string | undefined, id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!promptText) return;

    navigator.clipboard.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Export AI center tools as local downloads file
  const handleExportData = () => {
    if (aiTools.length === 0) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(aiTools, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', 'central_de_ias_elevate.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Filter conditions
  const filteredTools = aiTools.filter(tool => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tool.description?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (tool.main_function?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (tool.prompts?.toLowerCase() || '').includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || tool.status === selectedStatus;
    const matchesPlan = selectedPlan === 'all' || tool.pricing_type === selectedPlan;
    const matchesPriority = selectedPriority === 'all' || tool.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesStatus && matchesPlan && matchesPriority;
  });

  // Calculate Metrics
  const totalTools = aiTools.length;
  const activeTools = aiTools.filter(t => t.status === 'ativo' || t.status === 'favorito').length;
  const favoriteTools = aiTools.filter(t => t.status === 'favorito').length;
  const premiumTools = aiTools.filter(t => t.pricing_type === 'Paga').length;
  const freeTools = aiTools.filter(t => t.pricing_type === 'Gratuita').length;

  const estimatedMonthlyCost = aiTools.reduce((acc, curr) => {
    if ((curr.pricing_type === 'Paga' || curr.pricing_type === 'Freemium') && curr.monthly_cost) {
      return acc + Number(curr.monthly_cost);
    }
    return acc;
  }, 0);

  // Helper badge color functions
  const getStatusBadge = (status: string | undefined) => {
    switch (status) {
      case 'favorito':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'ativo':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'testando':
        return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
      case 'pausado':
        return 'bg-slate-700/50 text-slate-400 border border-slate-700/80';
      case 'substituido':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'nao_usar':
        return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default:
        return 'bg-slate-800 text-slate-300 border border-slate-700';
    }
  };

  const getPriorityBadge = (priority: string | undefined) => {
    switch (priority) {
      case 'alta':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold';
      case 'media':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'baixa':
        return 'bg-slate-800 text-slate-400 border border-slate-700';
      default:
        return 'bg-slate-800 text-slate-400 border border-slate-700';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
            <Brain className="w-7 h-7 text-purple-400" />
            Central de IAs
          </h1>
          <p className="text-slate-400 text-sm">
            Organize as inteligências artificiais que ajudam a Elevate a criar, vender, automatizar e entregar melhor.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {totalTools > 0 && (
            <button
              onClick={handleExportData}
              title="Exportar base de dados das IAs"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Exportar Lista
            </button>
          )}
          <button
            onClick={openCreateModal}
            className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-950/30 hover:shadow-purple-900/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus className="w-4.5 h-4.5" />
            Nova IA
          </button>
        </div>
      </div>

      {totalTools > 0 && (
        /* Summary Metric Cards Panel */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-md space-y-2">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Total de IAs</span>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-slate-100">{totalTools}</span>
              <Bot className="w-5 h-5 text-purple-400/50" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-md space-y-2">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">IAs Ativas</span>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-emerald-400">{activeTools}</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-md space-y-2">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Favoritas</span>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-amber-400">{favoriteTools}</span>
              <Sparkles className="w-5 h-5 text-amber-400/50" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-md space-y-2">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Pagas / Premium</span>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-indigo-400">{premiumTools}</span>
              <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">Faturamento</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-md space-y-2">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Gratuitas</span>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-cyan-400">{freeTools}</span>
              <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">Sem Custo</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-md space-y-2 col-span-2 md:col-span-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Custo Mensal</span>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-rose-400">
                {estimatedMonthlyCost.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </span>
              <DollarSign className="w-5 h-5 text-rose-400/50" />
            </div>
          </div>
        </div>
      )}

      {/* Main interface area or Empty State */}
      {totalTools === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-5 my-10 animate-fade-in shadow-xl">
          <div className="bg-purple-500/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto">
            <Brain className="w-8 h-8 text-purple-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Nenhuma IA cadastrada ainda</h3>
            <p className="text-slate-400 text-xs">
              Sua central de inteligência está limpa. Adicione sua primeira ferramenta comercial ou carregue nossos modelos base completos de agência agora mesmo!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={openCreateModal}
              className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-md"
            >
              Cadastrar Primeira IA
            </button>
            <button
              onClick={() => {
                importBaseTemplates();
                alert('Modelos base da Elevate instalados com sucesso! Uma seleção das melhores Inteligências Artificiais prontas já foi carregada.');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer font-medium"
            >
              Importar Modelos Oficiais
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Controls: Search, filters */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md space-y-3">
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Text Search Input */}
              <div className="relative flex-grow">
                <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
                <input
                  type="text"
                  placeholder="Pesquisar por nome, descrição, função ou prompts..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none placeholder-slate-500 font-medium font-sans"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 text-xs cursor-pointer"
                  >
                    Limpar
                  </button>
                )}
              </div>

              {/* Filters block responsive Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:w-3/5">
                {/* Category select */}
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-[11px] rounded-xl px-2.5 py-2 focus:ring-1 focus:ring-purple-500 focus:outline-none cursor-pointer"
                >
                  <option value="all">📁 Categoria (Todas)</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                {/* Status select */}
                <select
                  value={selectedStatus}
                  onChange={e => setSelectedStatus(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-[11px] rounded-xl px-2.5 py-2 focus:ring-1 focus:ring-purple-500 focus:outline-none cursor-pointer"
                >
                  <option value="all">⚡ Status (Todos)</option>
                  {STATUSES.map(st => (
                    <option key={st.value} value={st.value}>
                      {st.label}
                    </option>
                  ))}
                </select>

                {/* Plan select */}
                <select
                  value={selectedPlan}
                  onChange={e => setSelectedPlan(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-[11px] rounded-xl px-2.5 py-2 focus:ring-1 focus:ring-purple-500 focus:outline-none cursor-pointer"
                >
                  <option value="all">💎 Plano (Todos)</option>
                  {PLAN_TYPES.map(p => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>

                {/* Priority select */}
                <select
                  value={selectedPriority}
                  onChange={e => setSelectedPriority(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-[11px] rounded-xl px-2.5 py-2 focus:ring-1 focus:ring-purple-500 focus:outline-none cursor-pointer"
                >
                  <option value="all">🎯 Prioridade (Todas)</option>
                  {PRIORITIES.map(pr => (
                    <option key={pr.value} value={pr.value}>
                      {pr.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Clear Filters helper row */}
            {(selectedCategory !== 'all' ||
              selectedStatus !== 'all' ||
              selectedPlan !== 'all' ||
              selectedPriority !== 'all' ||
              searchTerm) && (
              <div className="flex items-center justify-between text-slate-500 text-[10px] font-sans px-1">
                <span>
                  Resultados encontrados:{' '}
                  <strong className="text-slate-300">{filteredTools.length}</strong> de{' '}
                  <strong className="text-slate-400">{totalTools}</strong>
                </span>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSelectedStatus('all');
                    setSelectedPlan('all');
                    setSelectedPriority('all');
                  }}
                  className="text-purple-400 hover:text-purple-300 cursor-pointer underline flex items-center gap-1 font-semibold"
                >
                  Limpar todos os filtros ({[
                    selectedCategory !== 'all',
                    selectedStatus !== 'all',
                    selectedPlan !== 'all',
                    selectedPriority !== 'all',
                    searchTerm !== ''
                  ].filter(Boolean).length})
                </button>
              </div>
            )}
          </div>

          {filteredTools.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-12 text-center max-w-md mx-auto space-y-3">
              <div className="bg-slate-800 w-10 h-10 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Info className="w-5 h-5" />
              </div>
              <p className="text-slate-300 text-xs font-semibold">Nenhuma IA atende aos filtros aplicados.</p>
              <p className="text-slate-500 text-[10px] leading-relaxed">
                Tente redefinir seus filtros ou pesquise por outros termos como chaves e temas práticos.
              </p>
            </div>
          ) : (
            /* Cards listing */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map(tool => {
                const hasPrompt = !!tool.prompts;

                return (
                  <div
                    key={tool.id}
                    onClick={() => openDetailModal(tool)}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative flex flex-col justify-between hover:border-purple-500/40 transition-all duration-300 transform hover:-translate-y-0.5 group cursor-pointer"
                  >
                    <div className="space-y-3.5">
                      {/* Name / Category & Badges Row */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <h3 className="text-slate-100 font-bold text-sm tracking-tight group-hover:text-purple-400 transition-colors">
                            {tool.name}
                          </h3>
                          <span className="inline-block text-[10px] text-purple-400 uppercase font-semibold tracking-wide">
                            {tool.category}
                          </span>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${getStatusBadge(tool.status)}`}>
                            {STATUSES.find(s => s.value === tool.status)?.label || tool.status}
                          </span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded font-medium ${getPriorityBadge(tool.priority)}`}>
                            Prio: {PRIORITIES.find(p => p.value === tool.priority)?.label || tool.priority}
                          </span>
                        </div>
                      </div>

                      {/* Main Function / Short Description */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block tracking-wider">Função Principal</span>
                        <p className="text-slate-200 text-xs leading-relaxed font-sans font-medium line-clamp-2">
                          {tool.main_function || 'Função não descrita.'}
                        </p>
                        {tool.description && (
                          <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-2 italic pt-1">
                            {tool.description}
                          </p>
                        )}
                      </div>

                      {/* Pricing / Plan Badge */}
                      <div className="flex items-center gap-2 pt-1 border-t border-slate-800/60">
                        <span className="text-[10px] text-slate-500 capitalize">Plano:</span>
                        <span className="text-slate-200 text-[11px] font-bold">
                          {tool.pricing_type}
                        </span>
                        {tool.pricing_type === 'Paga' && tool.monthly_cost !== undefined && (
                          <span className="text-rose-400 text-[10px] font-bold block ml-auto">
                            {(tool.monthly_cost).toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            })}/mês
                          </span>
                        )}
                      </div>

                      {/* Services Related tags */}
                      {tool.services_related && (
                        <div className="space-y-1">
                          <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block">Serviços Relacionados</span>
                          <div className="flex flex-wrap gap-1.5">
                            {tool.services_related.split(',').map((s, idx) => {
                              const cleanTag = s.trim();
                              if (!cleanTag) return null;
                              return (
                                <span
                                  key={idx}
                                  className="bg-slate-950 text-slate-400 border border-slate-800 px-2 py-0.5 rounded text-[9px] font-semibold"
                                >
                                  {cleanTag}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action buttons list bottom card */}
                    <div className="flex items-center gap-1.5 pt-4.5 mt-5 border-t border-slate-800">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetailModal(tool);
                        }}
                        className="flex-1 bg-slate-800/80 hover:bg-slate-800 text-slate-300 py-1.5 rounded-lg text-[10px] font-semibold tracking-wide flex items-center justify-center gap-1 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Detalhar
                      </button>

                      {hasPrompt && (
                        <button
                          onClick={(e) => handleCopyPrompt(tool.prompts, tool.id, e)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            copiedId === tool.id
                              ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-slate-800/80 hover:bg-slate-850 text-purple-400 hover:text-purple-300'
                          }`}
                          title="Copiar prompt comercial útil"
                        >
                          {copiedId === tool.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copiar Prompt
                            </>
                          )}
                        </button>
                      )}

                      {tool.tool_url && (
                        <a
                          href={tool.tool_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          referrerPolicy="no-referrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 bg-slate-850 border border-slate-800 hover:border-purple-500/30 text-slate-400 hover:text-purple-400 rounded-lg transition-all"
                          title="Abrir link da ferramenta"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditModal(tool);
                        }}
                        className="p-1.5 bg-slate-850 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-blue-400 rounded-lg transition-all cursor-pointer"
                        title="Editar ferramenta"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteTool(tool.id, tool.name);
                        }}
                        className="p-1.5 bg-slate-850 border border-slate-800 hover:bg-rose-950/20 hover:border-rose-500/30 text-slate-400 hover:text-rose-400 rounded-lg transition-all cursor-pointer"
                        title="Deletar ferramenta"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* CREATE MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-purple-400" />
                Cadastrar Inteligência Artificial
              </h2>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Nome da ferramenta *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Claude 3.5 Sonnet"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>

                {/* Category select */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Categoria</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Descrição curta</label>
                <textarea
                  rows={2}
                  placeholder="Explique o que é a ferramenta de forma rápida..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium font-sans"
                />
              </div>

              {/* Main functional purpose / use cases */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Função Principal</label>
                  <input
                    type="text"
                    placeholder="Ex: Escrita de código e depuração analítica."
                    value={formData.main_function}
                    onChange={e => setFormData({ ...formData, main_function: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Casos de Uso na Elevate</label>
                  <input
                    type="text"
                    placeholder="Ex: Correção de bugs em React, refinar copies"
                    value={formData.use_cases}
                    onChange={e => setFormData({ ...formData, use_cases: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>
              </div>

              {/* Tool link */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Link de acesso da ferramenta</label>
                <div className="relative">
                  <ExternalLink className="absolute left-3.5 inset-y-0 text-slate-500 w-4.5 h-4.5 my-auto" />
                  <input
                    type="url"
                    placeholder="https://exemplo.com/ia"
                    value={formData.tool_url}
                    onChange={e => setFormData({ ...formData, tool_url: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 pl-10 pr-4 py-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>
              </div>

              {/* Pricing, Cost, Status, Priority */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Preço / Plano</label>
                  <select
                    value={formData.pricing_type}
                    onChange={e => setFormData({ ...formData, pricing_type: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {PLAN_TYPES.map(p => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Custo (R$ / mês)</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="0"
                    value={formData.monthly_cost || ''}
                    onChange={e => setFormData({ ...formData, monthly_cost: Number(e.target.value) })}
                    disabled={formData.pricing_type === 'Gratuita' || formData.pricing_type === 'Open source'}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500 disabled:opacity-40 disabled:cursor-not-allowed font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Status uso</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {STATUSES.map(st => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Prioridade</label>
                  <select
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {PRIORITIES.map(pr => (
                      <option key={pr.value} value={pr.value}>
                        {pr.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Services related selectors */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">
                  Serviços Relacionados da Elevate (Selecione quantos desejar)
                </label>
                <div className="flex flex-wrap gap-2.5 p-3.5 bg-slate-950 rounded-xl border border-slate-850">
                  {SUGGESTED_SERVICES.map(service => {
                    const isSelected = selectedServicesList.includes(service);
                    return (
                      <button
                        type="button"
                        key={service}
                        onClick={() => handleServiceTagToggle(service)}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-purple-600 border border-purple-500 text-white'
                            : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Helpful Prompts */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Prompts úteis recomendados</label>
                <textarea
                  rows={3}
                  placeholder="Insira os prompts comerciais ou gerbils de código mais eficazes que o time deve copiar e rodar..."
                  value={formData.prompts}
                  onChange={e => setFormData({ ...formData, prompts: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-mono"
                />
              </div>

              {/* Practical usage example */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Exemplo Prático de Uso (Elevate)</label>
                <input
                  type="text"
                  placeholder="Ex: Escrever prompts para site institucional de advogados."
                  value={formData.example_usage}
                  onChange={e => setFormData({ ...formData, example_usage: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                />
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Observações internas</label>
                <textarea
                  rows={2}
                  placeholder="Dicas extras de faturamento, fuso horário de testes, contas compartilhadas ou limites..."
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500 font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 hover:-translate-y-0.5 active:translate-y-0 transition-all text-white rounded-xl text-xs font-semibold cursor-pointer shadow-md shadow-purple-900/30"
                >
                  Cadastrar IA
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {isEditModalOpen && currentTool && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Edit2 className="w-4.5 h-4.5 text-blue-400" />
                Editar Inteligência Artificial
              </h2>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setCurrentTool(null);
                }}
                className="text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Nome da ferramenta *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Claude 3.5 Sonnet"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>

                {/* Category select */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Categoria</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Descrição curta</label>
                <textarea
                  rows={2}
                  placeholder="Explique o que é a ferramenta de forma rápida..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium font-sans"
                />
              </div>

              {/* Main function and Use cases */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Função Principal</label>
                  <input
                    type="text"
                    placeholder="Ex: Escrita de código e depuração analítica."
                    value={formData.main_function}
                    onChange={e => setFormData({ ...formData, main_function: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Casos de Uso na Elevate</label>
                  <input
                    type="text"
                    placeholder="Ex: Correção de bugs em React, refinar copies"
                    value={formData.use_cases}
                    onChange={e => setFormData({ ...formData, use_cases: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>
              </div>

              {/* Link */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Link de acesso da ferramenta</label>
                <div className="relative">
                  <ExternalLink className="absolute left-3.5 inset-y-0 text-slate-500 w-4.5 h-4.5 my-auto" />
                  <input
                    type="url"
                    placeholder="https://exemplo.com/ia"
                    value={formData.tool_url}
                    onChange={e => setFormData({ ...formData, tool_url: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 pl-10 pr-4 py-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                  />
                </div>
              </div>

              {/* Pricing, Cost, Status, Priority */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Preço / Plano</label>
                  <select
                    value={formData.pricing_type}
                    onChange={e => setFormData({ ...formData, pricing_type: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {PLAN_TYPES.map(p => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Custo (R$ / mês)</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="0"
                    value={formData.monthly_cost || ''}
                    onChange={e => setFormData({ ...formData, monthly_cost: Number(e.target.value) })}
                    disabled={formData.pricing_type === 'Gratuita' || formData.pricing_type === 'Open source'}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500 disabled:opacity-40 disabled:cursor-not-allowed font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Status uso</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {STATUSES.map(st => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block">Prioridade</label>
                  <select
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer font-medium"
                  >
                    {PRIORITIES.map(pr => (
                      <option key={pr.value} value={pr.value}>
                        {pr.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Services related selectors */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">
                  Serviços Relacionados da Elevate (Selecione quantos desejar)
                </label>
                <div className="flex flex-wrap gap-2.5 p-3.5 bg-slate-950 rounded-xl border border-slate-850">
                  {SUGGESTED_SERVICES.map(service => {
                    const isSelected = selectedServicesList.includes(service);
                    return (
                      <button
                        type="button"
                        key={service}
                        onClick={() => handleServiceTagToggle(service)}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-purple-600 border border-purple-500 text-white'
                            : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Helpful Prompts */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Prompts úteis recomendados</label>
                <textarea
                  rows={3}
                  placeholder="Insira os prompts comerciais ou gerbils de código mais eficazes que o time deve copiar e rodar..."
                  value={formData.prompts}
                  onChange={e => setFormData({ ...formData, prompts: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-mono"
                />
              </div>

              {/* Practical usage example */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Exemplo Prático de Uso (Elevate)</label>
                <input
                  type="text"
                  placeholder="Ex: Escrever prompts para site institucional de advogados."
                  value={formData.example_usage}
                  onChange={e => setFormData({ ...formData, example_usage: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                />
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block">Observações internas</label>
                <textarea
                  rows={2}
                  placeholder="Dicas extras de faturamento, fuso horário de testes, contas compartilhadas ou limites..."
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500 font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setCurrentTool(null);
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 hover:-translate-y-0.5 active:translate-y-0 transition-all text-white rounded-xl text-xs font-semibold cursor-pointer shadow-md shadow-blue-900/30"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAIL VIEW MODAL */}
      {isDetailModalOpen && currentTool && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6">
            
            {/* Header detail */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-100">{currentTool.name}</h2>
                  <span className="text-[10px] uppercase font-semibold text-purple-400 px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded">
                    {currentTool.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Cadastrada em: <strong className="text-slate-300">{new Date(currentTool.created_at).toLocaleDateString('pt-BR')}</strong>
                  {currentTool.updated_at && (
                    <>
                      {' '}| Última edição: <strong className="text-slate-300">{new Date(currentTool.updated_at).toLocaleDateString('pt-BR')}</strong>
                    </>
                  )}
                </p>
              </div>
              <button
                onClick={() => {
                  setIsDetailModalOpen(false);
                  setCurrentTool(null);
                }}
                className="text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-5">
              
              {/* Top stats badges */}
              <div className="grid grid-cols-3 gap-2 p-3 bg-slate-950 rounded-xl border border-slate-850">
                <div className="text-center p-2 border-r border-slate-800/60">
                  <span className="text-[9px] uppercase font-bold text-slate-500 block">Status de Uso</span>
                  <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1 ${getStatusBadge(currentTool.status)}`}>
                    {STATUSES.find(s => s.value === currentTool.status)?.label || currentTool.status}
                  </span>
                </div>
                <div className="text-center p-2 border-r border-slate-800/60 font-sans">
                  <span className="text-[9px] uppercase font-bold text-slate-500 block">Tipo do Plano</span>
                  <span className="block text-xs font-bold text-slate-200 mt-1">
                    {currentTool.pricing_type}
                    {currentTool.pricing_type === 'Paga' && currentTool.monthly_cost !== undefined && (
                      <span className="text-rose-400 text-[10px] block font-medium">
                        (R$ {currentTool.monthly_cost}/mês)
                      </span>
                    )}
                  </span>
                </div>
                <div className="text-center p-2">
                  <span className="text-[9px] uppercase font-bold text-slate-500 block">Prioridade</span>
                  <span className={`inline-block text-[10px] font-bold px-2 py-0.2 rounded mt-1 ${getPriorityBadge(currentTool.priority)}`}>
                    {PRIORITIES.find(p => p.value === currentTool.priority)?.label || currentTool.priority}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1 bg-slate-950/40 p-3 pb-4 rounded-xl border border-slate-850/60">
                <h4 className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Descrição Detalhada</h4>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {currentTool.description || 'Nenhuma descrição fornecida.'}
                </p>
              </div>

              {/* Function and use cases */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 p-3.5 bg-slate-950/40 rounded-xl border border-slate-850/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Para Que Serve</span>
                  <p className="text-slate-200 text-xs font-medium leading-relaxed">
                    {currentTool.main_function || 'Função principal não configurada.'}
                  </p>
                </div>
                <div className="space-y-1.5 p-3.5 bg-slate-950/40 rounded-xl border border-slate-850/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Como a Elevate Utiliza</span>
                  <p className="text-slate-200 text-xs font-medium leading-relaxed">
                    {currentTool.use_cases || 'Exemplos de uso comercial não configurados.'}
                  </p>
                </div>
              </div>

              {/* Practical Usage Example layout */}
              {currentTool.example_usage && (
                <div className="space-y-1 p-3 bg-slate-950/30 rounded-xl border border-slate-850/50">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Exemplo Prático</span>
                  <p className="text-slate-300 text-xs italic font-medium">
                    "{currentTool.example_usage}"
                  </p>
                </div>
              )}

              {/* Relations Tags */}
              {currentTool.services_related && (
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Serviços Onde Pode Ser Aplicada</span>
                  <div className="flex flex-wrap gap-2">
                    {currentTool.services_related.split(',').map((s, idx) => {
                      const tag = s.trim();
                      if (!tag) return null;
                      return (
                        <span
                          key={idx}
                          className="bg-slate-950 text-slate-300 border border-slate-805 px-3 py-1 rounded-xl text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Useful Prompts Copyboard Block */}
              {currentTool.prompts && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wide block">Prompts Salvos</span>
                    <button
                      onClick={() => handleCopyPrompt(currentTool.prompts, currentTool.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        copiedId === currentTool.id
                          ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-purple-600 hover:bg-purple-500 text-white shadow-sm'
                      }`}
                    >
                      {copiedId === currentTool.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copiado com Sucesso!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar Prompt Comercial
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3.5 bg-slate-950/80 rounded-xl text-xs text-slate-300 font-mono overflow-x-auto whitespace-pre-wrap select-all border border-slate-800 leading-relaxed ring-1 ring-purple-900/10">
                    {currentTool.prompts}
                  </pre>
                </div>
              )}

              {/* Notes */}
              {currentTool.notes && (
                <div className="space-y-1 bg-amber-500/5 p-3 rounded-xl border border-amber-500/10 flex gap-2 w-full">
                  <Info className="w-5 h-5 text-amber-500/70 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-amber-500 block">Observações de Uso</span>
                    <p className="text-slate-400 text-xs leading-relaxed font-sans font-medium">
                      {currentTool.notes}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Link & modal Actions footer */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-5 border-t border-slate-800">
              {currentTool.tool_url ? (
                <a
                  href={currentTool.tool_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-full sm:flex-1 bg-purple-600 hover:bg-purple-500 text-white py-2.5 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 text-center transition-all cursor-pointer shadow-lg shadow-purple-900/20 hover:-translate-y-0.5"
                >
                  <ExternalLink className="w-4 h-4" />
                  Abrir link oficial da Ferramenta
                </a>
              ) : (
                <div className="w-full sm:flex-1 text-slate-500 text-xs py-2 text-center italic">
                  Nenhum link de acesso cadastrado para essa ferramenta.
                </div>
              )}
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    openEditModal(currentTool);
                  }}
                  className="flex-1 sm:flex-initial px-4 py-2 bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-blue-300 border border-slate-705 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Editar Dados
                </button>
                <button
                  onClick={() => handleDeleteTool(currentTool.id, currentTool.name)}
                  className="flex-1 sm:flex-initial px-4 py-2 bg-slate-800/40 hover:bg-rose-950/30 text-rose-400 hover:text-rose-300 border border-rose-500/10 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Excluir IA
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
