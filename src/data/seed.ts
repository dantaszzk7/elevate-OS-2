import {
  Lead,
  Copy,
  Niche,
  Service,
  Project,
  Task,
  FinancialRecord,
  LibraryItem,
  CalendarEvent,
  AgencySettings,
  Proposal,
  AITool
} from '../types';

export const INITIAL_AGENCY_SETTINGS: AgencySettings = {
  id: 'agency-settings-1',
  agency_name: 'Elevate',
  logo_url: '',
  primary_color: '#2563EB',
  whatsapp: '+55 11 99999-9999',
  instagram: '@elevate.agencia',
  email: 'contato@elevate.com.br',
  payment_info: 'PIX: CNPJ - 00.322.000/0001-99 (Banco Inter)',
  default_messages: {
    approach: 'Olá {client}, notei que a {company} está fazendo um ótimo trabalho, mas sinto que podemos aumentar o número de clientes otimizando seu posicionamento digital com {service}. Podemos bater um papo de 10 min?',
    follow_up: 'Olá {client}, tudo bem? Dando uma olhada rápida no seu setor de {niche}, vi que seus concorrentes estão avançando. Fiz e salvei um mockup exclusivo para ilustrar como ficaria o seu novo {service}. Que tal analisarmos amanhã?',
    proposal_sent: 'Olá {client}, segue em anexo a proposta comercial para a {company}. Ela contempla toda a estratégia de {service} com foco em escala.'
  },
  default_whatsapp_template: 'Olá {client}, notei que a {company} está fazendo um ótimo trabalho, mas sinto que podemos aumentar o número de clientes otimizando seu posicionamento digital com {service}. Podemos bater um papo de 10 min?',
  pix_key: 'PIX: CNPJ - 00.322.000/0001-99 (Banco Inter)',
  support_email: 'contato@elevate.com.br',
  created_at: new Date('2026-01-01').toISOString(),
  updated_at: new Date('2026-06-14').toISOString()
};

export const INITIAL_NICHES: Niche[] = [
  {
    id: 'niche-barbearia',
    name: 'Barbearia',
    recommended_product: 'Site de agendamento online + Instagram estratégico',
    light_pain: 'Clientes esquecem horário ou congestionam o WhatsApp para agendar',
    main_benefit: 'Praticidade total, barbearia rodando sozinha 24h e aumento do ticket médio com combos',
    ideal_image_type: 'Mockup sofisticado de celular mostrando painel de agendamento com cortes de cabelo elegantes',
    recommended_copy: 'Corte o gargalo de atendimento! Seu cliente agenda em 30 segundos, você recebe confirmação automática e nunca mais perde um cliente na espera.',
    suggested_price: 'R$ 297 a R$ 497 mensal',
    upsell: 'Recuperação automática de clientes inativos por SMS/WhatsApp',
    notes: 'Nicho muito visual, preza por fotos escuras e refinadas.',
    created_at: new Date('2026-01-10').toISOString(),
    updated_at: new Date('2026-01-10').toISOString()
  },
  {
    id: 'niche-dentista',
    name: 'Dentista / Odontologia',
    recommended_product: 'Landing Page estética de alta conversão + Campanhas de tráfego local',
    light_pain: 'Agenda vazia, atrai apenas curiosos de convênios baratos pelo GoogleMaps',
    main_benefit: 'Atrair leads de alta renda prontos para tratamentos premium (implantes, facetas de resina, Invisalign)',
    ideal_image_type: 'Mockup 3D de iPad e iPhone mostrando uma LP minimalista em cores verde-água ou dourado.',
    recommended_copy: 'Seja referência na sua região! Construímos um funil que seleciona pacientes com poder aquisitivo alto, focando apenas em procedimentos de alta margem.',
    suggested_price: 'R$ 397 a R$ 597 mensal',
    upsell: 'Campanha integrada de clareamento no aniversário do cliente',
    notes: 'Gosta de segurança e autoridade técnica. Regras do CRO devem ser respeitadas.',
    created_at: new Date('2026-01-11').toISOString(),
    updated_at: new Date('2026-01-11').toISOString()
  },
  {
    id: 'niche-advogado',
    name: 'Advogado / Advocacia',
    recommended_product: 'Landing Page institucional segura + Google Ads focado em intenção',
    light_pain: 'Dificuldade de prospectar clientes corporativos mantendo o código de ética da OAB',
    main_benefit: 'Aparecer primeiro quando o cliente pesquisa pela urgência exata jurídica no Google',
    ideal_image_type: 'Notebook mostrando site elegante com tons azul marinho, brasão minimalista e fontes serifadas',
    recommended_copy: 'Apareça exatamente para quem precisa do seu suporte jurídico agora. LP estruturada de acordo com o código da OAB para autoridade imediata.',
    suggested_price: 'R$ 497 a R$ 797 mensal',
    upsell: 'Contrato de assessoria mensal preventiva',
    notes: 'Segurança absoluta e sobriedade visual.',
    created_at: new Date('2026-01-12').toISOString(),
    updated_at: new Date('2026-01-12').toISOString()
  },
  {
    id: 'niche-restaurante',
    name: 'Restaurante / Hamburgueria',
    recommended_product: 'Cardápio digital interativo com ordem direta no WhatsApp',
    light_pain: 'Altas taxas cobradas pelo iFood e atrasos na resposta no WhatsApp devido a pedidos manuais',
    main_benefit: 'Manter margem cheia sem pagar taxas de 12-27% para marketplaces externos',
    ideal_image_type: 'Mockup de Smartphone com fotos suculentas de hambúrguer e botão flutuante de finalizar no WhatsApp',
    recommended_copy: 'Livre-se das comissões abusivas! Seu cardápio digital próprio, rápido, intuitivo, reduzindo os erros humanos e dobrando o atendimento.',
    suggested_price: 'R$ 297 a R$ 397 mensal',
    upsell: 'Programa de fidelidade gamificado próprio',
    notes: 'Nicho focado em fotos ricas em cores quentes e apelo gustativo instantâneo.',
    created_at: new Date('2026-01-13').toISOString(),
    updated_at: new Date('2026-01-13').toISOString()
  },
  {
    id: 'niche-estetica',
    name: 'Clínica de Estética',
    recommended_product: 'Landing page focado em procedimentos + Campanhas no Instagram',
    light_pain: 'Pessoas agendam avaliação gratuita e desistem sem comparecer',
    main_benefit: 'Procedimentos de alto valor (toxina botulínica, Harmonização) fechados direto no funil',
    ideal_image_type: 'Mockup de celular focado em agendamento de toxina botulínica com design luxuoso',
    recommended_copy: 'Lotamos sua semana com avaliações qualificadas, reduzindo a taxa de no-show em até 70% com nossa cadência de lembretes integrados.',
    suggested_price: 'R$ 397 a R$ 597 mensal',
    upsell: 'Pacotes sazonais ou de recorrência corporal',
    notes: 'Incorpore o rosa queimado, off-white e dourado para transmitir sofisticação.',
    created_at: new Date('2026-01-14').toISOString(),
    updated_at: new Date('2026-01-14').toISOString()
  },
  {
    id: 'niche-academia',
    name: 'Academia / Studio Fitness',
    recommended_product: 'Página de vendas de planos + Instagram Ads local',
    light_pain: 'Alta evasão de alunos após os primeiros 3 meses de matrícula',
    main_benefit: 'Conversão massiva de curiosos em matrículas de plano semestral ou anual',
    ideal_image_type: 'Design agressivo de LP em mockup com energia e cores preto + neon amarelo',
    recommended_copy: 'Garanta estabilidade financeira. Atraia alunos locais qualificados para planos recorrentes de longa duração, aumentando a retenção imediata.',
    suggested_price: 'R$ 397 a R$ 697 mensal',
    upsell: 'Avaliação física digital automatizada',
    notes: 'Foco em energia, fotos de musculação e superação.',
    created_at: new Date('2026-01-15').toISOString(),
    updated_at: new Date('2026-01-15').toISOString()
  },
  {
    id: 'niche-loja-roupas',
    name: 'Loja de Roupas / Moda',
    recommended_product: 'Catálogo digital inteligente integrado',
    light_pain: 'Equipe do WhatsApp perde tempo respondendo "qual o preço?" e "tem desse tamanho?"',
    main_benefit: 'Catálogo otimizado onde o cliente seleciona cor e tamanho, enviando o carrinho pronto',
    ideal_image_type: 'Celular mockado mostrando coleção de roupas minimalista e botão de compra ágil',
    recommended_copy: 'Otimize suas vendedoras! O cliente entra no catálogo, filtra tamanhos disponíveis, adiciona e já chega com o pedido resumido no WhatsApp de fechamento.',
    suggested_price: 'R$ 297 a R$ 497 mensal',
    upsell: 'E-mail marketing semanal automatizado de novos drops',
    notes: 'Exige fotos impecáveis, limpas e com boa luz.',
    created_at: new Date('2026-01-16').toISOString(),
    updated_at: new Date('2026-01-16').toISOString()
  }
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'srv-lp-simples',
    name: 'Landing Page Simples',
    category: 'Desenvolvimento Web',
    description: 'Página única responsiva com seções essenciais de apresentação de oferta, depoimentos e CTA flutuante.',
    included_items: 'Estruturação de copy base, Layout no Figma, Desenvolvimento no WordPress/Vite, Otimização de SEO básico, Integração com WhatsApp',
    average_deadline: '5 d',
    base_price: 297,
    recommended_niches: 'Barbearia, Restaurante, Salão de Beleza, Mercearia',
    default_checklist: [
      'Receber informações do cliente',
      'Receber logo',
      'Receber WhatsApp',
      'Definir estrutura do serviço',
      'Criar texto',
      'Criar layout',
      'Desenvolver projeto',
      'Testar no celular',
      'Enviar prévia',
      'Fazer ajustes',
      'Entregar link final'
    ],
    possible_bonus: 'Hospedagem gratuita por 3 meses, criação de 1 criativo de Reels',
    created_at: new Date('2026-01-01').toISOString(),
    updated_at: new Date('2026-01-01').toISOString()
  },
  {
    id: 'srv-lp-profissional',
    name: 'Landing Page Profissional',
    category: 'Desenvolvimento Web',
    description: 'Página de alta performance focada em conversão profunda para negócios de alta receita, carregamento ultrarápido e copy persuasiva refinada.',
    included_items: 'Estudo de Persona, Copywriting profissional de alta conversão, Design Exclusivo Premium, Otimização de Velocidade (90+ mobile), Redicionamentos de Pixel Facebook/Google, LGPD de acordo',
    average_deadline: '10 d',
    base_price: 1200,
    recommended_niches: 'Dentista, Advogado, Clínica de Estética, Imobiliária, Mentoria, SaaS',
    default_checklist: [
      'Receber informações do cliente',
      'Receber logo',
      'Definir estrutura do projeto',
      'Escrever roteiro de copy profissional',
      'Aprovação da copy com cliente',
      'Desenvolver Layout no Figma corporativo',
      'Programação responsiva limpa',
      'Configuração de tags de conversão',
      'Otimização de performance web',
      'Apresentar entrega oficial',
      'Suporte pós-entrega'
    ],
    possible_bonus: 'Auditoria de funil de vendas, 1 mês de assessoria de tráfego básico de teste',
    created_at: new Date('2026-01-01').toISOString(),
    updated_at: new Date('2026-01-01').toISOString()
  },
  {
    id: 'srv-cardapio-digital',
    name: 'Cardápio Digital Inteligente',
    category: 'E-commerce',
    description: 'Cardápio interativo e dinâmico, onde os clientes selecionam ingredientes adicionais e fecham o pedido rápido via WhatsApp.',
    included_items: 'Carregamento de até 50 itens com fotos, Configurações de adicionais de pratos, Taxas de entregas por bairros automáticas, Integração automatizada WhatsApp',
    average_deadline: '7 d',
    base_price: 297,
    recommended_niches: 'Pizzaria, Restaurante, Hamburgueria, Lanchonete, Padaria',
    default_checklist: [
      'Coletar cardápio físico ou em PDF completo',
      'Ajustar fotos dos pratos para padrão quadrado',
      'Configurar categorias e adicionais de insumos',
      'Estipular regras de frete integrado',
      'Desenvolver layout de fácil usabilidade mobile',
      'Treinar equipe de atendimento da cozinha',
      'Publicar e testar carrinho com pedidos reais'
    ],
    possible_bonus: 'QRCodes impressos de brinde para mesas do estabelecimento (5 unidades)',
    created_at: new Date('2026-01-01').toISOString(),
    updated_at: new Date('2026-01-01').toISOString()
  },
  {
    id: 'srv-site-agendamento',
    name: 'Site de Agendamento Online',
    category: 'SaaS / Funcionalidade',
    description: 'Sistema web para reserva de horários em tempo real, evitando conversas desnecessárias no chat de atendimento.',
    included_items: 'Configuração de profissionais e serviços separados, Gestão de horários de folgas, Envio de lembrete por WhatsApp gratuito integrado (via API gratuita), Integração com Google Agenda',
    average_deadline: '8 d',
    base_price: 397,
    recommended_niches: 'Barbearia, Clínica de Estética, Salão de Beleza, Psicólogo',
    default_checklist: [
      'Entender lista de serviços e suas durações',
      'Definir grades de horários e escala de funcionários',
      'Montar banco de dados de agendamentos futuros',
      'Desenvolver aplicativo/página de reserva direta do usuário',
      'Configurar alertas automáticos de retorno do cliente',
      'Lançar projeto no domínio do cliente'
    ],
    possible_bonus: 'Checklist de rotina diária em PDF para a recepção do negócio',
    created_at: new Date('2026-01-01').toISOString(),
    updated_at: new Date('2026-01-01').toISOString()
  },
  {
    id: 'srv-crm-simples',
    name: 'CRM Simples Integrado',
    category: 'SaaS / Organização',
    description: 'Montagem de funil de atendimento comercial integrado à página, ajudando o comercial a saber quem responder.',
    included_items: 'Modelagem de colunas do Kanban de vendas, Webhook de captação integrado automático, Relatório diário no e-mail das oportunidades',
    average_deadline: '12 d',
    base_price: 497,
    recommended_niches: 'Imobiliária, Escola/Curso, Contador, Psicólogo, Advocacia',
    default_checklist: [
      'Mapear etapas reais do comercial do cliente',
      'Criar estrutura de campos personalizados necessário',
      'Interligar formulário do site com o funil',
      'Desenvolver alertas de inatividade de leads',
      'Oferecer treinamento em vídeo chamados para os vendedores'
    ],
    possible_bonus: 'Roteiros padrão de script de fechamento B2B incluídos',
    created_at: new Date('2026-01-01').toISOString(),
    updated_at: new Date('2026-01-01').toISOString()
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-barbearia-prime',
    company_name: 'Barbearia Prime',
    responsible_name: 'Marcos Silva',
    whatsapp: '+55 11 98888-7777',
    instagram: '@barbearia_prime_local',
    city: 'São Paulo, SP',
    niche: 'Barbearia',
    offered_service: 'Site de Agendamento Online',
    proposed_value: 297,
    status: 'fechado',
    source: 'Instagram Direct',
    notes: 'Adora facilidade e agilidade, fechou no primeiro follow-up após ver o mockup personalizado do painel dele no iPhone corporativo.',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFtFfCMrf2YC8m2W73IZczKNmi9R4x8WuosuP4IC7M_fxosh2It0OVAaEZSVaOGFwoQxBew6mnkJQX7aJ9gPK_vCGDfYFnvyg3j3qJybkHlNqT6CSzwxoXJroP34sLivRSdCdODiI7QdtJR9Dn4o6u4bOCFxpan39OU0Y_taSXMVwm-5ALZ9YOvXKzxRnuUvnnTnr4kTSXYzJJykrpo_6iiv_Ty6CrI1HWWuDMgrquVr4Wz2MNMRVjasWFtFj3vNdGkI_AHOzV2cft',
    copy_id: 'copy-1-barbearia',
    next_action: 'Enviar onboarding e faturar no painel financeiro',
    next_followup_date: null,
    last_interaction_at: new Date('2026-06-12T10:00:00Z').toISOString(),
    created_at: new Date('2026-06-10T14:30:00Z').toISOString(),
    updated_at: new Date('2026-06-12T14:30:00Z').toISOString()
  },
  {
    id: 'lead-sorriso-dental',
    company_name: 'Sorriso Dental',
    responsible_name: 'Dra. Patricia Lima',
    whatsapp: '+55 11 97777-6666',
    instagram: '@sorrisodental_clinica',
    city: 'Campinas, SP',
    niche: 'Dentista',
    offered_service: 'Landing Page Profissional',
    proposed_value: 1200,
    status: 'interessado',
    source: 'Google Maps Search',
    notes: 'Solicitou proposta formal detalhada sobre clareamento e facetas de resina, quer ver depoimentos específicos de outros doutores.',
    image_url: '',
    copy_id: 'copy-2-dentista',
    next_action: 'Enviar proposta oficial com garantia de conversão',
    next_followup_date: '2026-06-15',
    last_interaction_at: new Date('2026-06-14T09:15:00Z').toISOString(),
    created_at: new Date('2026-06-11T16:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T09:15:00Z').toISOString()
  },
  {
    id: 'lead-pizza-bella',
    company_name: 'Pizza Bella',
    responsible_name: 'Fabio Guedes',
    whatsapp: '+55 19 96666-5555',
    instagram: '@pizza_bella_forno',
    city: 'Limeira, SP',
    niche: 'Pizzaria',
    offered_service: 'Cardápio Digital Inteligente',
    proposed_value: 297,
    status: 'mensagem_enviada',
    source: 'Instagram Reels Outreach',
    notes: 'Mensagem enviada pelo direct mostrando o mockup do cardápio recheado de pizzas dele. Aguardando leitura visual.',
    image_url: '',
    copy_id: 'copy-4-universal',
    next_action: 'Realizar follow-up visual após 48h caso não veja',
    next_followup_date: '2026-06-16',
    last_interaction_at: new Date('2026-06-13T18:00:00Z').toISOString(),
    created_at: new Date('2026-06-13T18:00:00Z').toISOString(),
    updated_at: new Date('2026-06-13T18:00:00Z').toISOString()
  },
  {
    id: 'lead-andrade-advocacia',
    company_name: 'Andrade Advocacia',
    responsible_name: 'Dr. Roberto Andrade',
    whatsapp: '+55 11 95555-4444',
    instagram: '@andrade_adv_associados',
    city: 'Rio de Janeiro, RJ',
    niche: 'Advogado',
    offered_service: 'Landing Page Profissional',
    proposed_value: 1200,
    status: 'proposta_enviada',
    source: 'LinkedIn Direct Message',
    notes: 'Proposta encaminhada via WhatsApp com o briefing ético de advocacia corporativa OAB. Ele ficou de validar em conselho interno.',
    image_url: '',
    copy_id: 'copy-3-advogado',
    next_action: 'Ligar para Dr. Roberto visando fechar adiantamentos em PIX',
    next_followup_date: '2026-06-15',
    last_interaction_at: new Date('2026-06-14T11:20:00Z').toISOString(),
    created_at: new Date('2026-06-08T11:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T11:20:00Z').toISOString()
  },
  {
    id: 'lead-bella-estetica',
    company_name: 'Bella Estética',
    responsible_name: 'Dra. Julia Borges',
    whatsapp: '+55 21 94444-3333',
    instagram: '@bellaestetica_rio',
    city: 'Niterói, RJ',
    niche: 'Clínica de estética',
    offered_service: 'Landing Page Profissional',
    proposed_value: 1200,
    status: 'respondeu',
    source: 'WhatsApp Outbound',
    notes: 'Respondeu dizendo que tem interesse, mas quer uma garantia que o agendamento de botox dela não tenha no-show de falsos agendamentos.',
    image_url: '',
    copy_id: 'copy-2-dentista',
    next_action: 'Explicar nossa cadência automatizada e marcar call de 15 min',
    next_followup_date: '2026-06-14',
    last_interaction_at: new Date('2026-06-14T17:45:00Z').toISOString(),
    created_at: new Date('2026-06-12T09:40:00Z').toISOString(),
    updated_at: new Date('2026-06-14T17:45:00Z').toISOString()
  }
];

export const INITIAL_COPIES: Copy[] = [
  {
    id: 'copy-1-barbearia',
    title: 'Abordagem Barbearia - Sem filas',
    niche: 'Barbearia',
    service: 'Site de agendamento online',
    type: 'abordagem_inicial',
    message: 'Olá {client}, tudo bom? Dando uma olhada rápida no {company}, vi que seu salão faz cortes sensacionais, mas vocês estão perdendo faturamento ao agendar somente no "boca a boca" ou gerando conversas manuais travadas no WhatsApp.\n\nMontamos um sistema onde seu cliente escolhe data, hora e profissional do corte em apenas 3 cortes automáticos sem gastar o tempo da sua equipe na recepção. Bora escalar?',
    objective: 'Marcar conversa de diagnóstico rápido de 10 min.',
    notes: 'Foco em mostrar libertação da rotina de recepção.',
    created_at: new Date('2026-01-05').toISOString(),
    updated_at: new Date('2026-01-05').toISOString()
  },
  {
    id: 'copy-2-dentista',
    title: 'Dentista Premium LP',
    niche: 'Dentista',
    service: 'Landing Page Profissional',
    type: 'abordagem_inicial',
    message: 'Doutor(a) {client}, excelente seu trabalho clínico de implantes! No entanto, percebemos que o {company} atrai muitas pessoas do Google apenas perguntando preço do clareamento baratinho.\n\nConstruímos uma Landing Page científica que qualifica a dor do seu usuário e expõe imediatamente o seu diferencial para procedimentos de implantes dentários e Invisalign, filtrando os leads corporativos de alto poder concorrencial na sua área de cobertura local. Gostaria de enviar um exemplo visual que criamos?',
    objective: 'Enviar o mockup preparado no WhatsApp para debate.',
    notes: 'Transmitir postura polida de consultoria sênior.',
    created_at: new Date('2026-01-06').toISOString(),
    updated_at: new Date('2026-01-06').toISOString()
  },
  {
    id: 'copy-3-advogado',
    title: 'Advocacia OAB Ético',
    niche: 'Advogado',
    service: 'Landing Page Profissional',
    type: 'abordagem_inicial',
    message: 'Dr(a). {client}, meu respeito pela trajetória do {company}.\n\nSabemos que a prospecção ativa jurídica possui sérias travas de publicidade estipuladas pela OAB, impedindo o comercial convencional.\n\nNós solucionamos estruturando uma presença institucional sólida no Google focado exclusivamente em dúvidas assertivas dos usuários por intenção máxima. Quando o cliente empresarial pesquisar por fusão ou direito trabalhista emergencial ele encontra sua Landing de Autoridade de forma fluida. Sem violar regras. Podemos demonstrar nossa tese de conversão?',
    objective: 'Demonstrar legitimidade ética do funil corporativo.',
    notes: 'Exige alto grau de polidez.',
    created_at: new Date('2026-01-07').toISOString(),
    updated_at: new Date('2026-01-07').toISOString()
  },
  {
    id: 'copy-4-universal',
    title: 'Modelo Universal Microempresa',
    niche: 'Microempresa geral',
    service: 'Landing Page Simples',
    type: 'abordagem_inicial',
    message: 'Olá {client}, vi o crescimento da {company} e achei o projeto fantático!\n\nNo entanto, notei que vocês ainda não possuem um link direto ou endereço virtual próprio para centralizar seus contatos promocionais de venda, dependendo unicamente de redes sociais desprotegidas contra oscilações de algoritmos.\n\nProjetamos uma presença digital inteligente com um mini-site ágil contendo sua oferta principal em destaque de conversão rápida no WhatsApp. É o primeiro passo para profissionalizar seu funil de atendimento. Bora bater um papo de 5 minutos?',
    objective: 'Chamar a atenção para o risco de depender unicamente de terceiros.',
    notes: 'Fácil compreensão pela microempresa local.',
    created_at: new Date('2026-01-08').toISOString(),
    updated_at: new Date('2026-01-08').toISOString()
  },
  {
    id: 'copy-5-followup-visual',
    title: 'Follow-up do Mockup construído',
    niche: 'Geral',
    service: 'Todos',
    type: 'follow_up',
    message: 'Fala {client}, tranquilo? \n\nSei que seu dia é corrido gerindo a {company}, então decidi acelerar a conversa! Reuni com nossa equipe de criação e desenhamos um mockup demonstrativo exclusivo do seu novo {service} utilizando suas cores e logo oficiais.\n\nFicou espetacular! Segue em anexo uma imagem rápida. O que achou dessa direção visual para os seus canais digitais?',
    objective: 'Rompimento de silêncio do lead com elemento visual forte.',
    notes: 'Garante altíssima taxa de resposta.',
    created_at: new Date('2026-01-09').toISOString(),
    updated_at: new Date('2026-01-09').toISOString()
  }
];

export const INITIAL_PROPOSALS: Proposal[] = [
  {
    id: 'prop-1-sorriso',
    lead_id: 'lead-sorriso-dental',
    client_name: 'Dra. Patricia Lima (Sorriso Dental)',
    service_name: 'Landing Page Profissional',
    value: 1200,
    deadline: '10 dias úteis',
    payment_method: '50% de entrada (PIX) + 50% após aprovação do layout final',
    bonus: 'Instalação gratuita de pixel, criação de 2 banners promocionais de Invisalign',
    notes: 'Otimização para mobile com nota 90+ de performance no Google Lighthouse certificada.',
    final_message: 'Ficamos extremamente felizes com a oportunidade de transformar a presença digital da Sorriso Dental em uma máquina de captação de procedimentos estéticos.',
    status: 'enviada',
    valid_until: '2026-06-25',
    created_at: new Date('2026-06-13T10:00:00Z').toISOString(),
    updated_at: new Date('2026-06-13T10:00:00Z').toISOString()
  },
  {
    id: 'prop-2-andrade',
    lead_id: 'lead-andrade-advocacia',
    client_name: Dr_Andrade_Advocacia(),
    service_name: 'Landing Page Profissional',
    value: 1200,
    deadline: '12 dias úteis',
    payment_method: 'PIX a vista com 10% de desconto ou 3x sem juros no cartão de crédito corporativo',
    bonus: 'Dicionário básico em PDF de suporte OAB, criação de assinatura profissional de e-mails corporativos',
    notes: 'Layout corporativo sóbrio totalmente adequado à regulamentação ética OAB.',
    final_message: 'Ficamos no aguardo da aprovação colegiada dos advogados parceiros para iniciarmos o onboarding e deploy.',
    status: 'enviada',
    valid_until: '2026-06-20',
    created_at: new Date('2026-06-14T11:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T11:00:00Z').toISOString()
  }
];

function Dr_Andrade_Advocacia(): string {
  return 'Dr. Roberto Andrade (Andrade Advocacia)';
}

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-barbearia',
    lead_id: 'lead-barbearia-prime',
    client_name: 'Barbearia Prime',
    service_name: 'Site de Agendamento Online',
    value: 297,
    start_date: '2026-06-13',
    delivery_date: '2026-06-20',
    status: 'desenvolvendo',
    progress: 72,
    priority: 'media',
    responsible: 'Lucas Lima',
    notes: 'Falta receber os horários de folga dos novos funcionários para fechar o banco de dados dinâmico de reserva de cadeiras.',
    project_url: 'https://prime-barber.elevate-apps.com.br',
    final_url: '',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFtFfCMrf2YC8m2W73IZczKNmi9R4x8WuosuP4IC7M_fxosh2It0OVAaEZSVaOGFwoQxBew6mnkJQX7aJ9gPK_vCGDfYFnvyg3j3qJybkHlNqT6CSzwxoXJroP34sLivRSdCdODiI7QdtJR9Dn4o6u4bOCFxpan39OU0Y_taSXMVwm-5ALZ9YOvXKzxRnuUvnnTnr4kTSXYzJJykrpo_6iiv_Ty6CrI1HWWuDMgrquVr4Wz2MNMRVjasWFtFj3vNdGkI_AHOzV2cft',
    checklist_completed: [
      'Receber informações do cliente',
      'Receber logo',
      'Receber WhatsApp',
      'Definir estrutura do serviço',
      'Criar texto',
      'Criar layout'
    ],
    created_at: new Date('2026-06-12T14:30:00Z').toISOString(),
    updated_at: new Date('2026-06-14T15:00:00Z').toISOString()
  },
  {
    id: 'proj-skytech',
    lead_id: null,
    client_name: 'SkyTech Solutions',
    service_name: 'Landing Page Profissional',
    value: 1200,
    start_date: '2026-06-05',
    delivery_date: '2026-06-14',
    status: 'ajustes_solicitados',
    progress: 90,
    priority: 'alta',
    responsible: 'Ana Clara',
    notes: 'Cliente pediu para alterar o CTA principal de "Fale com Consultor" para "Simule seus Gastos" visando teste A/B no funil.',
    project_url: 'https://skytech-system.elevate-lp.com.br',
    final_url: '',
    image_url: '',
    checklist_completed: [
      'Receber informações do cliente',
      'Receber logo',
      'Definir estrutura do projeto',
      'Escrever roteiro de copy profissional',
      'Aprovação da copy com cliente',
      'Desenvolver Layout no Figma corporativo',
      'Programação responsiva limpa',
      'Configuração de tags de conversão',
      'Enviar prévia'
    ],
    created_at: new Date('2026-06-05T09:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T18:00:00Z').toISOString()
  },
  {
    id: 'proj-rest-bella',
    lead_id: null,
    client_name: 'Restaurante Bella Massa',
    service_name: 'Cardápio Digital Inteligente',
    value: 297,
    start_date: '2026-06-10',
    delivery_date: '2026-06-17',
    status: 'criando_design',
    progress: 40,
    priority: 'baixa',
    responsible: 'Lucas Lima',
    notes: 'Fotos das massas recebidas, montando arquivo figma de apresentação limpa para aprovação visual de prato.',
    project_url: 'https://bella-massa.food-app.com.br',
    final_url: '',
    image_url: '',
    checklist_completed: [
      'Coletar cardápio físico ou em PDF completo',
      'Ajustar fotos dos pratos para padrão quadrado',
      'Configurar categorias e adicionais de insumos'
    ],
    created_at: new Date('2026-06-10T10:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T11:00:00Z').toISOString()
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Finalizar banco de dados do Agendamento',
    description: 'Vincular API de grade de funcionários à tela de confirmação de horários.',
    client_name: 'Barbearia Prime',
    project_id: 'proj-barbearia',
    due_date: '2026-06-14',
    priority: 'alta',
    status: 'em_andamento',
    created_at: new Date('2026-06-13T09:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T15:00:00Z').toISOString()
  },
  {
    id: 'task-2',
    title: 'Ajuste de CTA solicitado pelo Marketing',
    description: 'Substituir os botões e integrar com pixel de clique de simulação financeira.',
    client_name: 'SkyTech Solutions',
    project_id: 'proj-skytech',
    due_date: '2026-06-13',
    priority: 'alta',
    status: 'atrasado',
    created_at: new Date('2026-06-13T09:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T18:00:00Z').toISOString()
  },
  {
    id: 'task-3',
    title: 'Criar criativo mockup demonstrativo',
    description: 'Gerar mockup sofisticado da LP para o WhatsApp comercial do lead interessado Sorriso Dental.',
    client_name: 'Sorriso Dental',
    project_id: null,
    due_date: '2026-06-14',
    priority: 'media',
    status: 'a_fazer',
    created_at: new Date('2026-06-14T10:00:00Z').toISOString(),
    updated_at: new Date('2026-06-14T10:00:00Z').toISOString()
  },
  {
    id: 'task-4',
    title: 'Comprar domínio oficial e apontar Cloudflare',
    description: 'Comprar domínio do cliente na Registro.br e configurar DNS.',
    client_name: 'Odonto Clínicas (Concluído)',
    project_id: null,
    due_date: '2026-06-10',
    priority: 'baixa',
    status: 'concluido',
    created_at: new Date('2026-06-09T10:00:00Z').toISOString(),
    updated_at: new Date('2026-06-10T16:00:00Z').toISOString()
  }
];

export const INITIAL_FINANCIALS: FinancialRecord[] = [
  {
    id: 'fin-1',
    lead_id: 'lead-barbearia-prime',
    project_id: 'proj-barbearia',
    client_name: 'Barbearia Prime',
    service_name: 'Site de Agendamento Online',
    total_value: 297,
    paid_value: 297,
    pending_value: 0,
    payment_method: 'PIX à Vista completo',
    status: 'pago_completo',
    payment_date: '2026-06-12',
    notes: 'Pago antes do desenvolvimento inicial do onboarding.',
    created_at: new Date('2026-06-12T14:30:00Z').toISOString(),
    updated_at: new Date('2026-06-12T14:30:00Z').toISOString()
  },
  {
    id: 'fin-2',
    lead_id: null,
    project_id: 'proj-skytech',
    client_name: 'SkyTech Solutions',
    service_name: 'Landing Page Profissional',
    total_value: 1200,
    paid_value: 600,
    pending_value: 600,
    payment_method: '50% Entrada (PIX) + 50% Entrega',
    status: 'pago_parcialmente',
    payment_date: '2026-06-05',
    notes: 'Entrada de R$600 confirmada. Falta faturar os R$600 restantes na entrega oficial amanhã.',
    created_at: new Date('2026-06-05T09:00:00Z').toISOString(),
    updated_at: new Date('2026-06-05T09:00:00Z').toISOString()
  },
  {
    id: 'fin-3',
    lead_id: null,
    project_id: 'proj-rest-bella',
    client_name: 'Restaurante Bella Massa',
    service_name: 'Cardápio Digital Inteligente',
    total_value: 297,
    paid_value: 0,
    pending_value: 297,
    payment_method: 'PIX completo na entrega',
    status: 'aguardando_pagamento',
    payment_date: null,
    notes: 'Cliente optou por pagar 100% após ver aprovação do layout em mockup.',
    created_at: new Date('2026-06-10T10:00:00Z').toISOString(),
    updated_at: new Date('2026-06-10T10:00:00Z').toISOString()
  }
];

export const INITIAL_RESOURCE_LIBRARY: LibraryItem[] = [
  {
    id: 'lib-item-1',
    title: 'Catálogo de Barbearias Elite Premium',
    niche: 'Barbearia',
    type: 'mockup_prospeccao',
    client_name: 'Barbearia Prime',
    file_url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop',
    copy_id: 'copy-1-barbearia',
    result: 'Fechamento rápido no follow-up em 48h. ROI garantido.',
    notes: 'Visual rústico escurecido altamente qualificado.',
    created_at: new Date('2026-06-10').toISOString(),
    updated_at: new Date('2026-06-10').toISOString()
  },
  {
    id: 'lib-item-2',
    title: 'Landing Page Clínica Sorrisos Alinhados',
    niche: 'Dentista',
    type: 'landing_page',
    client_name: 'Exemplo Dentistas',
    file_url: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=600&auto=format&fit=crop',
    copy_id: 'copy-2-dentista',
    result: 'Usado para atrair Dra. Patricia que elogiou o layout suntuoso.',
    notes: 'Exibe fotos de pessoas de sorriso aberto e fontes límpidas.',
    created_at: new Date('2026-05-15').toISOString(),
    updated_at: new Date('2026-05-15').toISOString()
  }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-event-1',
    title: 'Entrega de agendamento Barbearia Prime',
    description: 'Onboarding de faturamento dos barbeiros no painel virtual.',
    event_type: 'entrega_projeto',
    related_client: 'Barbearia Prime',
    related_project_id: 'proj-barbearia',
    start_date: '2026-06-20T14:00:00.000Z',
    end_date: '2026-06-20T15:30:00.000Z',
    status: 'confirmado',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'cal-event-2',
    title: 'Reunião de Diagnóstico de Funil de Botox',
    description: 'Demonstrar nossa cadência automatizada para Dra Julia Borges de Niterói.',
    event_type: 'reuniao',
    related_client: 'Bella Estética',
    related_project_id: null,
    start_date: '2026-06-14T10:00:00.000Z',
    end_date: '2026-06-14T10:30:00.000Z',
    status: 'confirmado',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'cal-event-3',
    title: 'Ligar para Dr Roberto Advocacia',
    description: 'Debater aprovação do conselho dos advogados para o pix de entrada.',
    event_type: 'follow_up',
    related_client: 'Andrade Advocacia',
    related_project_id: null,
    start_date: '2026-06-15T15:00:00.000Z',
    end_date: '2026-06-15T15:15:00.000Z',
    status: 'pendente',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const INITIAL_AI_TOOLS: AITool[] = [
  {
    id: 'ai-google-ai-studio',
    name: 'Google AI Studio',
    category: 'Criação de sistemas',
    description: 'Ambiente de desenvolvimento web para prototipagem rápida com modelos Gemini, estruturação de prompts avançados e geração de chaves de API.',
    main_function: 'Criar, testar e prototipar sistemas com IA e exportar códigos funcionais do Gemini.',
    use_cases: 'Construir prompts de sistema complexos, testar parâmetros de temperatura e segurança, obter trechos de código TypeScript limpos.',
    services_related: 'Landing page, Sistema personalizado, CRM simples, Copy de prospecção',
    tool_url: 'https://aistudio.google.com/',
    pricing_type: 'Freemium',
    monthly_cost: 0,
    status: 'ativo',
    priority: 'alta',
    prompts: 'Crie um prompt estruturado de sistema para um assistente conversacional do setor de {niche}. Considere o produto {recommended_product} e monte o fluxo de onboarding.',
    example_usage: 'Criar um prompt completo para desenvolver um sistema de cardápio digital ou CRM para cliente.',
    notes: 'Excelente para testar o Gemini 1.5 Pro com contextos imensos devido ao input de tokens extremamente generoso.',
    created_at: new Date('2026-06-01').toISOString(),
    updated_at: new Date('2026-06-15').toISOString()
  },
  {
    id: 'ai-chatgpt',
    name: 'ChatGPT',
    category: 'Copywriting',
    description: 'Interface de conversação baseada em modelos GPT, extremamente versátil para redação de textos, roteiros, brainstormings e análise textual.',
    main_function: 'Criar copies, estruturar projetos, organizar ideias e gerar prompts.',
    use_cases: 'Refinar mensagens de abordagem inicial, criar scripts de follow-up, estruturar sumários executivos de propostas.',
    services_related: 'Copy de prospecção, Apresentações, Landing page',
    tool_url: 'https://chatgpt.com/',
    pricing_type: 'Freemium',
    monthly_cost: 20,
    status: 'favorito',
    priority: 'alta',
    prompts: 'Atue como um redator publicitário sênior especialista em outbound e escrita persuasiva. Redija uma mensagem curta para WhatsApp voltada ao setor de {niche}.',
    example_usage: 'Redação de e-mails frios de alta conversão para o setor de barbearias e imobiliárias.',
    notes: 'A assinatura Plus garante acesso ao GPT-4o e criação de GPTs personalizados da agência Elevate.',
    created_at: new Date('2026-06-01').toISOString(),
    updated_at: new Date('2026-06-15').toISOString()
  },
  {
    id: 'ai-codex',
    name: 'Codex',
    category: 'Programação',
    description: 'Motor de inteligência artificial otimizado para o aprendizado e escrita de código de programação em dezenas de linguagens.',
    main_function: 'Criar, revisar e corrigir código.',
    use_cases: 'Gerar códigos boilerplates em React, depurar blocos assíncronos no NodeJS, escrever queries SQL de alta eficiência.',
    services_related: 'Sistema personalizado, CRM simples, Sistema de agendamento',
    tool_url: 'https://openai.com/blog/openai-codex/',
    pricing_type: 'Paga',
    monthly_cost: 10,
    status: 'ativo',
    priority: 'alta',
    prompts: 'Escreva uma função TypeScript que receba uma lista de transações financeiras e devolva o parceiro de fluxo de caixa anual estruturado por status.',
    example_usage: 'IA usada para transformar de forma ágil ideias brutas em código de produção e encontrar memory leaks.',
    notes: 'Integrado diretamente nas extensões do VS Code e editores modernos via copilotos da agência.',
    created_at: new Date('2026-06-01').toISOString(),
    updated_at: new Date('2026-06-15').toISOString()
  },
  {
    id: 'ai-canva-ia',
    name: 'Canva IA',
    category: 'Design',
    description: 'Suíte de ferramentas inteligentes integradas ao Canva, como Magic Studio, para expansão de imagens, remoção de fundos e geração de layouts com IA.',
    main_function: 'Criar peças visuais, apresentações e artes rápidas com assistência inteligente.',
    use_cases: 'Remover fundos de fotos enviadas por clientes, expandir banners curtos, criar mockups para propostas de forma acelerada.',
    services_related: 'Criação de imagens, Apresentações, Vídeos',
    tool_url: 'https://www.canva.com/',
    pricing_type: 'Freemium',
    monthly_cost: 15,
    status: 'ativo',
    priority: 'media',
    prompts: 'Melhore a iluminação e resolução deste mockup e ajuste a proporção para uma publicação de Instagram de alta conversão.',
    example_usage: 'Criação de criativos e mockups visuais profissionais de postagens em menos de 5 minutos.',
    notes: 'Compartilhado com o time de design e marketing para acelerar entregas de posts de redes sociais.',
    created_at: new Date('2026-06-01').toISOString(),
    updated_at: new Date('2026-06-15').toISOString()
  }
];

