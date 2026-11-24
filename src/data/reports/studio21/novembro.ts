import dashNovembro from "@/assets/reports/studio21/Google-Ads-Novembro.png";
import type { ReportMonth } from "../types";

export const studio21Novembro: ReportMonth = {
  slug: "novembro",
  monthLabel: "Novembro",
  cycleLabel: "7º mês",
  cycleShort: "7º Mês",
  headerPeriod: "Out – Nov · 2026",
  period: "22/10 – 22/11/2026",
  periodShort: "22/10 – 22/11",
  dashboardPeriodLabel: "22 out – 22 nov · 2026",
  heroSubtitle:
    "Resultados do sétimo mês de Google Ads e do primeiro ciclo do segundo semestre. Menos pausas, CPC em queda e as duas campanhas no ar — mas o freio de mão da recarga diária ainda segura o volume que a conta já mostrou ser capaz de entregar.",
  heroEmphasis: "sétimo mês",
  metaChips: [
    { k: "Período", v: "22/10 – 22/11" },
    { k: "Plataforma", v: "Google Ads" },
    { k: "Região", v: "Itanhaém · Mongaguá · Peruíbe" },
    { k: "Ciclo", v: "7º mês" },
  ],
  overviewIntro:
    "Em 32 dias, com orçamento mantido em R$ 65/dia e só 4 dias sem campanha, o Studio 21 gerou 78 mensagens no WhatsApp. Impressões e cliques no patamar de outubro, CPC em R$ 1,31 — o melhor do ciclo recente — e custo por contato em R$ 18,98.",
  overviewHighlight:
    "As pausas caíram de 7 para 4 dias. A conta está mais contínua. Ainda assim, a recarga diária sem folga impede o Google de investir nos dias de maior demanda. É o mesmo freio de mão de sempre: a operação funciona, mas abaixo da potência que outubro já comprovou.",
  kpis: [
    {
      value: "13,8K",
      label: "Impressões",
      description: "O Studio 21 apareceu no Google quase 14 mil vezes no período.",
      accent: "blue",
    },
    {
      value: "1.133",
      label: "Cliques",
      description: "Volume de cliques estável vs. outubro, com menos dias parados.",
      accent: "red",
    },
    {
      value: "78",
      label: "Mensagens",
      description: "Contatos no WhatsApp. Abaixo do recorde de outubro, ainda sólido.",
      accent: "yellow",
    },
    {
      value: "R$1,5K",
      label: "Investimento",
      description: "Custo em mídia: R$ 1.480. Recargas no período equivalentes ao investido.",
      accent: "green",
    },
  ],
  dashboardSrc: dashNovembro,
  agencyWork: {
    intro:
      "No sétimo mês a gestão protegeu a eficiência das duas campanhas, acompanhou a continuidade melhorada e manteve o diagnóstico claro: o teto não é orçamento diário — é folga de saldo.",
    items: [
      "Monitoramento contínuo de entrega, saldo e curva de aprendizado das duas campanhas",
      "Acompanhamento da redução de pausas (7 → 4 dias) com recarga pelo próprio cliente",
      "Diagnóstico das paradas em 25/10, 01/11, 15 e 16/11 e do impacto na entrega",
      "Proteção de qualidade de busca: negativações e ajustes para preservar CPC",
      "Otimização de Serviços gerais, que chegou a CPC de R$ 0,57 e R$ 10,78 por contato",
      "Manutenção da campanha premium (Mechas + Mega Hair) com 42 WhatsApps no ciclo",
    ],
  },
  campaignsNote:
    "Duas campanhas ativas: Serviços gerais (R$ 25/dia) e Mechas + Mega Hair (R$ 40/dia). A Performance Max permanece pausada e não gerou entrega no período.",
  campaignsIntro:
    "Serviços gerais entregaram eficiência máxima: 36 mensagens a R$ 10,78 por contato, com CPC de R$ 0,57. Mechas + Mega Hair repetiu o volume de outubro — 42 mensagens — e concentrou a maior parte do investimento, com 9,38% de conversão.",
  campaignsInsight:
    "Das 78 mensagens, 36 vieram de Serviços gerais e 42 de Mechas + Mega Hair. Pelo segundo mês seguido a campanha premium lidera em volume de WhatsApp. Quase 1 em cada 11 cliques de mechas e mega hair virou contato: demanda consistente por procedimento de maior valor.",
  campaigns: [
    {
      id: "geral",
      name: "Serviços gerais",
      subtitle: "Salão de beleza · cabeleireiro · corte · R$ 25/dia",
      accent: "blue",
      iconKey: "scissors",
      metrics: {
        impressions: 7611,
        clicks: 685,
        conversions: 36,
        cost: 388.21,
        cpc: 0.57,
        costPerConv: 10.78,
        convRate: 5.26,
        ctr: 9.0,
      },
    },
    {
      id: "high-ticket",
      name: "Mechas + Mega Hair",
      subtitle: "Luzes · mechas · mega hair · R$ 40/dia",
      accent: "yellow",
      iconKey: "sparkles",
      metrics: {
        impressions: 6229,
        clicks: 448,
        conversions: 42,
        cost: 1092.27,
        cpc: 2.44,
        costPerConv: 26.01,
        convRate: 9.38,
        ctr: 7.19,
      },
    },
  ],
  comparison: {
    leftLabel: "6º mês",
    rightLabel: "7º mês",
    intro:
      "Impressões e cliques no mesmo patamar de outubro, com menos pausas e CPC melhor (R$ 1,31). Mensagens caíram de 89 para 78 (−12%). A conta ficou mais contínua, mas ainda sem folga para repetir os picos do mês anterior.",
    warning:
      "Quatro dias sem campanha: 25/10, 01/11, 15/11 e 16/11. Melhora clara vs. os 7 dias de outubro — e bem longe dos 13 de setembro. O padrão de interrupção diminuiu. O freio que resta é a recarga diária no mínimo, sem saldo para os dias de maior busca.",
    prev: {
      impressions: 13295,
      clicks: 1132,
      conversions: 89,
      cost: 1575.74,
      cpc: 1.39,
      costPerConv: 17.7,
    },
    current: {
      impressions: 13840,
      clicks: 1133,
      conversions: 78,
      cost: 1480.48,
      cpc: 1.31,
      costPerConv: 18.98,
      convRate: 6.88,
      ctr: 8.19,
    },
  },
  investment: {
    intro:
      "O custo em mídia foi de R$ 1.480,48. O cliente segue recarregando direto na conta. As recargas no período equivaleram praticamente a esse valor.",
    mediaCostDisplay: "R$ 1.480",
    daysLabel: "32 dias",
    bars: [
      {
        label: "Recargas ≈ mídia",
        value: "R$ 1.480",
        pct: 100,
        note: "Valor pago em recargas praticamente igual ao custo em mídia do período.",
      },
    ],
    sideNotes: [
      "Pausas caíram de novo: 13 → 7 → 4 dias. Continuidade melhorou. O que não mudou é a lógica da recarga diária com saldo mínimo: o Google não guarda verba para os dias em que a região busca mais.",
    ],
    proofTitle: "O freio de mão",
    proofText:
      "Outubro mostrou o teto: 25 WhatsApps em três dias com saldo extra. Novembro rodou com menos buracos, mas sem essa folga. Resultado: volume estável de cliques, menos mensagens. A conta não perdeu eficiência de CPC — perdeu potência de pico.",
  },
  reach: {
    highlightNumber: "13.840",
    intro:
      "Impressões +4% vs. outubro, com CTR em 8,19%. Alcance no mesmo nível do melhor mês da operação, com apenas 4 dias sem entrega.",
    cards: [
      {
        title: "Presença no momento certo",
        text: "Nos dias com saldo, os anúncios apareceram para quem buscava salão, cabeleireiro, mechas ou mega hair em Itanhaém, Mongaguá e Peruíbe.",
        iconKey: "target",
      },
      {
        title: "4 dias sem campanha",
        text: "Paradas em 25/10, 01/11, 15/11 e 16/11. Metade do que foi outubro, e bem menos que setembro. A continuidade está melhor — e ainda dá para fechar os buracos restantes.",
        iconKey: "pause",
      },
      {
        title: "Sem pico de folga",
        text: "Diferente de 13 a 15/10, este ciclo não teve recarga acima do mínimo nos dias de demanda. O gráfico mostra o teto diário, não a potência máxima da conta.",
        iconKey: "trendingUp",
      },
    ],
  },
  clicks: {
    highlightNumber: "1.133",
    titleAfter: "pessoas demonstraram interesse",
    intro:
      "Cliques praticamente iguais a outubro, com CPC médio em R$ 1,31 (−6%). Serviços gerais a R$ 0,57 por clique. Continuidade ajudou a eficiência; o que faltou foi saldo para converter o mesmo volume de interesse em mais WhatsApps.",
    funnel: [
      { label: "Viram o anúncio", value: 13840, max: 13840, accent: "blue" },
      { label: "Clicaram para saber mais", value: 1133, max: 13840, accent: "red" },
      { label: "Mensagem no WhatsApp", value: 78, max: 13840, accent: "yellow" },
    ],
    cpcDisplay: "R$ 1,31",
    cpcBadge: "Melhor CPC do ciclo",
    cpcNote:
      "CPC −6% vs. outubro. Serviços gerais a R$ 0,57. Com menos interrupções, a conta mantém o aprendizado e o custo por clique continua caindo.",
    miniStats: [
      { v: "13,8K", l: "Vistas" },
      { v: "1.133", l: "Cliques" },
      { v: "78", l: "WhatsApp" },
    ],
  },
  audience: {
    intro:
      "O perfil se manteve: mulheres adultas na região do salão, buscando ativamente serviços de beleza no Google. Quase toda a conversão veio do celular.",
    cards: [
      {
        title: "Gênero predominante",
        big: "Mulheres",
        text: "A comunicação continua atingindo quem decide agendar, o público principal do Studio 21.",
        iconKey: "users",
      },
      {
        title: "Faixa etária principal",
        big: "35 – 54 anos",
        text: "Perfil com rotina e poder de compra, alinhado a serviços do dia a dia e a procedimentos de maior valor.",
        iconKey: "calendar",
      },
      {
        title: "Região de origem",
        big: "Itanhaém · Mongaguá · Peruíbe",
        text: "Leads da área de atuação do salão. Sem desperdício fora da região.",
        iconKey: "mapPin",
      },
      {
        title: "Origem dos leads",
        big: "100% Pesquisa Google",
        text: "Contatos de quem já estava buscando o serviço no momento do anúncio.",
        iconKey: "search",
      },
    ],
  },
  funnel: {
    intro:
      "O Google Ads entrega até a mensagem no WhatsApp. Agendamento e faturamento ficam no atendimento do salão. A operação segue mensurando o trecho sob gestão da campanha: do clique ao contato.",
    steps: [
      { label: "Anúncio visto", value: "13.840" },
      { label: "Clique", value: "1.133" },
      { label: "WhatsApp", value: "78" },
    ],
    afterTitle: "Depois do WhatsApp",
    afterText:
      "Com 78 mensagens no período e cerca de 449 no acumulado da operação, o retorno de agenda e faturamento completaria o ROI. Esse dado comercial não foi compartilhado. A campanha cumpre a parte dela: levar a pessoa certa até o WhatsApp do salão.",
  },
  strategy: {
    title: "Mais continuidade.",
    titleSoft: "Mesmo freio.",
    intro:
      "O sétimo mês abre o segundo semestre com a conta mais estável: só 4 dias parados. CPC no melhor nível recente. O volume de WhatsApp, porém, ficou abaixo do recorde de outubro — exatamente o mês em que houve saldo extra nos dias de demanda.",
    badTitle: "Recarga mínima ainda limita",
    badItems: [
      "Orçamento permanece em R$ 65/dia (R$ 25 gerais + R$ 40 premium)",
      "Recargas diárias cobrem no máximo 1 dia, sem folga para picos",
      "4 dias parados (melhorou, mas ainda corta entrega)",
      "Google não consegue guardar verba para os dias de maior demanda",
      "Sem pico de saldo, a conta não repete os 25 leads em 72h de outubro",
    ],
    goodTitle: "O que o mês mostrou",
    goodItems: [
      "Pausas caíram de 7 para 4 dias — melhor continuidade da operação recente",
      "CPC em R$ 1,31, o menor do ciclo recente (−6% vs. outubro)",
      "Serviços gerais: CPC R$ 0,57 e R$ 10,78 por WhatsApp",
      "Mechas + Mega Hair: 42 mensagens pelo 2º mês seguido",
      "13,8K impressões e 1.133 cliques no patamar do melhor mês",
    ],
    extraTitle: "A conta já mostrou o teto",
    extraText:
      "Em outubro, com saldo extra em 13, 14 e 15/10, vieram 25 contatos em três dias. Novembro teve mais dias no ar e menos mensagens. Não é falta de demanda na região. É falta de saldo disponível quando a busca sobe. Recarga semanal contínua continua sendo a alavanca.",
  },
  budget: {
    cards: [
      {
        label: "Orçamento atual",
        value: "R$ 65",
        suffix: "/dia",
        note: "Mantido desde o 3º mês (R$ 25 gerais + R$ 40 Mechas). O teto diário não é o gargalo. É a folga de saldo nos dias de demanda.",
      },
      {
        label: "Recarga recomendada",
        value: "R$ 455",
        suffix: "/sem",
        note: "R$ 65 × 7 dias, inclusive domingo. Uma recarga semanal elimina as 4 pausas restantes e libera os picos que outubro já comprovou.",
      },
      {
        label: "Projeção mensal",
        value: "R$ 1.950",
        note: "Mantendo R$ 65/dia com saldo contínuo, o investimento mensal fica em torno de R$ 1.950. Novembro chegou a R$ 1.480 com 4 dias off. Com folga, o volume acompanha a demanda.",
        highlight: true,
      },
    ],
  },
  conclusion: {
    title: "Conta mais estável.",
    titleSoft: "Potência ainda travada.",
    intro:
      "Novembro entrega continuidade melhor, o melhor CPC recente e Mechas repetindo 42 contatos. O segundo semestre começa com a operação madura — e com o mesmo diagnóstico de sempre: sem saldo de folga, o Google não gasta quando a região busca.",
    items: [
      {
        n: "01",
        title: "Passar para recarga semanal",
        text: "~R$ 455/semana a R$ 65/dia. É a mudança que fecha os 4 dias restantes e libera os picos que outubro já mostrou serem possíveis.",
      },
      {
        n: "02",
        title: "Não deixar a conta zerar",
        text: "Mesmo com menos pausas, cada dia sem saldo entrega a busca da região para a concorrência e força o Google a reaprender.",
      },
      {
        n: "03",
        title: "Manter as duas campanhas",
        text: "Gerais trazem eficiência extrema (R$ 10,78/msg, CPC R$ 0,57). Mechas + Mega Hair sustentou 42 contatos de novo. A estrutura dual está consolidada.",
      },
      {
        n: "04",
        title: "Usar outubro como referência de teto",
        text: "25 leads em 72 horas com saldo extra não foi exceção. Foi a conta operando perto da potência máxima. Novembro rodou sem essa folga.",
      },
    ],
    quote:
      "Setenta e oito mensagens com o melhor CPC do ciclo recente e só quatro dias parados. A continuidade melhorou. O freio de mão da recarga diária ainda segura o volume que a conta já provou ser capaz de gerar.",
  },
  footerLabel: "Relatório de performance · 7º mês · 2º semestre · Google Ads · 22/10 – 22/11/2026",
};
