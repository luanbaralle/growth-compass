import dashNovembro from "@/assets/reports/unip/google-ads-novembro.png";
import type { ReportMonth } from "../types";

export const unipNovembro: ReportMonth = {
  slug: "novembro",
  monthLabel: "Novembro",
  cycleLabel: "5º mês · Ciclo 05",
  cycleShort: "5º Mês",
  headerPeriod: "Nov · 2026",
  period: "01/11 a 30/11/2026",
  periodShort: "01/11 a 30/11",
  dashboardPeriodLabel: "01 nov a 30 nov · 2026",
  heroSubtitle:
    "Este relatório apresenta os resultados do quinto ciclo de campanhas no Google Ads para o Polo UNIP Caraguatatuba. A campanha rodou 30 dias sem pausas, com mais impressões e cliques que em outubro. O marco do mês é o encerramento do crédito promocional: a conta voltou a consumir saldo real.",
  heroEmphasis: "quinto ciclo",
  metaChips: [
    { k: "Período", v: "01/11 a 30/11" },
    { k: "Plataforma", v: "Google Ads" },
    { k: "Região", v: "Litoral Norte · SP" },
    { k: "Ciclo", v: "5º mês" },
  ],
  overviewIntro:
    "Em 30 dias sem pausas, com orçamento de R$ 72/dia, a campanha gerou 290 conversões a R$ 7,55 por contato. Em relação a outubro: mais alcance e cliques mais baratos, com menos conversões e custo por contato um pouco maior. Score de otimização em 100%.",
  overviewHighlight:
    "O crédito promocional venceu em 24/11. Em novembro foram consumidos R$ 1.769,41 de bônus e R$ 419,62 em dinheiro. Do total de R$ 4.500, o Polo usou R$ 4.273,03. A campanha segue limitada pelo orçamento, agora com custo real de mídia.",
  kpis: [
    {
      value: "11.360",
      label: "Impressões",
      description: "+9,3% vs. outubro (10.393), com presença contínua no Litoral Norte.",
      accent: "blue",
    },
    {
      value: "929",
      label: "Cliques",
      description: "+8,8% vs. outubro (854), com CPC médio de R$ 2,36, o menor dos ciclos recentes.",
      accent: "red",
    },
    {
      value: "290",
      label: "Conversões",
      description: "Abaixo de outubro (315), com taxa de conversão de 31,22%.",
      accent: "yellow",
    },
    {
      value: "R$2,2K",
      label: "Investimento",
      description: "R$ 2.189,03 no ciclo: R$ 1.769 de crédito e R$ 420 em dinheiro.",
      accent: "green",
    },
  ],
  dashboardSrc: dashNovembro,
  agencyWork: {
    intro:
      "No ciclo 05 o ritual de gestão seguiu diário, com atenção extra ao fim do crédito em 24/11 e à passagem da conta para saldo real, sem mudar a estrutura da campanha.",
    items: [
      "Monitoramento diário de entrega, custos, CTR, CPC e conversões",
      "Acompanhamento do consumo do crédito até o vencimento em 24/11",
      "Transição da conta para saldo real após o encerramento da promoção",
      "Revisão contínua de palavras-chave e termos de pesquisa",
      "Leitura de desempenho por grupo: Faculdade EAD, Cursos e Pós-Graduação",
      "Análise de localização, dispositivo e demografia no Litoral Norte",
      "Gestão de lances e orçamento diário (R$ 72), com alerta de limitação por orçamento",
      "Acompanhamento de score de otimização (100% no ciclo)",
    ],
  },
  campaignsNote:
    "Uma campanha de Rede de Pesquisa (Captação de Demanda), segmentada em 3 grupos de anúncios. Faculdade EAD concentra praticamente todo o volume.",
  campaignsIntro:
    "O recorte por grupo mostra concentração ainda maior no motor principal. Faculdade EAD entrega o resultado do mês. Cursos e Pós recuaram em volume e eficiência.",
  campaignsInsight:
    "O Grupo 1 (Faculdade EAD) responde por cerca de 97% das conversões (280 de 290), a R$ 7,40 por contato. Cursos ficou em 5 conversões a R$ 8,90. Pós também em 5, com custo por contato de R$ 14,19, o pior do ciclo.",
  campaigns: [
    {
      id: "ead",
      name: "Grupo 1 · Faculdade EAD",
      subtitle: "Termos gerais · graduação EAD · polo local",
      accent: "blue",
      iconKey: "search",
      metrics: {
        impressions: 10355,
        clicks: 880,
        conversions: 280,
        cost: 2070.03,
        cpc: 2.35,
        costPerConv: 7.4,
        convRate: 31.79,
      },
    },
    {
      id: "cursos",
      name: "Grupo 2 · Cursos",
      subtitle: "Intenção por cursos específicos",
      accent: "yellow",
      iconKey: "sparkles",
      metrics: {
        impressions: 564,
        clicks: 18,
        conversions: 5,
        cost: 44.52,
        cpc: 2.47,
        costPerConv: 8.9,
        convRate: 27.78,
      },
    },
    {
      id: "pos",
      name: "Grupo 3 · Pós-Graduação",
      subtitle: "Especializações e pós",
      accent: "green",
      iconKey: "target",
      metrics: {
        impressions: 441,
        clicks: 31,
        conversions: 5,
        cost: 74.47,
        cpc: 2.4,
        costPerConv: 14.19,
        convRate: 16.94,
      },
    },
  ],
  comparison: {
    leftLabel: "4º mês",
    rightLabel: "5º mês",
    intro:
      "Com o mesmo orçamento diário (R$ 72) e zero pausas, novembro ganhou alcance e barateou o clique. O custo por contato subiu de R$ 6,95 para R$ 7,55, e as conversões recuaram de 315 para 290.",
    warning:
      "A campanha segue limitada pelo orçamento. Com o crédito encerrado, qualquer aumento de diária precisa olhar caixa e retorno comercial, não só demanda reprimida.",
    prev: {
      impressions: 10393,
      clicks: 854,
      conversions: 315,
      cost: 2189.04,
      cpc: 2.56,
      costPerConv: 6.95,
      convRate: 36.89,
      ctr: 8.22,
    },
    current: {
      impressions: 11360,
      clicks: 929,
      conversions: 290,
      cost: 2189.03,
      cpc: 2.36,
      costPerConv: 7.55,
      convRate: 31.22,
      ctr: 8.18,
    },
  },
  investment: {
    intro:
      "O investimento no período foi de R$ 2.189,03. Desse total, R$ 1.769,41 vieram do crédito promocional (até o vencimento em 24/11) e R$ 419,62 passaram a sair do saldo real da conta. Não houve cobrança automática em 01/12: o valor em aberto fica para o limite de R$ 2.000 ou para 01/01/2027.",
    mediaCostDisplay: "R$ 2.189",
    daysLabel: "30 dias",
    bars: [
      {
        label: "Crédito promocional",
        value: "R$ 1.769",
        pct: 81,
        note: "Consumo até o vencimento em 24/11. Encerrado no ciclo.",
      },
      {
        label: "Pago em dinheiro",
        value: "R$ 420",
        pct: 19,
        note: "Saldo real após o fim do bônus. Sem cobrança em 01/12 (≈ R$ 419,55 em aberto).",
        muted: true,
      },
    ],
    sideNotes: [
      "Do crédito total de R$ 4.500, foram usados R$ 4.273,03. Cerca de R$ 227 expiraram sem uso.",
      "Última cobrança no cartão: 01/10, R$ 1.857,86. Limite de cobrança da conta: R$ 2.000.",
    ],
    proofTitle: "Insight",
    proofText:
      "O CPC caiu para R$ 2,36, o menor dos ciclos recentes. O custo por contato subiu para R$ 7,55. A conta volta ao ritmo normal de cobrança, sem bônus.",
  },
  reach: {
    highlightNumber: "11.360",
    intro:
      "O Polo apareceu mais de 11 mil vezes no Google em novembro. A entrega permanece 100% no Litoral Norte. Caraguatatuba lidera volume. São Sebastião foi o destaque de eficiência neste ciclo.",
    cards: [
      {
        title: "Caraguatatuba lidera",
        text: "7.241 impressões, 585 cliques e 175 conversões (cerca de 60% dos contatos), com custo/conv. de R$ 7,75 e taxa de 29,91%.",
        iconKey: "mapPin",
      },
      {
        title: "São Sebastião em alta",
        text: "3.030 impressões, 245 cliques e 91 conversões. Melhor eficiência do mês: CTR 8,09% e custo/conv. de R$ 6,64.",
        iconKey: "trendingUp",
      },
      {
        title: "Ilhabela complementar",
        text: "1.089 impressões, 99 cliques e 24 conversões. CTR de 9,09%, com custo/conv. de R$ 9,49 neste ciclo.",
        iconKey: "target",
      },
    ],
  },
  clicks: {
    highlightNumber: "929",
    titleAfter: "acessos qualificados ao site",
    intro:
      "Mais cliques que em outubro, com CTR em 8,18%. Cerca de 95% do tráfego veio de smartphones: a jornada continua mobile-first.",
    funnel: [
      { label: "Viram o anúncio", value: 11360, max: 11360, accent: "blue" },
      { label: "Clicaram para saber mais", value: 929, max: 11360, accent: "red" },
      { label: "Conversão registrada", value: 290, max: 11360, accent: "yellow" },
    ],
    cpcDisplay: "R$ 2,36",
    cpcBadge: "−8% vs. 4º mês",
    cpcNote:
      "O CPC médio caiu de R$ 2,56 para R$ 2,36. Com taxa de conversão de 31,22%, o custo por contato ficou em R$ 7,55.",
    miniStats: [
      { v: "11.360", l: "Vistas" },
      { v: "929", l: "Cliques" },
      { v: "290", l: "Conversões" },
    ],
  },
  audience: {
    intro:
      "O público segue alinhado à captação do Polo: predominância feminina, pico em 35 a 44 anos, forte presença em 25 a 54, e entrega 100% no Litoral Norte.",
    cards: [
      {
        title: "Gênero e idade",
        big: "Mulheres 35 a 44",
        text: "Feminino lidera com 137 conversões (472 cliques). Na idade, o pico está em 35 a 44 (63 conversões), seguido por 45 a 54 (56) e 25 a 34 (46).",
        iconKey: "users",
      },
      {
        title: "Faixa etária principal",
        big: "25 a 54 anos",
        text: "Concentração clara na faixa de decisão madura, típica de quem busca graduação EAD com suporte presencial no polo.",
        iconKey: "calendar",
      },
      {
        title: "Região de origem",
        big: "Caraguá · S. Sebastião · Ilhabela",
        text: "175 + 91 + 24 conversões. Toda a entrega na área de atuação do Polo, sem desperdício fora do Litoral Norte.",
        iconKey: "mapPin",
      },
      {
        title: "Dispositivo",
        big: "95% mobile",
        text: "Smartphones concentram cerca de 95% de cliques e custo. Computadores ficam em torno de 4% a 5%. A experiência mobile da LP segue crítica.",
        iconKey: "search",
      },
    ],
  },
  funnel: {
    intro:
      "O funil de mídia continua saudável, com mais cliques e conversão um pouco mais seletiva. Do lado comercial, o detalhamento de matrículas segue como ponto a aprofundar com o Polo.",
    steps: [
      { label: "Impressão", value: "11.360" },
      { label: "Clique", value: "929" },
      { label: "Interesse", value: "290" },
      { label: "Matrícula", value: "?" },
    ],
    afterTitle: "Próximo passo comercial",
    afterText:
      "Com cinco ciclos rodando e o crédito encerrado, o acompanhamento de matrículas ajuda a decidir se vale manter R$ 72/dia, reduzir ou subir volume com dinheiro da conta.",
  },
  strategy: {
    title: "Crédito encerrado.",
    titleSoft: "A conta volta ao custo real.",
    intro:
      "Novembro fecha o ciclo do bônus Google. A campanha segue estável e limitada pelo orçamento. O clique ficou mais barato. O contato ficou um pouco mais caro. A decisão de escala agora é de caixa, não de promoção.",
    badTitle: "O que ainda limita",
    badItems: [
      "Campanha limitada pelo orçamento: demanda não capturada",
      "Crédito vencido em 24/11: a mídia passou a consumir saldo real",
      "Cursos e Pós com volume baixo e custo por contato pior que o Grupo 1",
      "Detalhamento de matrículas ainda em construção no acompanhamento comercial",
    ],
    goodTitle: "O que já funciona",
    goodItems: [
      "290 conversões em 30 dias, com entrega contínua",
      "CPC em R$ 2,36, o menor dos ciclos recentes",
      "Faculdade EAD com 280 conversões a R$ 7,40",
      "São Sebastião com o melhor custo/conv. do mês (R$ 6,64)",
      "Zero dias de pausa e score de otimização em 100%",
      "Promoção Google encerrada com R$ 4.273 usados dos R$ 4.500",
    ],
    extraTitle: "Recomendação para o ciclo 06",
    extraText:
      "Manter R$ 72/dia por enquanto, agora com custo real. Há demanda extra (campanha limitada), mas o aumento de diária só faz sentido se o comercial confirmar aproveitamento das conversões. Cursos e Pós seguem como complemento, não como motor.",
  },
  budget: {
    cards: [
      {
        label: "Orçamento diário",
        value: "R$ 72",
        suffix: "/dia",
        note: "Mantido estável. Campanha segue limitada pelo orçamento.",
      },
      {
        label: "Investido no ciclo",
        value: "R$ 2.189",
        note: "R$ 1.769 de crédito + R$ 420 em dinheiro.",
      },
      {
        label: "Próximo passo",
        value: "Manter",
        note: "Seguir com R$ 72/dia e recalibrar conforme caixa e retorno comercial.",
        highlight: true,
      },
    ],
  },
  opportunity: {
    highlight: "R$ 4.273",
    titleAfter: "usados do crédito. Promoção encerrada.",
    intro:
      "O crédito promocional de R$ 4.500 venceu em 24/11. Em novembro foram consumidos R$ 1.769,41. No total da promoção, o Polo usou R$ 4.273,03. Cerca de R$ 227 expiraram. A partir daí, o orçamento da campanha consome saldo real.",
    investTarget: "R$ 4.500",
    deadline: "Venceu em 24/11/2026",
    bonus: "R$ 0",
    progressDisplay: "R$ 4.273 usados · ≈ R$ 227 expirados",
    progressPct: 95,
    remaining: "R$ 0",
    cards: [
      {
        label: "Crédito concedido",
        value: "R$ 4.500",
        desc: "Promoção encerrada em 24/11",
      },
      {
        label: "Consumido em novembro",
        value: "R$ 1.769",
        desc: "Parte do custo de mídia do ciclo",
      },
      {
        label: "Saldo agora",
        value: "R$ 0",
        desc: "Expirado. Conta em saldo real",
      },
    ],
    howToTitle: "O que muda agora",
    howToText:
      "Sem bônus, cada real investido sai da forma de pagamento da conta. Manter a campanha estável continua fazendo sentido. Subir diária só depois de olhar reservas, matrículas e caixa.",
    creditsTitle: "Dinâmica de cobrança",
    creditsText:
      "A conta tem limite de cobrança de R$ 2.000. Em 01/12 não houve débito. Há cerca de R$ 419,55 acumulados, a serem cobrados ao atingir o limite ou em 01/01/2027. A última cobrança no cartão foi em 01/10 (R$ 1.857,86).",
  },
  conclusion: {
    title: "Mais alcance.",
    titleSoft: "Crédito encerrado. Conta no ritmo real.",
    intro:
      "O quinto ciclo mostra a campanha ainda previsível: mais cliques, CPC menor e 290 conversões. O bônus do Google acabou. O próximo passo é operar com o custo real, sem perder a estabilidade.",
    items: [
      {
        n: "01",
        title: "Performance",
        text: "290 conversões a R$ 7,55. Mais impressões e cliques que outubro, com custo por contato um pouco maior.",
      },
      {
        n: "02",
        title: "Crédito encerrado",
        text: "R$ 4.273 usados dos R$ 4.500. Novembro misturou bônus e dinheiro. Dezembro já é 100% saldo real.",
      },
      {
        n: "03",
        title: "Onde converte",
        text: "Faculdade EAD segue como motor. São Sebastião teve o melhor custo por contato do mês.",
      },
      {
        n: "04",
        title: "Próximo ciclo",
        text: "Manter R$ 72/dia, acompanhar a cobrança real e avaliar qualquer escala com o comercial do Polo.",
      },
    ],
    quote:
      "A mídia continua estável e o crédito cumpriu o papel. Agora a conta opera com dinheiro da operação. Manter o ritmo, medir o comercial e só então decidir se vale subir volume.",
  },
  footerLabel:
    "Relatório de performance · Ciclo 05 · Google Ads · 01/11 a 30/11/2026 · UNIP Polo Caraguatatuba",
};
