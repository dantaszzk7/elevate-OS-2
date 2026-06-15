import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Task, PriorityType, TaskStatus } from '../types';
import {
  ListTodo,
  Plus,
  Search,
  Filter,
  CheckCircle,
  MoreVertical,
  Edit2,
  Trash2,
  User,
  Calendar,
  AlertOctagon,
  Layers,
  ClipboardList,
  AlertCircle
} from 'lucide-react';

interface TasksProps {
  onEditTask: (task: Task) => void;
  openCreateTaskModal: () => void;
}

export default function Tasks({ onEditTask, openCreateTaskModal }: TasksProps) {
  const { tasks, deleteTask, toggleTaskCompletion } = useDatabase();
  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'overdue' | 'concluded'>('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const todayStr = '2026-06-14'; // Focused around seed data datetime
  const todayDate = new Date(todayStr);

  const getDayDiff = (dueDateStr: string | null | undefined): number => {
    if (!dueDateStr) return 999;
    const due = new Date(dueDateStr);
    const timeDiff = due.getTime() - todayDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  };

  // Organize and filter tasks based on active category
  const filteredTasks = tasks.filter(task => {
    // 1. Text Search matching
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.client_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    // 2. Priority match
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

    if (!matchesSearch || !matchesPriority) return false;

    // 3. Tab matching splits
    if (activeTab === 'concluded') {
      return task.status === 'concluido';
    }

    if (task.status === 'concluido') return false; // Hide from pending tabs

    const diff = getDayDiff(task.due_date);

    if (activeTab === 'overdue') {
      return diff < 0 || task.status === 'atrasado';
    }
    if (activeTab === 'today') {
      return diff === 0 || task.status === 'em_andamento';
    }
    if (activeTab === 'week') {
      return diff >= 0 && diff <= 7;
    }

    return true;
  });

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Excluir permanentemente a tarefa "${title}"?`)) {
      deleteTask(id);
    }
  };

  const getTabLabelCount = (tabId: typeof activeTab) => {
    return tasks.filter(task => {
      if (tabId === 'concluded') {
        return task.status === 'concluido';
      }
      if (task.status === 'concluido') return false;

      const diff = getDayDiff(task.due_date);
      if (tabId === 'overdue') {
        return diff < 0 || task.status === 'atrasado';
      }
      if (tabId === 'today') {
        return diff === 0 || task.status === 'em_andamento';
      }
      if (tabId === 'week') {
        return diff >= 0 && diff <= 7;
      }
      return true;
    }).length;
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add action button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Afazeres Operacionais</h1>
          <p className="text-slate-400 text-sm">Controle ágil de microgestão interna da equipe por datas e criticidades.</p>
        </div>
        <button
          onClick={openCreateTaskModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Registrar Tarefa
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <ListTodo className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Organizador de Tarefas Limpo</h3>
            <p className="text-slate-400 text-xs">Nenhum afazer cadastrado ainda. Planeje sua rotina diária adicionando sua primeira tarefa operacional de prospecção ou entrega.</p>
          </div>
          <button
            onClick={openCreateTaskModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all mx-auto cursor-pointer shadow-md"
          >
            Registrar Primeira Tarefa
          </button>
        </div>
      ) : (
        <>
          {/* Navigation tabs selector */}
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex flex-wrap gap-1">
        {[
          { id: 'today', label: 'Hoje / Em Andamento' },
          { id: 'week', label: 'Esta Semana' },
          { id: 'overdue', label: 'Atrasadas' },
          { id: 'concluded', label: 'Concluídas' }
        ].map(tab => {
          const count = getTabLabelCount(tab.id as any);
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
                ${activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold
                ${activeTab === tab.id ? 'bg-slate-900/30 text-white' : 'bg-slate-950 text-slate-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter and search bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-3 shadow-md">
        
        {/* Text Search input */}
        <div className="relative flex-grow">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por título da tarefa, empresa / cliente, notas operacionais..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
          />
        </div>

        {/* Priority dropdown select */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs shrink-0">
          <Filter className="w-3.5 h-3.5 text-blue-400" />
          <select
            value={priorityFilter}
            onChange={e => setPriorityFilter(e.target.value)}
            className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
          >
            <option value="all" className="bg-slate-900 text-white">Todas as Prioridades</option>
            <option value="alta" className="bg-slate-900 text-white">Alta Prioridade</option>
            <option value="media" className="bg-slate-900 text-white">Média Prioridade</option>
            <option value="baixa" className="bg-slate-900 text-white">Baixa Prioridade</option>
          </select>
        </div>

      </div>

      {/* Tasks listing display */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
        {filteredTasks.length === 0 ? (
          <div className="py-20 text-center text-slate-500 text-xs flex flex-col items-center justify-center">
            <ClipboardList className="w-10 h-10 text-slate-700 mb-3" />
            <span className="font-semibold block">Nenhuma tarefa localizada</span>
            <p className="text-[11px] text-slate-600 mt-0.5">Tudo limpo por aqui correspondente a esta guia.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-850">
            {filteredTasks.map(task => (
              <div
                key={task.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-slate-800/10 transition"
              >
                {/* Checkbox and core titles */}
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    checked={task.status === 'concluido'}
                    onChange={() => toggleTaskCompletion(task.id)}
                    className="w-5 h-5 rounded border-slate-800 text-blue-600 bg-slate-950 cursor-pointer mt-0.5"
                    title="Marcar como concluída"
                  />
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h4 className={`text-xs font-bold ${task.status === 'concluido' ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                        {task.title}
                      </h4>
                      <span className={`text-[8.5px] px-1.5 py-0.2 rounded font-black uppercase
                        ${task.priority === 'alta' ? 'bg-red-500/10 text-red-500' :
                          task.priority === 'media' ? 'bg-amber-500/10 text-amber-500' :
                          'bg-slate-950 text-slate-500'}`}>
                        {task.priority}
                      </span>
                    </div>
                    
                    <p className="text-[11px] text-slate-400 mt-1">{task.description}</p>
                    
                    <div className="flex items-center gap-4 text-[10.5px] text-slate-500 mt-2 font-medium">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-600" />
                        Cliente: <span className="text-slate-350 font-bold">{task.client_name}</span>
                      </span>
                      {task.project_id && (
                        <span className="bg-slate-950 border border-slate-850 rounded px-1.5 py-0.2 text-[9.5px] text-purple-400 font-semibold uppercase font-mono">
                          Projeto operacional
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Deadlines and settings triggers */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t border-slate-850/60 pt-3 sm:pt-0 sm:border-none font-mono">
                  <div className="text-left sm:text-right">
                    {task.due_date ? (
                      <span className={`text-xs font-bold leading-none block flex items-center gap-1.5 ${task.status === 'atrasado' || activeTab === 'overdue' ? 'text-red-400' : 'text-slate-300'}`}>
                        <Calendar className="w-3.5 h-3.5 text-slate-550" />
                        Rep: {new Date(task.due_date).toLocaleDateString('pt-BR')}
                      </span>
                    ) : (
                      <span className="text-slate-500 text-[10.5px]">Sem data</span>
                    )}
                    <span className="text-[9.5px] text-slate-550 font-bold uppercase block mt-0.5">Vencimento</span>
                  </div>

                  {/* Settings triggers */}
                  <div className="flex gap-1.5 mt-2">
                    <button
                      onClick={() => onEditTask(task)}
                      className="bg-slate-950 hover:bg-slate-850 border border-slate-850 text-slate-400 hover:text-white p-1.5 rounded-lg cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(task.id, task.title)}
                      className="bg-slate-950 hover:bg-red-950/20 border border-slate-850 text-slate-400 hover:text-red-500 p-1.5 rounded-lg cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
      </>
      )}
    </div>
  );
}
