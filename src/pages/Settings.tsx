import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import {
  Settings as SettingsIcon,
  Save,
  Building,
  Image as ImageIcon,
  Sliders,
  DollarSign,
  AlertTriangle,
  Contact,
  Phone,
  MessageSquare,
  Shield,
  HelpCircle,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Settings() {
  const { agencySettings, updateAgencySettings } = useDatabase();

  const [agencyName, setAgencyName] = useState(agencySettings.agency_name || 'Elevate Agency');
  const [logoUrl, setLogoUrl] = useState(agencySettings.logo_url || '');
  const [primaryColor, setPrimaryColor] = useState(agencySettings.primary_color || '#3b82f6');
  const [whatsappTemplate, setWhatsappTemplate] = useState(
    agencySettings.default_whatsapp_template ||
    'Olá {client}, notei que a {company} ainda não utiliza um canal de agendamentos automatizados. Desenvolvemos uma solução sob medida de {service} para atrair mais clientes.'
  );
  const [financialPix, setFinancialPix] = useState(agencySettings.pix_key || 'contato@elevatedigital.com');
  const [supportEmail, setSupportEmail] = useState(agencySettings.support_email || 'suporte@elevate.os');

  const [saving, setSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    setTimeout(() => {
      updateAgencySettings({
        agency_name: agencyName,
        logo_url: logoUrl,
        primary_color: primaryColor,
        default_whatsapp_template: whatsappTemplate,
        pix_key: financialPix,
        support_email: supportEmail
      });
      setSaving(false);
      alert('Configurações do Elevate OS sincronizadas e salvas com sucesso!');
    }, 800);
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-blue-500" />
          Ajustes do Elevate OS
        </h1>
        <p className="text-slate-400 text-sm">Gerencie o perfil institucional da agência, chaves de recebimento faturamento, cores de branding e regras operacionais.</p>
      </div>

      {/* Main Configurations Form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Columns (Inputs panels) */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Card 1: Identity Profile Parameters */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-blue-400" />
              Perfil da Agência Digital
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Razão Social da Agência</label>
                <input
                  type="text"
                  value={agencyName}
                  onChange={e => setAgencyName(e.target.value)}
                  className="w-full bg-slate-950 text-white px-3 py-2.5 rounded-lg border border-slate-850 hover:border-slate-700 outline-none focus:border-blue-500 transition-all font-semibold"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Caminho do Logo URL</label>
                <input
                  type="url"
                  value={logoUrl}
                  onChange={e => setLogoUrl(e.target.value)}
                  placeholder="https://sua-url-imagem.png"
                  className="w-full bg-slate-950 text-white px-3 py-2.5 rounded-lg border border-slate-850 hover:border-slate-700 outline-none focus:border-blue-500 transition-all font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Email Administrativo / Suporte</label>
                <input
                  type="email"
                  value={supportEmail}
                  onChange={e => setSupportEmail(e.target.value)}
                  className="w-full bg-slate-950 text-white px-3 py-2.5 rounded-lg border border-slate-850 hover:border-slate-700 outline-none focus:border-blue-500 transition-all font-medium"
                />
              </div>

              <div className="space-y-1.5 font-sans">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Cor de Destaque Visual</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={e => setPrimaryColor(e.target.value)}
                    className="w-10 h-9 bg-transparent border-none cursor-pointer outline-none shrink-0"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={e => setPrimaryColor(e.target.value)}
                    className="w-full bg-slate-950 text-white px-3 py-2 rounded-lg border border-slate-850 hover:border-slate-700 outline-none focus:border-blue-500 transition-all font-mono uppercase"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Outreach standard Template messages configuration */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-purple-400" />
              Template Geral de Prospecção Fria
            </h3>

            <div className="text-xs space-y-3">
              <label className="text-slate-500 font-bold uppercase text-[9px] block">Mensagem Base Padrão WhatsApp</label>
              <textarea
                value={whatsappTemplate}
                onChange={e => setWhatsappTemplate(e.target.value)}
                rows={4}
                className="w-full bg-slate-950 text-slate-200 px-3 py-2.5 rounded-lg border border-slate-850 hover:border-slate-700 outline-none focus:border-blue-500 transition-all font-mono text-[11.5px] leading-relaxed"
                placeholder="Insira as tags {client}, {company}, {service}, {niche} no texto..."
                required
              />
              
              <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-lg text-[10px] text-slate-500 italic space-y-1 leading-normal font-sans">
                <p className="font-bold text-slate-400 uppercase text-[8.5px] tracking-wider not-italic mb-1">Tags Dinâmicas Disponíveis:</p>
                <p>• <strong className="text-blue-400">&#123;client&#125;</strong>: Nome do responsável comercial mapeado</p>
                <p>• <strong className="text-blue-400">&#123;company&#125;</strong>: Nome do estabelecimento do prospect</p>
                <p>• <strong className="text-blue-400">&#123;service&#125;</strong>: Serviço estipulado para a abordagem</p>
                <p>• <strong className="text-blue-400">&#123;niche&#125;</strong>: Nicho de negócios do lead</p>
              </div>
            </div>
          </div>

          {/* Card 3: Financial Settings (Pix gateways) */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              Dados de Recebimento de Contrato
            </h3>

            <div className="text-xs space-y-3">
              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Chave de Cobrança PIX Principal (Envio Automático)</label>
                <input
                  type="text"
                  value={financialPix}
                  onChange={e => setFinancialPix(e.target.value)}
                  className="w-full bg-slate-950 text-white px-3 py-2.5 rounded-lg border border-slate-850 hover:border-slate-700 outline-none focus:border-blue-500 transition-all font-mono text-[11.5px]"
                  placeholder="EX: CNPJ, Telefone, Chave aleatória, etc."
                />
              </div>
              <span className="text-[10px] text-slate-500 block leading-normal">Esta chave Pix será adicionada por padrão no rodapé de cobranças de novas propostas comerciais geradas para facilidade do cliente.</span>
            </div>
          </div>

          {/* Form Save Button */}
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2 tracking-widest uppercase"
          >
            <Save className="w-4.5 h-4.5" />
            {saving ? 'Sincronizando...' : 'Sincronizar Ajustes'}
          </button>

        </div>

        {/* Right Column: Information security widgets & tips */}
        <div className="space-y-6">
          
          {/* Box A: Status active widget */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md text-xs space-y-3.5">
            <span className="text-slate-500 font-bold uppercase text-[9px] block">Status do Ambiente</span>
            
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
              <span>SISTEMA ATIVO (ONLINE)</span>
            </div>

            <div className="space-y-1 text-slate-400 font-semibold leading-relaxed">
              <p>Plataforma: <span className="text-white font-mono">Elevate OS v1.1.2</span></p>
              <p>Conexão Banco: <span className="text-blue-400 font-mono">Supabase/SQL Standalone</span></p>
              <p>Sessão ativa: <span className="text-white font-mono">Lucas Silva (Sócio-Admin)</span></p>
            </div>
          </div>

          {/* Box B: Best practices panel */}
          <div className="bg-indigo-950/10 border border-indigo-900/25 p-5 rounded-xl text-xs space-y-3">
            <span className="text-indigo-400 font-bold uppercase text-[9px] flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Dicas Técnicas de Prospecção
            </span>
            <p className="text-slate-400 leading-normal">
              Recomendamos preencher a chave Pix da agência e revisar o template geral antes de iniciar qualquer conversão WhatsApp. Quando o client abrir sua copy de abordagem fria, os dados parametrizados de Razão Social do estabelecimento dele e seu próprio serviço serão auto-montados de forma transparente.
            </p>
          </div>

        </div>

      </form>

    </div>
  );
}
