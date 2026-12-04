import type { ProposalPricingTier } from "../types";

/**
 * Proposta Tay Grill · parceria de crescimento.
 * Valor e operação primeiro; investimento depois.
 * Ênfase em resultados via Meta Ads e Google Ads.
 */

export const TAY_GRILL_PRICES_READY = true;

export const TAY_GRILL_PRICING: ProposalPricingTier[] = [
  {
    id: "implementation",
    name: "Implantação",
    subtitle: "Pagamento único",
    amountLabel: "R$ 497,00",
    frequency: "once",
    items: [
      "Organização dos canais e acessos",
      "Configuração de Meta Ads e Google Ads",
      "Revisão dos links de cardápio e pedidos",
      "Preparação do caminho até o pedido",
    ],
  },
  {
    id: "management",
    name: "Operação mensal",
    subtitle: "Raise One",
    amountLabel: "R$ 1.997,00/mês",
    frequency: "monthly",
    items: [
      "Gestão do Instagram e comunicação",
      "Produção de conteúdo e captação presencial",
      "Gestão de Meta Ads e Google Ads",
      "Otimização, relatório e alinhamento mensal",
    ],
  },
  {
    id: "media",
    name: "Verba de anúncios",
    subtitle: "Pago às plataformas",
    amountLabel: "R$ 1.200,00/mês",
    frequency: "monthly_google",
    items: ["Meta Ads: R$ 900,00", "Google Ads: R$ 300,00"],
    note: "Verba inicial sugerida. Paga diretamente pelo Tay Grill.",
  },
];

export const TAY_GRILL_INVESTMENT = {
  headline: "Investimento da parceria.",
  lead: "Depois de entender o projeto, os valores da operação mensal e da verba de anúncios.",
  firstMonth: "R$ 3.694,00",
  recurring: "R$ 3.197,00/mês",
  packages: [
    {
      id: "implementation",
      code: "01",
      title: "Implantação",
      price: "R$ 497",
      note: "Pagamento único",
      body: "Preparação da estrutura digital e das campanhas.",
      items: [
        "Diagnóstico dos canais e acessos",
        "Configuração de Meta Ads e Google Ads",
        "Revisão de cardápio, links e Perfil no Google",
        "Teste do caminho anúncio → pedido",
      ],
    },
    {
      id: "management",
      code: "02",
      title: "Operação mensal",
      price: "R$ 1.997",
      note: "Por mês · Raise One",
      body: "Comunicação, produção, gestão de anúncios e acompanhamento.",
      items: [
        "Gestão do Instagram e planejamento de conteúdo",
        "Produção audiovisual presencial mensal",
        "Gestão e otimização de Meta Ads e Google Ads",
        "Relatório mensal e alinhamento estratégico",
      ],
    },
    {
      id: "media",
      code: "03",
      title: "Verba de anúncios",
      price: "R$ 1.200",
      note: "Por mês · plataformas",
      body: "Investimento sugerido para gerar demanda em Itanhaém.",
      items: [
        "Meta Ads: R$ 900",
        "Google Ads: R$ 300",
        "Foco em delivery e jantar",
        "Ajuste conforme desempenho",
      ],
    },
  ],
  conditions: [
    "Contratação mensal recorrente. Período inicial recomendado: 3 meses.",
    "Pagamento mensal antecipado. Início após aprovação e alinhamento.",
    "1 captação presencial mensal, agendada. Extras e demandas fora do escopo: orçamento à parte.",
    "Tay Grill disponibiliza cardápio, preços, acessos e dados de vendas para acompanhamento.",
  ],
};

export const TAY_GRILL_REFERENCE = {
  company: "Tay Grill",
  client: "Restaurante · Itanhaém · 23 anos",

  hero: {
    eyebrow: "Parceria de crescimento digital",
    headlineLines: ["Mais pedidos no delivery noturno.", "Almoço ainda mais forte."] as const,
    lead: "A Raise One trabalha ao lado do Tay Grill para atrair novos clientes em Itanhaém, com conteúdo, Meta Ads e Google Ads conectados ao caminho do pedido.",
    strategyLine: "Marketing · Tecnologia · Inteligência Artificial",
    pillars: ["Meta Ads", "Google Ads", "Conteúdo", "Delivery noturno"],
    cta: "Conhecer o projeto",
  },

  transformation: {
    headline: "Para onde queremos levar o Tay Grill.",
    lead: "De uma marca consolidada no presencial para uma operação digital que gera demanda com anúncios e conduz o cliente até o pedido.",
    from: {
      title: "Hoje",
      items: [
        "Marca conhecida em Itanhaém, com pouca presença digital contínua",
        "Delivery noturno com potencial pouco explorado",
        "Divulgação sem ritmo, estrutura e medição",
      ],
    },
    to: {
      title: "Com a parceria",
      items: [
        "Campanhas no Meta e no Google trazendo novos clientes",
        "Caminho claro: anúncio → cardápio → pedido",
        "Prioridade no jantar, sem deixar o almoço de lado",
      ],
    },
    periods: {
      lunch: {
        title: "Almoço",
        subtitle: "Fortalecer o que já funciona",
        items: [
          "Dar visibilidade aos pratos e marmitex",
          "Estimular novos pedidos e recorrência",
          "Alcançar quem ainda não conhece o restaurante",
        ],
      },
      dinner: {
        title: "Jantar",
        subtitle: "Desenvolver nova demanda",
        items: [
          "Campanhas específicas para o delivery noturno",
          "Conteúdos e anúncios pensados para o jantar",
          "Incentivar primeiros pedidos e recorrência",
        ],
      },
    },
  },

  work: {
    headline: "Como a Raise One vai operar.",
    lead: "Três frentes integradas. O motor de crescimento são os anúncios no Meta e no Google, sustentados por conteúdo e por uma estrutura pronta para converter.",
    fronts: [
      {
        number: "01",
        title: "Anúncios e geração de demanda",
        highlight: true,
        body: "É aqui que buscamos resultado: alcançar pessoas em Itanhaém com intenção de pedido, especialmente no delivery noturno.",
        items: [
          "Meta Ads: pratos, promoções e delivery para o público local",
          "Campanhas específicas para o jantar",
          "Google Ads: quem busca restaurante e delivery na região",
          "Otimização contínua de criativos, público e orçamento",
        ],
      },
      {
        number: "02",
        title: "Comunicação e conteúdo",
        body: "Presença profissional no Instagram e material visual que sustenta as campanhas e a marca.",
        items: [
          "Planejamento mensal de conteúdos e campanhas",
          "Artes, Reels, Stories e materiais de divulgação",
          "1 sessão presencial de fotos e vídeos por mês",
          "Edição e organização de imagens para delivery e anúncios",
        ],
      },
      {
        number: "03",
        title: "Estrutura e caminho do pedido",
        body: "Antes e durante as campanhas, garantimos que o cliente que chega pelo anúncio consiga pedir sem fricção.",
        items: [
          "Revisão da página de pedidos e do cardápio digital",
          "Organização dos links no Instagram e no Google",
          "Configuração de contas, anúncios e medição",
          "Testes do caminho entre anúncio e pedido",
        ],
      },
    ],
  },

  deliverables: {
    headline: "O que a operação entrega todo mês.",
    lead: "Não é só postagem. É conteúdo, anúncios, otimização e relatório para buscar resultado.",
    groups: [
      {
        title: "Conteúdo e redes",
        items: [
          { value: "8", label: "Publicações no Instagram" },
          { value: "4", label: "Reels" },
          { value: "12", label: "Sequências de Stories" },
          { value: "1", label: "Captação presencial" },
        ],
      },
      {
        title: "Anúncios e resultado",
        items: [
          { value: "Meta", label: "Campanhas gerenciadas" },
          { value: "Google", label: "Campanhas gerenciadas" },
          { value: "Otimização", label: "Ajustes semanais de desempenho" },
          { value: "1", label: "Relatório mensal" },
        ],
      },
    ],
    practiceTitle: "Na prática",
    practice: [
      "Meta Ads e Google Ads ativos para atrair novos clientes em Itanhaém",
      "Foco em delivery e jantar, com reforço também no almoço",
      "Conteúdo profissional alimentando redes e criativos de anúncio",
      "Relatório mensal com alcance, cliques, oportunidades e leitura dos resultados",
    ],
    note: "Captações extras e demandas fora do escopo são orçadas à parte.",
  },

  results: {
    headline: "Resultados que buscamos.",
    lead: "O norte do projeto é gerar demanda com anúncios e transformar essa atenção em pedidos.",
    items: [
      {
        title: "Novos clientes via anúncios",
        body: "Pessoas em Itanhaém alcançadas por Meta Ads e Google Ads, com atenção especial ao jantar.",
      },
      {
        title: "Mais pedidos",
        body: "Mais oportunidades de venda quando o anúncio e o conteúdo conduzem até o cardápio e o pedido.",
      },
      {
        title: "Crescimento do delivery noturno",
        body: "Prioridade estratégica: desenvolver a demanda do jantar com campanhas e comunicação específicas.",
      },
    ],
    trackingTitle: "O que acompanhamos",
    tracking: [
      "Alcance e desempenho das campanhas no Meta e no Google",
      "Cliques, contatos e oportunidades geradas pelos anúncios",
      "Interação e crescimento nas redes",
      "Pedidos identificáveis e evolução do volume, especialmente no noturno",
    ],
    note: "Analisamos os indicadores junto com os dados de venda do restaurante. Resultados comerciais também dependem de preço, produto, atendimento e entrega.",
  },

  nextSteps: {
    headline: "Próximos passos.",
    items: [
      { title: "Alinhar", detail: "Validar o projeto, prioridades e investimento." },
      { title: "Organizar", detail: "Acessos, cardápio, preços e materiais." },
      { title: "Implantar", detail: "Canais, Meta Ads, Google Ads e caminho do pedido." },
      { title: "Operar", detail: "Conteúdo, campanhas, otimização e relatório." },
    ],
  },

  closing: {
    title: "Vamos crescer juntos?",
    body: "23 anos de história em Itanhaém. A Raise One quer trabalhar ao lado do Tay Grill para atrair mais clientes e gerar mais pedidos.",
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
    footerLine: "Pronto para dar o próximo passo?",
  },
} as const;

export const TAY_GRILL_NAV = [
  { id: "transformacao", label: "Projeto" },
  { id: "trabalho", label: "Como operamos" },
  { id: "entregas", label: "Operação mensal" },
  { id: "resultados", label: "Resultados" },
  { id: "investimento", label: "Investimento" },
  { id: "proximos-passos", label: "Próximos passos" },
];

export const TAY_GRILL_SLUG = "taygrill";
