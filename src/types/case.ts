export interface CaseMetric {
  value: string;
  label: string;
  /** Contexto humanizado — ex.: média diária, o que o número representa */
  context?: string;
}

export interface CaseGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseColor {
  name: string;
  hex: string;
}

export interface CaseTypography {
  heading: string;
  body: string;
}

export interface CaseTestimonial {
  quote: string;
  author: string;
  role?: string;
}

export interface CaseNextProject {
  slug: string;
  title: string;
  coverImage: string;
}

export interface CaseProcessStep {
  phase: string;
  title: string;
  description: string;
}

export interface CaseBeforeAfterItem {
  label?: string;
  before: CaseGalleryItem;
  after: CaseGalleryItem;
}

/* ─── Storytelling ─── */

export interface CaseDecision {
  title: string;
  description: string;
  rationale?: string;
}

export interface CaseStoryTimelineEvent {
  date?: string;
  phase?: string;
  title: string;
  description: string;
}

export interface CaseBackstageItem {
  title: string;
  description: string;
  image?: CaseGalleryItem;
}

export interface CaseStorytelling {
  /** Contexto de mercado, cliente e cenário inicial */
  context?: string;
  /** Narrativa estendida do desafio — complementa `Case.challenge` */
  challenge?: string;
  strategy?: string;
  decisions?: CaseDecision[];
  lessonsLearned?: string[];
  impact?: string;
  timeline?: CaseStoryTimelineEvent[];
  backstage?: CaseBackstageItem[];
  processGallery?: CaseGalleryItem[];
}

/* ─── Design ─── */

export interface CaseUIHighlight {
  title: string;
  description: string;
  image?: CaseGalleryItem;
}

export interface CaseDesignComponent {
  name: string;
  description: string;
  usage?: string;
}

export interface CaseInteraction {
  name: string;
  description: string;
}

export interface CaseDesignDetails {
  /** Complementa `Case.typography` com detalhes adicionais */
  typography?: CaseTypography;
  /** Complementa `Case.colors` com detalhes adicionais */
  colors?: CaseColor[];
  uiHighlights?: CaseUIHighlight[];
  components?: CaseDesignComponent[];
  interactions?: CaseInteraction[];
}

/* ─── Desenvolvimento ─── */

export interface CaseIntegration {
  name: string;
  description: string;
  purpose?: string;
}

export interface CaseDevelopment {
  architecture?: string;
  integrations?: CaseIntegration[];
  performanceOptimizations?: string[];
  accessibility?: string[];
  seo?: string[];
}

/* ─── Marketing ─── */

export interface CaseMarketing {
  positioning?: string;
  copyStrategy?: string;
  conversionStrategy?: string;
  ctaPrimary?: string;
  /** Se definido, o botão principal abre WhatsApp com esta mensagem */
  ctaWhatsAppMessage?: string;
  /** Itens analisados no diagnóstico gratuito — exibidos no CTA final */
  ctaBullets?: string[];
}

export interface CaseInsightItem {
  title: string;
  description: string;
}

export interface CaseEvidenceSlot {
  label: string;
  description?: string;
}

export interface CaseSystemFlowStep {
  label: string;
  /** Microcopy curto abaixo do label */
  hint?: string;
  /** demand = entrada do usuário · system = touchpoint Raise · conversion = fechamento */
  kind?: "demand" | "system" | "conversion";
}

export interface CaseDeliverableItem {
  label: string;
  hint?: string;
}

export type CaseDeliverable = string | CaseDeliverableItem;

export interface CaseTransformItem {
  label: string;
  hint?: string;
}

export type CaseTransformEntry = string | CaseTransformItem;

export interface CaseTransformSide {
  outcome: string;
  items: CaseTransformEntry[];
}

/** Configuração estendida do hero — casos curados (ex.: UNIP) */
export interface CaseHeroMetaSheet {
  client: string[];
  segment: string;
  services: string[];
  period: string;
}

export interface CaseHeroExtended {
  logo?: string;
  brand?: string;
  location?: string;
  badge?: string;
  /** Identidade de coleção — ex.: "01" + "Educação" */
  caseNumber?: string;
  caseVertical?: string;
  headlineLines?: string[];
  /** Lead editorial abaixo do título — usado quando o h1 vem de `headlineLines` */
  lead?: string;
  heroMetrics?: CaseMetric[];
  ctaLabel?: string;
  ctaHref?: string;
  metaSheet?: CaseHeroMetaSheet;
  /** `ambient` = fundo escuro sem imagem (evita poluição visual com LP) */
  background?: "image" | "ambient";
  /** Preview da LP ou site no painel direito do split hero */
  panelImage?: string;
  /** `wide` mostra a captura da LP sem recorte retrato */
  panelLayout?: "portrait" | "wide";
}

/* ─── Resultados estendidos ─── */

export interface CaseQualitativeResult {
  title: string;
  description: string;
}

export interface CaseClientWin {
  title: string;
  description: string;
}

export interface CaseResultsExtended {
  /** Complementa `Case.metrics` com métricas adicionais */
  metrics?: CaseMetric[];
  qualitativeResults?: CaseQualitativeResult[];
  clientWins?: CaseClientWin[];
}

/* ─── Conteúdo ─── */

export interface CaseFAQ {
  question: string;
  answer: string;
}

export interface CaseCuriosity {
  title: string;
  description: string;
}

export interface CaseQuote {
  quote: string;
  author: string;
  role?: string;
  context?: string;
}

export interface CaseContentBlock {
  faqs?: CaseFAQ[];
  curiosities?: CaseCuriosity[];
  quotes?: CaseQuote[];
  problemIntro?: string;
  problemConsequence?: string;
  problemClosing?: string;
  problemChannels?: string[];
  quoteContext?: string;
  landingTitle?: string;
  landingDescription?: string;
  landingScrollHint?: string;
  transformBefore?: CaseTransformSide;
  transformAfter?: CaseTransformSide;
  transformIntro?: string;
  transformClosing?: string;
  /** Entregáveis Raise One — seção discreta de autoria */
  agencyDeliverables?: CaseDeliverable[];
  deliverablesIntro?: string;
  resultsIntro?: string;
  whyItWorkedTitle?: string;
  whyItWorkedIntro?: string;
  whyItWorked?: CaseInsightItem[];
  lessonsTitle?: string;
  lessonsIntro?: string;
  lessonsLearned?: CaseInsightItem[];
  evidenceTitle?: string;
  evidenceIntro?: string;
  evidenceSlots?: CaseEvidenceSlot[];
  systemFlowIntro?: string;
  systemFlow?: CaseSystemFlowStep[];
}

/* ─── Case ─── */

export interface Case {
  slug: string;
  /** Quando true, o case permanece no acervo interno e some da exibição pública. */
  archived?: boolean;
  title: string;
  subtitle: string;
  client: string;
  industry: string;
  category: string;
  year: number;
  website?: string;
  coverImage: string;
  heroImage: string;
  description: string;
  challenge: string;
  solution: string;
  goals: string[];
  deliverables: string[];
  technologies: string[];
  gallery: CaseGalleryItem[];
  colors: CaseColor[];
  typography: CaseTypography;
  metrics: CaseMetric[];
  testimonial?: CaseTestimonial;
  nextProjects: CaseNextProject[];
  process?: CaseProcessStep[];
  beforeAfter?: CaseBeforeAfterItem[];

  /** Narrativa e storytelling do projeto */
  storytelling?: CaseStorytelling;
  /** Detalhes de design além dos campos base */
  design?: CaseDesignDetails;
  /** Arquitetura, integrações e otimizações técnicas */
  development?: CaseDevelopment;
  /** Posicionamento e estratégia de conversão */
  marketing?: CaseMarketing;
  /** Resultados qualitativos e vitórias do cliente */
  results?: CaseResultsExtended;
  /** FAQs, curiosidades e citações adicionais */
  content?: CaseContentBlock;
  /** Hero estendido — identidade, ficha, métricas */
  heroExtended?: CaseHeroExtended;
}
