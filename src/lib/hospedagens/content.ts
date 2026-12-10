import type { HomeFaqItem } from "@/lib/home/content";

export const hospedagensPath = "/solucoes/hospedagens";

export const hospedagensSeo = {
  title: "Soluções para Pousadas e Hotéis | Raise One",
  description:
    "Atraia mais hóspedes com Google Ads, landing pages e produção audiovisual. Conheça o projeto da Raise One que gerou 551 contatos para a Colônia FEM.",
};

export const hospedagensWhatsAppMessage =
  "Olá! Vi a página de soluções para hospedagens da Raise One e gostaria de uma análise da minha hospedagem.";

export const hospedagensNav = [
  { label: "Solução", href: "#solucao" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Resultados", href: "#resultados" },
] as const;

export const heroMetrics = [
  { value: 551, kind: "int" as const, label: "contatos gerados" },
  { value: 1310, kind: "int" as const, label: "cliques" },
  { value: 4.15, kind: "currency" as const, label: "por contato" },
];

export const problemBlocks = [
  {
    title: "Baixa visibilidade",
    text: "A hospedagem existe, mas não aparece quando alguém pesquisa onde ficar na região.",
  },
  {
    title: "Dependência de plataformas",
    text: "Indicação, redes sociais e sites de reserva concentram a chegada de novos hóspedes.",
  },
  {
    title: "Presença digital fraca",
    text: "Sem uma página que apresente a experiência, o interesse não tem para onde ir.",
  },
];

export const searchExamples = [
  "Pousada em Itanhaém",
  "Hotel em Peruíbe",
  "Pousada com piscina na Baixada Santista",
  "Hospedagem perto da praia",
  "Hotel com pensão completa",
];

export const solutionSteps = [
  {
    number: "01",
    title: "Estratégia e posicionamento",
    text: "Definimos como a hospedagem deve ser encontrada: território, diferenciais e as pesquisas que já mostram intenção de se hospedar.",
  },
  {
    number: "02",
    title: "Identidade e produção audiovisual",
    text: "Organizamos a marca e produzimos fotografia e vídeo da experiência real, para a hospedagem ser reconhecida antes do primeiro contato.",
  },
  {
    number: "03",
    title: "Landing page de conversão",
    text: "Uma página para apresentar o estabelecimento e levar a pessoa ao WhatsApp, sem depender de um site genérico.",
  },
  {
    number: "04",
    title: "Google Ads",
    text: "Campanhas de busca para colocar a hospedagem diante de quem pesquisa onde ficar na região.",
  },
  {
    number: "05",
    title: "Mensuração e otimização",
    text: "Acompanhamos cliques e contatos, lemos o que a campanha mostra e ajustamos a operação enquanto ela está no ar.",
  },
];

export const caseDeliverables = [
  "Identidade visual",
  "Fotografia profissional",
  "Filme comercial",
  "Landing page",
  "Google Ads",
  "Mensuração",
  "Gestão e otimização",
];

export const caseMetrics = [
  { value: 551, kind: "int" as const, label: "Contatos gerados" },
  { value: 1310, kind: "int" as const, label: "Cliques" },
  { value: 4.15, kind: "currency" as const, label: "Por contato" },
];

export const deliveryBlocks = [
  {
    key: "identidade",
    title: "Identidade visual",
    text: "Marca, paleta e aplicações para a hospedagem ser reconhecida no anúncio, na página e no lugar.",
  },
  {
    key: "producao",
    title: "Fotografia e vídeo",
    text: "Imagens e filme da experiência real. É o que a pessoa vê antes de chamar no WhatsApp.",
  },
  {
    key: "pagina",
    title: "Landing page",
    text: "A página que apresenta acomodação, estrutura e localização e conduz ao contato.",
  },
  {
    key: "ads",
    title: "Google Ads",
    text: "Anúncios de busca para quem já pesquisa hospedagem. A mídia é paga ao Google, à parte do projeto.",
  },
  {
    key: "mensuracao",
    title: "Mensuração",
    text: "Do clique no anúncio à visita e ao contato no WhatsApp. Contato contabilizado não é reserva confirmada.",
  },
  {
    key: "gestao",
    title: "Gestão contínua",
    text: "A estrutura segue depois da publicação. A campanha é lida e ajustada enquanto permanece no ar.",
  },
];

export const differentials = [
  {
    number: "01",
    title: "Experiência prática no segmento",
    text: "O ponto de partida é um projeto real de hospedagem, com operação, fotografia, página e campanha no mesmo caminho.",
  },
  {
    number: "02",
    title: "Execução integrada",
    text: "Estratégia, design, desenvolvimento, audiovisual e mídia ficam na Raise One, no mesmo discurso.",
  },
  {
    number: "03",
    title: "Decisões orientadas por dados",
    text: "Cliques e contatos entram na leitura da campanha. O ajuste vem do que a operação mostra.",
  },
  {
    number: "04",
    title: "Visão comercial",
    text: "O objetivo é colocar a hospedagem diante de quem já quer se hospedar e abrir uma conversa de reserva direta.",
  },
];

export const hospedagensFaq: HomeFaqItem[] = [
  {
    question: "Preciso já ter um site?",
    answer:
      "Não. A estrutura inclui uma landing page para apresentar a hospedagem e receber quem chega pelo Google. Se o estabelecimento já tem site, avaliamos se ele sustenta a campanha ou se uma página nova deixa o caminho mais direto.",
  },
  {
    question: "Vocês atendem somente pousadas?",
    answer:
      "Não somente. O foco são pousadas, hotéis independentes, colônias de férias, chalés e outros meios de hospedagem de pequeno e médio porte. A prospecção começa pela Baixada Santista.",
  },
  {
    question: "Preciso investir em Google Ads além do serviço?",
    answer:
      "Sim. O valor dos anúncios é pago diretamente ao Google, separado do trabalho da Raise One. Na análise inicial, explicamos como esse investimento entra na operação.",
  },
  {
    question: "Vocês garantem uma quantidade de reservas?",
    answer:
      "Não. Não prometemos um número de reservas. O trabalho é estruturar um canal para que pessoas que já pesquisam hospedagem encontrem o estabelecimento e entrem em contato. No projeto da Colônia FEM, os 551 contatos são cliques nos botões de WhatsApp, não reservas confirmadas.",
  },
  {
    question: "Quanto tempo leva para começar?",
    answer:
      "Depende do que a hospedagem já tem de marca, fotos e página. Depois da análise inicial, apresentamos o caminho e um prazo realista para colocar a estrutura no ar.",
  },
  {
    question: "A estratégia funciona fora da Baixada Santista?",
    answer:
      "A lógica vale onde existe busca ativa por hospedagem. Começamos pela Baixada Santista porque é onde já temos uma operação real em andamento. Fora dessa região, olhamos demanda e concorrência antes de propor a estrutura.",
  },
];
