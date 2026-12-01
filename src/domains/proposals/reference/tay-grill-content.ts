import type { ProposalPricingTier } from "../types";

/**
 * Proposta referência: Tay Grill (Itanhaém).
 * Implantação + operação mensal (comunicação, divulgação e acompanhamento),
 * com prioridade no delivery noturno. Valores de referência comercial.
 */

export const TAY_GRILL_PRICES_READY = true;

export const TAY_GRILL_PRICING: ProposalPricingTier[] = [
  {
    id: "implementation",
    name: "Implantação inicial",
    subtitle: "01 · Pagamento único",
    amountLabel: "R$ 1.200,00",
    frequency: "once",
    items: [
      "Diagnóstico das redes sociais e canais de venda",
      "Organização dos acessos e contas de anúncios",
      "Configuração inicial de Meta Ads e Google Ads",
      "Revisão dos links de cardápio e pedidos",
      "Organização do Perfil da Empresa no Google",
      "Configuração de rastreamento quando tecnicamente disponível",
      "Planejamento das primeiras campanhas",
    ],
    note: "A implantação tem começo e fim definidos. A manutenção e otimização dos canais durante a parceria ficam contempladas na mensalidade.",
  },
  {
    id: "management",
    name: "Operação mensal",
    subtitle: "02 · Raise One",
    amountLabel: "R$ 3.400,00/mês",
    frequency: "monthly",
    items: [
      "Gestão de Instagram",
      "Planejamento e criação de conteúdo",
      "Produção audiovisual presencial mensal",
      "Gestão de campanhas Meta Ads e Google Ads",
      "Acompanhamento e otimização",
      "Relatório mensal e alinhamento estratégico",
    ],
    note: "Captações extras, deslocamentos extraordinários e demandas fora do escopo são orçados à parte.",
  },
  {
    id: "media",
    name: "Investimento em publicidade",
    subtitle: "03 · Pago às plataformas",
    amountLabel: "R$ 1.200,00/mês",
    frequency: "monthly_google",
    items: [
      "Meta Ads: R$ 900,00",
      "Google Ads: R$ 300,00",
      "Pago diretamente às plataformas pelo Tay Grill",
      "Distribuição ajustável conforme os resultados",
    ],
    note: "Verba inicial sugerida. Separada da remuneração da Raise One.",
  },
];

export const TAY_GRILL_INVESTMENT = {
  title: "Investimento e condições.",
  intro:
    "O projeto combina uma implantação inicial, uma operação mensal completa e uma verba de anúncios paga diretamente às plataformas.",
  implementation: {
    code: "01",
    title: "Implantação inicial",
    priceLine: "R$ 1.200,00",
    priceNote: "Pagamento único",
    lead: "Preparação da estrutura digital para receber novos clientes e conectar a divulgação aos canais de pedido.",
    includesLabel: "Inclui",
    includes: [
      "Diagnóstico das redes sociais e canais de venda",
      "Organização dos acessos e contas de anúncios",
      "Configuração inicial de Meta Ads e Google Ads",
      "Revisão dos links de cardápio e pedidos",
      "Organização do Perfil da Empresa no Google",
      "Configuração de rastreamento quando tecnicamente disponível",
      "Planejamento das primeiras campanhas",
    ],
    note: "A implantação tem começo e fim definidos. A manutenção e otimização dos canais durante a parceria já ficam contempladas na mensalidade.",
  },
  management: {
    code: "02",
    title: "Operação mensal · Raise One",
    priceLine: "R$ 3.400,00",
    priceNote: "Investimento mensal",
    lead: "Gestão contínua de comunicação, produção, campanhas e acompanhamento estratégico.",
    includesLabel: "Inclui",
    includes: [
      "Gestão de Instagram",
      "Planejamento e criação de conteúdo",
      "Produção audiovisual presencial mensal",
      "Gestão de campanhas Meta Ads e Google Ads",
      "Acompanhamento e otimização",
      "Relatório mensal e alinhamento estratégico",
    ],
  },
  media: {
    code: "03",
    title: "Investimento em publicidade",
    priceLine: "R$ 1.200,00/mês",
    priceNote: "Verba inicial sugerida",
    lead: "Orçamento inicial recomendado para gerar demanda em Itanhaém, com atenção especial ao delivery noturno.",
    breakdown: [
      { label: "Meta Ads", value: "R$ 900,00" },
      { label: "Google Ads", value: "R$ 300,00" },
    ],
    note: "Pago diretamente às plataformas pelo Tay Grill. A distribuição poderá ser ajustada conforme os resultados.",
  },
  summary: {
    title: "Resumo financeiro",
    rows: [
      { label: "Implantação (pagamento único)", value: "R$ 1.200,00", tone: "default" as const },
      { label: "Operação mensal Raise One", value: "R$ 3.400,00", tone: "default" as const },
      { label: "Anúncios (verba sugerida)", value: "R$ 1.200,00", tone: "media" as const },
      {
        label: "Investimento do primeiro mês",
        value: "R$ 5.800,00",
        tone: "highlight" as const,
      },
      {
        label: "A partir do segundo mês",
        value: "R$ 4.600,00/mês",
        tone: "range" as const,
      },
    ],
    note: "A partir do segundo mês: R$ 3.400,00 de mensalidade + R$ 1.200,00 de anúncios, considerando a mesma verba sugerida.",
  },
  conditions: [
    "Contratação mensal recorrente.",
    "Período inicial recomendado de 3 meses.",
    "Pagamento mensal antecipado.",
    "Início após aprovação da proposta e alinhamento inicial.",
  ],
  organizationTitle: "Organização da operação",
  notes: [
    "A parceria contempla uma captação audiovisual presencial mensal, previamente agendada. Captações adicionais, deslocamentos extraordinários e demandas fora do escopo poderão ser orçados separadamente.",
    "O Tay Grill deverá disponibilizar informações comerciais, cardápio, preços, acessos às plataformas e estrutura necessária para as captações.",
    "Os materiais serão submetidos à aprovação do cliente, que deverá fornecer as informações e os dados de vendas necessários ao acompanhamento.",
    "O volume mensal de publicações e conteúdos está definido nesta proposta e será respeitado na operação contratada.",
  ],
};

export const TAY_GRILL_REFERENCE = {
  company: "Tay Grill",
  client: "Restaurante · Itanhaém · 23 anos de história",

  hero: {
    eyebrow: "Projeto de crescimento digital",
    headline: "Projeto de crescimento digital",
    headlineLines: ["Projeto de crescimento digital", "Tay Grill"] as const,
    lead: "Uma parceria estratégica para fortalecer a presença digital do Tay Grill, atrair novos consumidores e desenvolver as oportunidades de venda, especialmente no delivery noturno.",
    strategyLine: "Marketing · Tecnologia · Inteligência Artificial",
    pillars: ["Implantação", "Comunicação", "Divulgação", "Acompanhamento"],
    cta: "Conhecer o projeto",
  },

  context: {
    headline: "Uma nova etapa para o Tay Grill.",
    lead: "São 23 anos de história, tradição e relacionamento com os clientes de Itanhaém.",
    body: "O Tay Grill já possui uma operação consolidada e um público recorrente. Agora, existe uma oportunidade de ampliar sua presença no ambiente digital e alcançar novos consumidores.",
    proposal:
      "A Raise One propõe preparar a estrutura digital, manter a comunicação e gerar demanda para o restaurante, reunindo implantação, conteúdo, redes sociais e campanhas em uma operação integrada.",
    closing:
      "O objetivo é fortalecer o que já funciona e desenvolver novas oportunidades de crescimento para o negócio, sem propor um site novo no pacote inicial.",
  },

  goals: {
    headline: "Cinco objetivos para o projeto.",
    lead: "Nosso trabalho será direcionado a cinco objetivos:",
    items: [
      {
        title: "Mais clientes",
        body: "Apresentar o Tay Grill a pessoas que ainda não conhecem o restaurante.",
      },
      {
        title: "Mais pedidos",
        body: "Estimular o consumo e gerar novas oportunidades de venda.",
      },
      {
        title: "Uma marca mais forte",
        body: "Ampliar o reconhecimento do restaurante em Itanhaém.",
      },
      {
        title: "Crescimento do delivery noturno",
        body: "Desenvolver a divulgação do jantar e conquistar novos consumidores.",
      },
      {
        title: "Relacionamento com o público",
        body: "Manter os clientes próximos e incentivar novas compras.",
      },
    ],
    priorityLabel: "Prioridade estratégica",
    priority:
      "Desenvolver a demanda do período noturno, sem deixar de fortalecer a operação de almoço.",
  },

  stages: {
    headline: "Quatro etapas para operar o marketing.",
    lead: "A Raise One será responsável por preparar a estrutura, manter a comunicação e gerar demanda.",
    items: [
      {
        number: "01",
        title: "Implantação",
        body: "Organizamos os canais, acessos, ferramentas e caminhos de pedido.",
      },
      {
        number: "02",
        title: "Comunicação",
        body: "Cuidamos das redes sociais e produzimos conteúdos que apresentam os produtos e a marca.",
      },
      {
        number: "03",
        title: "Divulgação",
        body: "Criamos e gerenciamos campanhas para alcançar novos consumidores em Itanhaém.",
      },
      {
        number: "04",
        title: "Acompanhamento",
        body: "Analisamos os resultados e ajustamos as ações para buscar novas oportunidades.",
      },
    ],
  },

  implantation: {
    headline: "Preparar os canais para receber novos clientes.",
    lead: "Antes de iniciar as campanhas, a Raise One organizará os principais pontos de contato digitais do Tay Grill, garantindo que a divulgação esteja conectada aos canais de atendimento e pedidos.",
    existingNote:
      "O Tay Grill já possui uma página de pedidos automatizada. No pacote inicial, vamos aproveitar essa estrutura em vez de vender um site ou landing page novos.",
    itemsLabel: "O que será feito",
    items: [
      "Revisão da página atual de pedidos e do cardápio digital",
      "Organização dos links de pedido no Instagram, Google e demais canais",
      "Revisão da apresentação do restaurante no Google",
      "Configuração das contas e ferramentas de anúncios",
      "Configuração de recursos de medição de acessos e conversões, quando disponíveis",
      "Testes do caminho entre o anúncio e a realização do pedido",
    ],
    objective:
      "Facilitar a jornada do consumidor, reduzir dificuldades para realizar pedidos e preparar a estrutura para receber o público atraído pelas campanhas.",
    optionalTitle: "Se a estrutura atual precisar de melhoria",
    optionalBody:
      "Caso identifiquemos limitações relevantes, podemos avaliar um projeto adicional com orçamento próprio, como uma página de apresentação, uma landing page focada no delivery noturno ou atalhos para almoço, jantar e pedidos. Isso não faz parte do pacote inicial.",
  },

  fronts: {
    headline: "Comunicação e produção de conteúdo.",
    lead: "Vamos cuidar da presença digital do Tay Grill e da apresentação dos produtos, com produção presencial e publicação contínua.",
    items: [
      {
        number: "01",
        title: "Redes sociais e comunicação",
        subtitle: "Presença digital contínua",
        body: "Vamos cuidar da presença digital do Tay Grill, principalmente no Instagram, mantendo uma comunicação profissional, organizada e frequente.",
        items: [
          "Planejamento mensal de conteúdos e campanhas",
          "Criação de artes e materiais de divulgação",
          "Produção, edição e publicação de vídeos",
          "Divulgação de pratos, cardápio, novidades e promoções",
          "Organização de Stories e conteúdos de relacionamento",
          "Planejamento de campanhas para almoço e jantar",
        ],
        resultLabel: "O que buscamos",
        result:
          "Tornar o Tay Grill mais presente, reconhecido e atrativo para quem acompanha ou descobre o restaurante nas redes sociais.",
      },
      {
        number: "02",
        title: "Fotos e vídeos profissionais",
        subtitle: "Produção audiovisual mensal",
        body: "A apresentação dos alimentos influencia a decisão de compra. Por isso, a Raise One também será responsável pela produção de conteúdo visual do restaurante.",
        items: [
          "Uma sessão de captação presencial por mês",
          "Fotografias profissionais dos principais pratos",
          "Gravação de vídeos para divulgação",
          "Imagens dos alimentos, preparo e experiência do restaurante",
          "Edição dos materiais para redes sociais e campanhas",
          "Organização de imagens para utilização nos canais de delivery",
        ],
        resultLabel: "O que buscamos",
        result:
          "Valorizar os produtos, transmitir qualidade e despertar o interesse dos consumidores.",
      },
    ],
  },

  deliverables: {
    headline: "Volume de conteúdo incluído na mensalidade.",
    lead: "O escopo mensal de publicações fica definido para dar previsibilidade à operação e ao investimento.",
    rows: [
      { label: "Publicações no Instagram", value: "8" },
      { label: "Reels (incluídos nas 8 publicações)", value: "4" },
      { label: "Artes, carrosséis ou posts estáticos", value: "4" },
      { label: "Stories", value: "12 sequências" },
      { label: "Captação presencial", value: "1 sessão" },
      { label: "Relatório de desempenho", value: "1" },
    ],
    notes: [
      "Uma sequência de Stories pode ter mais de uma tela, conforme o conteúdo.",
      "As publicações serão distribuídas ao longo do mês, não concentradas em poucos dias.",
      "A sessão presencial precisa ser planejada para render material suficiente para o mês.",
      "Captações extras, deslocamentos extraordinários e demandas fora do escopo são orçados à parte.",
    ],
  },

  ads: {
    headline: "Divulgação e anúncios digitais.",
    lead: "Vamos divulgar o Tay Grill para alcançar pessoas que ainda não conhecem o restaurante e ampliar as oportunidades de pedidos.",
    platforms: [
      {
        title: "Instagram e Facebook",
        items: [
          "Divulgação dos pratos e opções de delivery",
          "Campanhas promocionais",
          "Divulgação direcionada ao público de Itanhaém",
          "Campanhas específicas para o jantar",
        ],
      },
      {
        title: "Google",
        items: [
          "Anúncios para pessoas procurando restaurantes e delivery na região",
          "Divulgação para consumidores com intenção de compra",
          "Campanhas direcionadas aos canais de atendimento e pedidos disponíveis",
        ],
      },
    ],
    note: "As campanhas serão planejadas, acompanhadas e ajustadas de acordo com seu desempenho.",
    resultLabel: "O que buscamos",
    result:
      "Ampliar a visibilidade do restaurante, atrair novos consumidores e gerar oportunidades de venda.",
  },

  periods: {
    headline: "Uma estratégia para almoço e jantar.",
    lead: "Vamos trabalhar os dois períodos de acordo com suas características e oportunidades.",
    lunch: {
      title: "Almoço",
      subtitle: "Fortalecer o que já funciona",
      items: [
        "Dar visibilidade aos pratos e opções disponíveis",
        "Divulgar o cardápio e as opções de marmitex",
        "Estimular novos pedidos e a recorrência",
        "Aproveitar campanhas para alcançar novos consumidores",
      ],
    },
    dinner: {
      title: "Jantar",
      subtitle: "Desenvolver uma nova demanda",
      highlight: true,
      items: [
        "Aumentar o reconhecimento do delivery noturno",
        "Apresentar as opções disponíveis para o jantar",
        "Produzir conteúdos específicos para esse período",
        "Realizar campanhas para conquistar novos consumidores",
        "Incentivar os primeiros pedidos e a recorrência",
      ],
    },
    closing:
      "A estratégia será ajustada ao longo da parceria conforme o desempenho das ações e as necessidades do restaurante.",
  },

  cycle: {
    headline: "Um ciclo mensal de quatro etapas.",
    lead: "Depois da implantação, a operação seguirá um ciclo mensal contínuo:",
    phases: [
      {
        period: "01",
        title: "Planejamento",
        items: ["Conteúdos", "Produtos em destaque", "Campanhas do mês"],
      },
      {
        period: "02",
        title: "Produção",
        items: ["Captação presencial", "Fotografias", "Gravação e edição"],
      },
      {
        period: "03",
        title: "Divulgação",
        items: ["Publicações", "Redes sociais", "Campanhas de anúncios"],
      },
      {
        period: "04",
        title: "Acompanhamento",
        items: ["Análise de desempenho", "Oportunidades", "Ajustes do ciclo"],
      },
    ],
    closing:
      "Assim, o trabalho terá continuidade e direção estratégica, em vez de depender de publicações isoladas.",
  },

  metrics: {
    headline: "Acompanhamento dos resultados.",
    lead: "Acompanharemos indicadores para entender o desempenho das ações e orientar as próximas decisões.",
    categories: [
      {
        title: "Presença digital",
        items: [
          "Alcance e visualizações dos conteúdos",
          "Crescimento e interação nas redes sociais",
        ],
      },
      {
        title: "Divulgação",
        items: [
          "Pessoas alcançadas pelas campanhas",
          "Cliques, contatos e oportunidades geradas",
          "Desempenho dos anúncios",
        ],
      },
      {
        title: "Resultados comerciais",
        items: [
          "Pedidos provenientes das campanhas, quando identificáveis",
          "Evolução do volume de pedidos",
          "Desenvolvimento do delivery noturno",
        ],
      },
    ],
    joint:
      "As informações serão analisadas em conjunto com os dados de vendas disponibilizados pelo Tay Grill.",
    commitment:
      "O acompanhamento permitirá identificar o que está funcionando e direcionar os esforços para as ações de maior potencial. Os resultados comerciais também dependem de fatores como preço, produto, atendimento, entrega e capacidade operacional.",
  },

  nextSteps: {
    headline: "Como começamos.",
    lead: "Após a aprovação da proposta, seguiremos quatro passos:",
    items: [
      {
        title: "Aprovação",
        detail: "Validação do investimento, escopo e prioridades iniciais.",
      },
      {
        title: "Alinhamento",
        detail:
          "Organização dos acessos, informações comerciais, cardápio e materiais necessários.",
      },
      {
        title: "Implantação",
        detail:
          "Preparação dos canais, configuração de anúncios e testes do caminho até o pedido.",
      },
      {
        title: "Início da operação",
        detail:
          "Primeira captação, publicações, campanhas e acompanhamento contínuo.",
      },
    ],
  },

  closing: {
    title: "Vamos crescer juntos?",
    body: "O Tay Grill já construiu uma história de 23 anos em Itanhaém. Nosso papel é ajudar essa história a alcançar ainda mais pessoas.",
    invitation:
      "A Raise One quer trabalhar ao lado do restaurante para fortalecer sua presença digital, conquistar novos consumidores e desenvolver novas oportunidades de negócio.",
    brandLine: "Raise One · Marketing · Tecnologia · Inteligência Artificial",
    partnershipLine: "Tay Grill × Raise One",
  },

  cta: {
    label: "Quero avançar com este plano",
    message:
      "Olá! Revisei a proposta de crescimento digital da Raise One para o Tay Grill e gostaria de avançar.",
    pendingLabel: "Conversar sobre a proposta",
    pendingMessage:
      "Olá! Revisei a proposta da Raise One para o Tay Grill e gostaria de conversar sobre o projeto.",
    footerLine: "Vamos conversar sobre o projeto e dar o próximo passo.",
  },
} as const;

export const TAY_GRILL_NAV = [
  { id: "contexto", label: "Contexto" },
  { id: "objetivos", label: "Objetivos" },
  { id: "etapas", label: "Etapas" },
  { id: "implantacao", label: "Implantação" },
  { id: "comunicacao", label: "Comunicação" },
  { id: "divulgacao", label: "Divulgação" },
  { id: "periodos", label: "Almoço e jantar" },
  { id: "investimento", label: "Investimento" },
  { id: "proximos-passos", label: "Como começamos" },
];

export const TAY_GRILL_SLUG = "taygrill";
