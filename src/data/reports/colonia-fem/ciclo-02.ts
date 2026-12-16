import dashCiclo02 from "@/assets/reports/colonia-fem/google-ads-ciclo-02.png";
import eventoDesktop from "@/assets/reports/colonia-fem/evento-28-11-desktop.png";
import eventoMobile from "@/assets/reports/colonia-fem/evento-28-11-mobile.png";
import type { ReportMonth } from "../types";

export const coloniaFemCiclo02: ReportMonth = {
  slug: "ciclo-02",
  monthLabel: "Ciclo 02",
  cycleLabel: "2º ciclo de gestão",
  cycleShort: "2º Ciclo",
  headerPeriod: "Nov · Dez · 2026",
  period: "16/11 a 15/12/2026",
  periodShort: "16/11 a 15/12",
  dashboardPeriodLabel: "16 nov a 15 dez · 2026",
  heroSubtitle:
    "Este relatório apresenta os resultados do segundo ciclo de gestão de Google Ads da Pousada Colônia FEM. Em 30 dias, a mesma campanha de pesquisa gerou 363 contatos no WhatsApp a R$ 3,21, com menos investimento do que no ciclo anterior. No meio do período, a pedido da pousada, a landing passou a destacar o sábado 28/11, com feijoada e noite havaiana.",
  heroEmphasis: "segundo ciclo",
  metaChips: [
    { k: "Período", v: "16/11 a 15/12" },
    { k: "Plataforma", v: "Google Ads" },
    { k: "Região", v: "Itanhaém · SP" },
    { k: "Ciclo", v: "2º ciclo" },
  ],
  overviewIntro:
    "Em 30 dias, com orçamento de R$ 40/dia e a campanha Search | Hospedagem Itanhaém, a Colônia FEM gerou 363 conversões no WhatsApp a R$ 3,21 por contato. CTR de 7,22%, CPC de R$ 1,60, taxa de conversão de 49,66% e score de otimização em 100%.",
  overviewHighlight:
    "A campanha segue limitada pelo orçamento. O crédito de R$ 1.200 da promoção Google continua em processamento, com prazo de até 42 dias depois da meta atingida em 12/11. Neste ciclo o gasto segue integralmente no cartão.",
  kpis: [
    {
      value: "10.128",
      label: "Impressões",
      description: "Mais presença do que no ciclo anterior, com a mesma campanha de pesquisa.",
      accent: "blue",
    },
    {
      value: "731",
      label: "Cliques",
      description: "Acessos à landing, com CTR de 7,22% e CPC de R$ 1,60.",
      accent: "red",
    },
    {
      value: "363",
      label: "WhatsApp",
      description: "Contatos do ciclo, com taxa de conversão de 49,66%.",
      accent: "yellow",
    },
    {
      value: "R$1,2K",
      label: "Investimento",
      description: "R$ 1.166,20 em mídia. Abaixo dos R$ 1.329,04 do ciclo 01.",
      accent: "green",
    },
  ],
  dashboardSrc: dashCiclo02,
  agencyWork: {
    intro:
      "A campanha de pesquisa permaneceu no ar, sem pausa e com a mesma diária. A entrega específica do período foi a landing do sábado 28/11, pedida pela pousada para vender o dia, com gastronomia e programação, além da hospedagem.",
    items: [
      "Campanha de pesquisa mantida ativa, diária de R$ 40 e score de otimização em 100%",
      "Acompanhamento de entrega, CPC, custo por contato e WhatsApp",
      "Landing atualizada para o sábado 28/11: faixa no topo, item Evento no menu e seção com flyer",
      "Programação do dia e botões de reserva no WhatsApp, no desktop e no celular",
      "Módulos do evento programados para sair depois do sábado e devolver a página à estrutura habitual",
      "Acompanhamento do crédito de R$ 1.200, que segue em processamento",
    ],
  },
  implementation: {
    title: "Sábado especial.",
    titleSoft: "A landing passou a vender o dia.",
    intro:
      "A pedido da pousada, a página foi atualizada para o sábado 28 de novembro de 2026, com feijoada e noite havaiana. A proposta foi apresentar o evento como uma experiência completa, com gastronomia e programação, e não apenas como hospedagem.",
    images: [
      {
        src: eventoDesktop,
        alt: "Landing da Pousada Colônia FEM com a seção do sábado 28/11, flyer e programação do dia.",
        caption: "Desktop · faixa no topo, menu Evento e seção com flyer e programação.",
      },
      {
        src: eventoMobile,
        alt: "Versão mobile da landing com o sábado especial e botões de reserva no WhatsApp.",
        caption: "Mobile · reserva do evento e contato com a equipe no WhatsApp.",
      },
    ],
    items: [
      {
        title: "O pedido",
        text: "Dar destaque ao sábado 28/11, Feijoada e Noite Havaiana, como um dia na pousada em Itanhaém.",
      },
      {
        title: "O que entrou na página",
        text: "Chamada no topo, acesso pelo menu e uma seção com o flyer, a programação (almoço com feijoada e caipirinha, happy hour e jantar havaiano) e botões de reserva no WhatsApp.",
      },
      {
        title: "Depois do sábado",
        text: "Esses blocos saem sozinhos ao fim do evento. A página volta à estrutura habitual de hospedagem.",
      },
    ],
    measureTitle: "Como o evento aparece no resultado",
    measureText:
      "A conta permaneceu com uma única campanha de pesquisa, a R$ 40 por dia. O sábado entrou na landing, sem campanha, grupo ou orçamento separado. O export deste ciclo é o período inteiro, de 16/11 a 15/12, então o dia 28/11 não tem impressões, cliques ou WhatsApp isolados. O resultado mensurável do ciclo em que a página do evento ficou no ar é o da conta: 363 contatos a R$ 3,21, com taxa de conversão de 49,66%.",
  },
  campaignsNote:
    "Uma campanha de Rede de Pesquisa, Search | Hospedagem Itanhaém | SP, com orçamento de R$ 40/dia e status limitada pelo orçamento. O sábado 28/11 entrou na landing, sem campanha própria.",
  campaignsIntro:
    "A estrutura segue enxuta: uma campanha, um objetivo (contato no WhatsApp) e a landing como página do anúncio. O evento de 28/11 foi uma camada dessa página, não uma segunda campanha.",
  campaignsInsight:
    "Com a mesma diária, o custo por contato caiu de R$ 5,29 para R$ 3,21 e os WhatsApps foram de 251 para 363. A taxa de conversão passou de 34,62% para 49,66%.",
  campaigns: [
    {
      id: "hospedagem",
      name: "Search · Hospedagem Itanhaém",
      subtitle: "Rede de Pesquisa · SP · R$ 40/dia · limitada pelo orçamento",
      accent: "blue",
      iconKey: "search",
      metrics: {
        impressions: 10128,
        clicks: 731,
        conversions: 363,
        cost: 1166.2,
        cpc: 1.6,
        costPerConv: 3.21,
        convRate: 49.66,
        ctr: 7.22,
      },
    },
  ],
  comparison: {
    leftLabel: "Ciclo 01",
    rightLabel: "Ciclo 02",
    intro:
      "O ciclo 01 teve 31 dias, de 16/10 a 15/11. Este teve 30 dias, de 16/11 a 15/12. Com um dia a menos e com menos verba, o ciclo 02 entregou mais contatos e um custo por WhatsApp menor.",
    warning:
      "A comparação é da conta inteira. O sábado 28/11 está dentro desses 30 dias e não tem recorte próprio de mídia.",
    prev: {
      impressions: 8576,
      clicks: 725,
      conversions: 251,
      cost: 1329.04,
      cpc: 1.83,
      costPerConv: 5.29,
    },
    current: {
      impressions: 10128,
      clicks: 731,
      conversions: 363,
      cost: 1166.2,
      cpc: 1.6,
      costPerConv: 3.21,
    },
  },
  investment: {
    intro:
      "O investimento em mídia no período foi de R$ 1.166,20, integralmente na forma de pagamento cadastrada (Visa final 7280). O crédito promocional de R$ 1.200 ainda não entrou na conta.",
    mediaCostDisplay: "R$ 1.166",
    daysLabel: "30 dias",
    bars: [
      {
        label: "Pago no cartão",
        value: "R$ 1.166",
        pct: 100,
        note: "Custo de mídia do ciclo. Sem uso de crédito promocional.",
      },
      {
        label: "Crédito promocional",
        value: "R$ 0",
        pct: 0,
        note: "R$ 1.200 em processamento. Prazo de até 42 dias após a meta de 12/11.",
        muted: true,
      },
    ],
    sideNotes: [
      "Cobranças no intervalo: R$ 800 em 23/11 (limite) e R$ 415,95 em 01/12 (mensal), Visa final 7280.",
      "A cobrança de R$ 800 quita saldo que já vinha em aberto no fechamento do ciclo 01. Por isso a soma das faturas do calendário não é o custo de mídia deste ciclo.",
      "Saldo em aberto: R$ 620,10. Limite atual de R$ 1.200. Próxima cobrança automática em 01/01, ou quando o saldo atingir R$ 1.200.",
    ],
    proofTitle: "Insight",
    proofText:
      "Cada contato saiu a R$ 3,21, contra R$ 5,29 no ciclo 01. A campanha continua limitada pela diária de R$ 40: o próximo ganho de volume depende de orçamento e do retorno comercial das reservas.",
  },
  reach: {
    highlightNumber: "10.128",
    intro:
      "A pousada apareceu mais de 10 mil vezes no Google no ciclo. A segmentação segue estadual, e a entrega se concentrou de novo em Itanhaém e na capital.",
    cards: [
      {
        title: "Itanhaém concentra",
        text: "6.415 impressões, 438 cliques e 213 WhatsApp, com custo por contato de R$ 3,09. Menos cliques do que no ciclo 01 (523) e mais contatos (eram 163,5).",
        iconKey: "mapPin",
      },
      {
        title: "São Paulo capital",
        text: "2.098 impressões, 185 cliques e 99,5 conversões. O volume cresceu em relação aos 58 contatos do ciclo 01, com custo por contato de R$ 3,34.",
        iconKey: "trendingUp",
      },
      {
        title: "Litoral sul",
        text: "Peruíbe é o complemento costeiro do ciclo, com 9 contatos. Mongaguá, Praia Grande e Santos aparecem com volume residual.",
        iconKey: "target",
      },
    ],
  },
  clicks: {
    highlightNumber: "731",
    titleAfter: "acessos à landing",
    intro:
      "Os cliques ficaram quase estáveis (725 no ciclo 01, 731 agora), em cima de mais impressões. Quem clicou converteu com muito mais frequência.",
    funnel: [
      { label: "Viram o anúncio", value: 10128, max: 10128, accent: "blue" },
      { label: "Clicaram para saber mais", value: 731, max: 10128, accent: "red" },
      { label: "WhatsApp", value: 363, max: 10128, accent: "yellow" },
    ],
    cpcDisplay: "R$ 1,60",
    cpcBadge: "Mais baixo",
    cpcNote:
      "CPC médio de R$ 1,60, abaixo dos R$ 1,83 do ciclo 01. A taxa de conversão foi de 49,66% e o custo por contato ficou em R$ 3,21.",
    miniStats: [
      { v: "10.128", l: "Vistas" },
      { v: "731", l: "Cliques" },
      { v: "363", l: "WhatsApp" },
    ],
  },
  audience: {
    intro:
      "O público que responde continua feminino e adulto. O pico de idade deste ciclo está em 45 a 54 anos, e a demanda segue saindo de Itanhaém e da capital.",
    cards: [
      {
        title: "Gênero",
        big: "245 mulheres",
        text: "O feminino responde por 245 dos 363 contatos (437 cliques, taxa de 56,06% e custo de R$ 3,17). O masculino soma 74 contatos em 168 cliques.",
        iconKey: "users",
      },
      {
        title: "Faixa etária",
        big: "45 a 54 anos",
        text: "O pico passou para 45 a 54, com 96 contatos e custo de R$ 2,39. Em seguida vêm 35 a 44 (88) e 25 a 34 (57). Juntas, as faixas de 25 a 54 somam 241 WhatsApp.",
        iconKey: "calendar",
      },
      {
        title: "Origem da demanda",
        big: "Itanhaém · São Paulo",
        text: "As duas cidades somam cerca de 86% dos contatos do ciclo. Itanhaém segue na frente; a capital ganhou peso.",
        iconKey: "mapPin",
      },
      {
        title: "Página do evento",
        big: "Desktop e mobile",
        text: "A seção do sábado 28/11 foi publicada nos dois formatos, com reserva no WhatsApp. O recorte percentual por dispositivo não veio no export deste ciclo.",
        iconKey: "search",
      },
    ],
  },
  funnel: {
    intro:
      "O funil de mídia do segundo ciclo ficou mais eficiente: impressões subiram, os cliques se mantiveram e quase metade deles virou WhatsApp. Do lado comercial, reservas confirmadas ainda não entram neste relatório.",
    steps: [
      { label: "Impressão", value: "10.128" },
      { label: "Clique", value: "731" },
      { label: "WhatsApp", value: "363" },
      { label: "Reserva", value: "?" },
    ],
    afterTitle: "Ritmo diário",
    afterText:
      "No ciclo 01 foram 251 contatos em 31 dias, cerca de 8 por dia. Neste ciclo, 363 em 30 dias, cerca de 12 por dia, com o investimento de mídia menor.",
  },
  strategy: {
    title: "Eficiência melhor.",
    titleSoft: "O volume ainda esbarra na diária.",
    intro:
      "O segundo ciclo confirma a estrutura do primeiro e melhora o custo por contato. A landing do sábado 28/11 entrou como pedido da pousada, dentro da mesma campanha. O limite de crescimento continua sendo orçamento e a leitura comercial das reservas.",
    badTitle: "O que ainda limita",
    badItems: [
      "Campanha limitada pelo orçamento de R$ 40/dia",
      "Crédito de R$ 1.200 ainda em processamento",
      "Segmentação estadual ainda espalha parte da verba fora de Itanhaém e da capital",
      "O sábado 28/11 não tem métrica isolada, porque não houve campanha própria",
      "Reservas confirmadas ainda fora do acompanhamento deste relatório",
    ],
    goodTitle: "O que avançou",
    goodItems: [
      "363 contatos em 30 dias, a R$ 3,21 por contato",
      "Taxa de conversão de 49,66%, contra 34,62% no ciclo 01",
      "Investimento de mídia menor: R$ 1.166,20 contra R$ 1.329,04",
      "Itanhaém com 213 contatos a R$ 3,09 e São Paulo com 99,5 a R$ 3,34",
      "Score de otimização em 100%",
      "Landing do sábado 28/11 no ar, com saída automática depois do evento",
    ],
    extraTitle: "Recomendação para o ciclo 03",
    extraText:
      "Manter a campanha estável até o crédito liberar. Se a ocupação justificar mais volume, a alavanca é a diária, ainda limitada. No próximo evento, uma campanha ou um recorte do dia permite medir o sábado separado da busca contínua.",
  },
  budget: {
    cards: [
      {
        label: "Orçamento diário",
        value: "R$ 40",
        suffix: "/dia",
        note: "Mantido no ciclo. Campanha limitada pelo orçamento.",
      },
      {
        label: "Investido no ciclo",
        value: "R$ 1.166",
        note: "100% no cartão. Crédito de R$ 1.200 ainda em processamento.",
      },
      {
        label: "Próximo passo",
        value: "Avaliar",
        note: "Quando o crédito entrar, reavaliar a diária com base nas reservas.",
        highlight: true,
      },
    ],
  },
  opportunity: {
    highlight: "R$ 1.200",
    titleAfter: "em crédito, ainda em processamento",
    intro:
      "A meta de investimento de R$ 1.200 foi atingida em 12/11. O crédito segue em análise. A plataforma informa que, cumprido o requisito de gasto, a liberação costuma ocorrer em até 42 dias. Enquanto isso, a conta consome saldo normal no cartão.",
    investTarget: "R$ 1.200",
    deadline: "Meta atingida em 12/11 · em processamento",
    bonus: "R$ 1.200",
    progressDisplay: "Meta atingida · crédito em processamento",
    progressPct: 100,
    remaining: "Aguardando liberação",
    cards: [
      {
        label: "Meta de investimento",
        value: "R$ 1.200",
        desc: "Atingida em 12 de novembro de 2026",
      },
      {
        label: "Crédito a receber",
        value: "R$ 1.200",
        desc: "Status: processando (até 42 dias após o requisito de gasto)",
      },
      {
        label: "Uso no ciclo 02",
        value: "R$ 0",
        desc: "Nenhum crédito consumido neste período",
      },
    ],
    howToTitle: "O que fazer enquanto processa",
    howToText:
      "Manter a campanha ativa e o saldo saudável. Quando o crédito liberar, ele reduz o custo efetivo de mídia. O prazo de uso, depois do recebimento, é de até 60 dias.",
    creditsTitle: "Dinâmica de cobrança",
    creditsText:
      "O limite de cobrança está em R$ 1.200. No ciclo, o cartão recebeu R$ 800 em 23/11 e R$ 415,95 em 01/12. O saldo em aberto é de R$ 620,10, com próxima cobrança automática em 1º de janeiro ou ao atingir o limite.",
  },
  conclusion: {
    title: "Mais contatos.",
    titleSoft: "Custo menor. Evento publicado.",
    intro:
      "O segundo ciclo entrega a busca contínua mais eficiente e registra a implementação pedida pela pousada: a landing do sábado 28/11, com feijoada e noite havaiana, dentro da mesma campanha.",
    items: [
      {
        n: "01",
        title: "Performance",
        text: "363 contatos a R$ 3,21. Taxa de conversão de 49,66%, com investimento de mídia menor.",
      },
      {
        n: "02",
        title: "Evento",
        text: "Landing do sábado 28/11 no ar, com programação e WhatsApp. Sem campanha de mídia separada.",
      },
      {
        n: "03",
        title: "Crédito",
        text: "R$ 1.200 ainda em processamento. O ciclo seguiu 100% no cartão.",
      },
      {
        n: "04",
        title: "Escala",
        text: "A diária de R$ 40 continua limitando o volume. O próximo passo depende de reservas e do crédito.",
      },
    ],
    quote:
      "O ciclo 02 barateou o contato e colocou o sábado especial na página. O que ainda não está medido é o dia 28/11 sozinho, e quantas dessas conversas viraram reserva.",
  },
  footerLabel:
    "Relatório de performance · 2º ciclo · Google Ads · 16/11 a 15/12/2026 · Pousada Colônia FEM",
};
