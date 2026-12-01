"use client";

import type { Proposal } from "../types";
import {
  TAY_GRILL_INVESTMENT,
  TAY_GRILL_NAV,
  TAY_GRILL_PRICES_READY,
  TAY_GRILL_PRICING,
  TAY_GRILL_REFERENCE as C,
} from "../reference/tay-grill-content";
import {
  ProposalRoadmapTimeline,
  polishedCard,
} from "../components/ProposalReferenceBlocks";
import { R1ProposalNav } from "../shell/R1ProposalNav";
import { R1ScrollProgress } from "../shell/R1ScrollProgress";
import {
  r1LabelClass,
  r1ScrollAnchor,
  r1Shell,
  r1ShellWide,
  r1SectionPy,
} from "../shell/r1-tokens";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Camera,
  Check,
  CircleDollarSign,
  Clapperboard,
  Flame,
  Handshake,
  Instagram,
  Link2,
  MapPin,
  Megaphone,
  Moon,
  RefreshCw,
  Settings2,
  Sparkles,
  Sun,
  Target,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import type { ReactNode } from "react";

function IconPill({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]",
        className,
      )}
    >
      <Icon className="h-4 w-4 text-emerald-400/85" strokeWidth={2} />
    </span>
  );
}

function Section({
  id,
  label,
  title,
  children,
  alt,
  icon: Icon,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  alt?: boolean;
  icon?: LucideIcon;
}) {
  return (
    <section
      id={id}
      className={cn(
        r1ScrollAnchor,
        r1SectionPy,
        "border-b border-white/[0.06]",
        alt ? "bg-white/[0.012]" : "",
      )}
    >
      <div className={r1Shell}>
        <div className="flex items-start gap-3">
          {Icon && <IconPill icon={Icon} />}
          <div className="min-w-0">
            <p className={r1LabelClass}>{label}</p>
            <h2 className="mt-2 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
          </div>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

const GOAL_ICONS: Record<string, LucideIcon> = {
  "Mais clientes": Users,
  "Mais pedidos": UtensilsCrossed,
  "Uma marca mais forte": Flame,
  "Crescimento do delivery noturno": Moon,
  "Relacionamento com o público": Handshake,
};

const STAGE_ICONS = [Settings2, Instagram, Megaphone, BarChart3] as const;
const FRONT_ICONS = [Instagram, Camera] as const;

const SUMMARY_TONE: Record<string, string> = {
  default: "text-white",
  media: "text-sky-200",
  highlight: "text-emerald-300",
  range: "text-white",
};

export function TayGrillReferenceProposalPage({ proposal }: { proposal: Proposal }) {
  const ctaLabel = TAY_GRILL_PRICES_READY ? C.cta.label : C.cta.pendingLabel;
  const ctaMessage = TAY_GRILL_PRICES_READY ? C.cta.message : C.cta.pendingMessage;
  const ctaHref = buildWhatsAppUrl(ctaMessage, proposal.content?.cta?.whatsappPhone);
  const inv = TAY_GRILL_INVESTMENT;

  return (
    <div className="min-h-screen bg-[#090909] text-white antialiased">
      <R1ScrollProgress />
      <R1ProposalNav ctaHref={ctaHref} ctaLabel={ctaLabel} />

      <header
        id="top"
        className={cn(r1ScrollAnchor, "relative overflow-hidden border-b border-white/[0.06]")}
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-24 top-8 h-[420px] w-[420px] rounded-full bg-orange-500/[0.07] blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-[320px] w-[320px] rounded-full bg-emerald-500/[0.05] blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-orange-500/70 via-emerald-500/50 to-transparent" />
        </div>

        <div className={cn(r1ShellWide, "relative z-10 w-full py-12 sm:py-14 lg:max-w-7xl lg:py-16")}>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-10">
            <div className="relative z-10 max-w-xl lg:pl-6 xl:pl-10 2xl:pl-12">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-sm font-medium text-emerald-400/90">{C.company}</p>
                <span className="hidden h-1 w-1 rounded-full bg-white/25 sm:inline-block" aria-hidden />
                <p className="flex items-center gap-1.5 text-xs text-white/45">
                  <MapPin className="h-3 w-3" strokeWidth={2} />
                  {C.client}
                </p>
              </div>

              <span className="mt-5 inline-flex rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/55">
                {C.hero.eyebrow}
              </span>

              <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.5rem] xl:text-[2.7rem]">
                <span className="block">{C.hero.headlineLines[0]}</span>
                <span className="block text-white/90">{C.hero.headlineLines[1]}</span>
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-white/68 sm:text-[1.05rem]">
                {C.hero.lead}
              </p>

              <p className="mt-5 border-l-2 border-orange-500/60 pl-4 text-sm font-medium text-white/75 sm:pl-5">
                {C.hero.strategyLine}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {C.hero.pillars.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-100/85"
                  >
                    <Check className="h-3 w-3 text-emerald-400/80" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#etapas"
                className="mt-7 inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/15"
              >
                {C.hero.cta}
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>

            <aside className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.08] blur-3xl"
                aria-hidden
              />
              <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent shadow-[0_28px_60px_rgba(0,0,0,0.45)]">
                <div className="h-1 bg-gradient-to-r from-orange-500/80 via-amber-500/50 to-emerald-500/40" />
                <div className="p-5 sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-300/80">
                    {C.goals.priorityLabel}
                  </p>
                  <h2 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Desenvolver a demanda do período noturno
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    Preparar a estrutura, manter a comunicação e gerar demanda, aproveitando o
                    sistema de pedidos que o Tay Grill já possui.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      { icon: Settings2, label: "Implantação da estrutura digital" },
                      { icon: Clapperboard, label: "8 publicações · 4 Reels · 12 Stories" },
                      { icon: Megaphone, label: "Meta Ads + Google Ads" },
                    ].map((row) => (
                      <li
                        key={row.label}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-black/25 px-3.5 py-3"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/10 text-orange-300/90">
                          <row.icon className="h-4 w-4" strokeWidth={2} />
                        </span>
                        <span className="text-sm font-medium text-white/80">{row.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <div className="flex justify-center pb-5 pt-2 text-white/30 lg:pb-6">
          <ArrowDown className="h-4 w-4 animate-bounce text-emerald-400/60" />
        </div>
      </header>

      <nav className="sticky top-16 z-40 border-b border-white/[0.06] bg-[#090909]/95 backdrop-blur-xl">
        <div className="overflow-x-auto">
          <div className="mx-auto flex w-max gap-1 px-4 py-2 sm:px-6">
            {TAY_GRILL_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-white/45 transition-colors hover:bg-white/[0.04] hover:text-white/80"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main>
        <Section
          id="contexto"
          label="01. Uma nova etapa"
          title={C.context.headline}
          icon={Flame}
        >
          <p className="mb-5 max-w-3xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {C.context.lead}
          </p>
          <p className="mb-5 max-w-3xl text-base leading-relaxed text-white/65">{C.context.body}</p>
          <div className={cn(polishedCard, "max-w-3xl")}>
            <div className="h-1 bg-gradient-to-r from-orange-500/60 to-transparent" />
            <div className="p-5 sm:p-6">
              <p className="text-base font-semibold leading-relaxed text-white">{C.context.proposal}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/55">{C.context.closing}</p>
            </div>
          </div>
        </Section>

        <Section
          id="objetivos"
          label="02. O que queremos alcançar"
          title={C.goals.headline}
          alt
          icon={Target}
        >
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/65">{C.goals.lead}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {C.goals.items.map((item) => {
              const Icon = GOAL_ICONS[item.title] ?? Sparkles;
              return (
                <article key={item.title} className={polishedCard}>
                  <div className="h-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10">
                        <Icon className="h-4 w-4 text-emerald-400/85" strokeWidth={2} />
                      </span>
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-white/55">{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className={cn(polishedCard, "mt-8")}>
            <div className="h-1 bg-gradient-to-r from-orange-500/70 to-transparent" />
            <div className="flex gap-4 p-5 sm:p-6">
              <IconPill icon={Moon} className="mt-0.5 bg-orange-500/10" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-300/80">
                  {C.goals.priorityLabel}
                </p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-white">
                  {C.goals.priority}
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="etapas"
          label="03. Como a Raise One vai trabalhar"
          title={C.stages.headline}
          icon={RefreshCw}
        >
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/65">{C.stages.lead}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {C.stages.items.map((stage, i) => {
              const Icon = STAGE_ICONS[i] ?? Sparkles;
              return (
                <article key={stage.title} className={polishedCard}>
                  <div className="h-1 bg-gradient-to-r from-emerald-500/60 to-transparent" />
                  <div className="p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                      <Icon className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                    </span>
                    <p className="mt-4 font-mono text-[10px] font-semibold text-white/30">
                      {stage.number}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-white">{stage.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{stage.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section
          id="implantacao"
          label="04. Implantação e estrutura digital"
          title={C.implantation.headline}
          alt
          icon={Link2}
        >
          <p className="mb-5 max-w-3xl text-base leading-relaxed text-white/65">
            {C.implantation.lead}
          </p>
          <div className={cn(polishedCard, "mb-8 max-w-3xl")}>
            <div className="h-1 bg-gradient-to-r from-sky-500/60 to-transparent" />
            <div className="p-5">
              <p className="text-sm leading-relaxed text-white/70">{C.implantation.existingNote}</p>
            </div>
          </div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
            {C.implantation.itemsLabel}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {C.implantation.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-3 text-[13px] font-medium text-white/75"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
          <div className={cn(polishedCard, "mt-6")}>
            <div className="h-1 bg-gradient-to-r from-emerald-500/60 to-transparent" />
            <div className="p-5 sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/75">
                Objetivo
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{C.implantation.objective}</p>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
                {C.implantation.optionalTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {C.implantation.optionalBody}
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="comunicacao"
          label="05. Comunicação e conteúdo"
          title={C.fronts.headline}
          icon={Instagram}
        >
          <p className="mb-10 max-w-3xl text-base leading-relaxed text-white/65">{C.fronts.lead}</p>
          <div className="space-y-6">
            {C.fronts.items.map((front, i) => {
              const Icon = FRONT_ICONS[i] ?? Sparkles;
              return (
                <article key={front.title} className={polishedCard}>
                  <div
                    className={cn(
                      "h-1 bg-gradient-to-r",
                      i === 0 ? "from-emerald-500/70 to-transparent" : "from-sky-500/60 to-transparent",
                    )}
                  />
                  <div className="p-5 sm:p-6 lg:p-7">
                    <div className="flex flex-wrap items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                        <Icon className="h-5 w-5 text-emerald-400/90" strokeWidth={2} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] font-semibold text-white/30">
                          {front.number}
                        </p>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/70">
                          {front.subtitle}
                        </p>
                        <h3 className="mt-1 text-xl font-bold text-white">{front.title}</h3>
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
                          {front.body}
                        </p>
                      </div>
                    </div>
                    <p className="mb-3 mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
                      O que faremos
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {front.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 text-[13px] font-medium text-white/75"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80"
                            strokeWidth={2.5}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/75">
                        {front.resultLabel}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">{front.result}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={cn(polishedCard, "mt-8 border-orange-500/20")}>
            <div className="h-1 bg-gradient-to-r from-orange-500/70 to-transparent" />
            <div className="p-5 sm:p-6 lg:p-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-300/80">
                Entregáveis mensais
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">{C.deliverables.headline}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/55">
                {C.deliverables.lead}
              </p>
              <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08]">
                {C.deliverables.rows.map((row, i) => (
                  <div
                    key={row.label}
                    className={cn(
                      "flex flex-wrap items-baseline justify-between gap-2 px-4 py-3",
                      i % 2 === 0 ? "bg-white/[0.03]" : "bg-transparent",
                    )}
                  >
                    <p className="text-sm font-medium text-white/75">{row.label}</p>
                    <p className="text-sm font-semibold text-white">{row.value}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-5 space-y-2">
                {C.deliverables.notes.map((note) => (
                  <li key={note} className="text-sm leading-relaxed text-white/45">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section
          id="divulgacao"
          label="06. Divulgação"
          title={C.ads.headline}
          alt
          icon={Megaphone}
        >
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/65">{C.ads.lead}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {C.ads.platforms.map((platform) => (
              <article key={platform.title} className={polishedCard}>
                <div className="h-1 bg-gradient-to-r from-orange-500/60 to-transparent" />
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white">{platform.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {platform.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-white/65"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80"
                          strokeWidth={2.5}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/45">{C.ads.note}</p>
          <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/75">
              {C.ads.resultLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{C.ads.result}</p>
          </div>
        </Section>

        <Section
          id="periodos"
          label="07. Almoço e jantar"
          title={C.periods.headline}
          icon={UtensilsCrossed}
        >
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/65">{C.periods.lead}</p>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className={polishedCard}>
              <div className="h-1 bg-gradient-to-r from-amber-500/60 to-transparent" />
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                    <Sun className="h-4 w-4 text-amber-300/90" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{C.periods.lunch.title}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300/80">
                      {C.periods.lunch.subtitle}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {C.periods.lunch.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300/80"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className={cn(polishedCard, "border-orange-500/20")}>
              <div className="h-1 bg-gradient-to-r from-orange-500/80 to-transparent" />
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
                      <Moon className="h-4 w-4 text-orange-300/90" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{C.periods.dinner.title}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-orange-300/80">
                        {C.periods.dinner.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-orange-200/90">
                    Prioridade
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {C.periods.dinner.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-300/80"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/50">{C.periods.closing}</p>

          <div className="mt-12">
            <p className={r1LabelClass}>Ciclo mensal</p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{C.cycle.headline}</h3>
            <p className="mt-3 mb-8 max-w-3xl text-sm leading-relaxed text-white/55">
              {C.cycle.lead}
            </p>
            <ProposalRoadmapTimeline phases={C.cycle.phases} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/50">{C.cycle.closing}</p>
          </div>

          <div className="mt-12">
            <p className={r1LabelClass}>Resultados</p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{C.metrics.headline}</h3>
            <p className="mt-3 mb-8 max-w-3xl text-sm leading-relaxed text-white/55">
              {C.metrics.lead}
            </p>
            <div className="grid gap-4 lg:grid-cols-3">
              {C.metrics.categories.map((category) => (
                <article key={category.title} className={polishedCard}>
                  <div className="h-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                  <div className="p-5">
                    <h4 className="text-base font-semibold text-white">{category.title}</h4>
                    <ul className="mt-4 space-y-2.5">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-white/65"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80"
                            strokeWidth={2.5}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">{C.metrics.joint}</p>
            <div className={cn(polishedCard, "mt-6 max-w-3xl")}>
              <div className="h-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
              <div className="p-5">
                <p className="text-sm leading-relaxed text-white/65">{C.metrics.commitment}</p>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="investimento"
          label="08. Investimento e condições"
          title={inv.title}
          alt
          icon={CircleDollarSign}
        >
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/65">{inv.intro}</p>

          <div className={cn(polishedCard, "border-sky-500/20")}>
            <div className="h-1 bg-sky-500/70" />
            <div className="p-5 sm:p-6 lg:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                    {inv.implementation.code} · Implantação
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">{inv.implementation.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{inv.implementation.lead}</p>
                </div>
                <div className="rounded-xl border border-sky-500/25 bg-sky-500/[0.1] px-4 py-3 text-right">
                  <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {inv.implementation.priceLine}
                  </p>
                  <p className="mt-1 text-xs font-medium text-sky-200/80">
                    {inv.implementation.priceNote}
                  </p>
                </div>
              </div>
              <p className="mb-3 mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
                {inv.implementation.includesLabel}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {inv.implementation.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-white/70"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400/70"
                      strokeWidth={2.5}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-white/45">{inv.implementation.note}</p>
            </div>
          </div>

          <div className={cn(polishedCard, "mt-6 border-emerald-500/20")}>
            <div className="h-1 bg-emerald-500/70" />
            <div className="p-5 sm:p-6 lg:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                    {inv.management.code} · Raise One
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">{inv.management.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{inv.management.lead}</p>
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.1] px-4 py-3 text-right">
                  <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {inv.management.priceLine}
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-200/80">
                    {inv.management.priceNote}
                  </p>
                </div>
              </div>
              <p className="mb-3 mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
                {inv.management.includesLabel}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {inv.management.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-white/70"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/70"
                      strokeWidth={2.5}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-orange-500/20 bg-white/[0.02]">
            <div className="h-1 bg-orange-500/60" />
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                    {inv.media.code} · Publicidade
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{inv.media.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55">
                    {inv.media.lead}
                  </p>
                </div>
                <div className="rounded-xl border border-orange-500/25 bg-orange-500/[0.08] px-4 py-3 text-right">
                  <p className="text-2xl font-bold tracking-tight text-white">
                    {inv.media.priceLine}
                  </p>
                  <p className="mt-1 text-xs font-medium text-orange-200/90">{inv.media.priceNote}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {inv.media.breakdown.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3"
                  >
                    <p className="text-sm text-white/65">{row.label}</p>
                    <p className="text-sm font-semibold text-white">{row.value}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/45">{inv.media.note}</p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04]">
            <div className="h-1 bg-emerald-500/60" />
            <div className="p-5 sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400/70">
                {inv.summary.title}
              </p>
              <dl className="mt-4 space-y-3">
                {inv.summary.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-sm text-white/60">{row.label}</dt>
                    <dd className={cn("text-sm font-semibold", SUMMARY_TONE[row.tone] ?? "text-white")}>
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-white/45">{inv.summary.note}</p>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
              Condições comerciais
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {inv.conditions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-3 text-[13px] font-medium text-white/75"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className={cn(polishedCard, "mt-6")}>
              <div className="h-1 bg-gradient-to-r from-white/20 to-transparent" />
              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">
                  {inv.organizationTitle}
                </p>
                <div className="mt-4 space-y-3">
                  {inv.notes.map((note) => (
                    <p key={note} className="text-sm leading-relaxed text-white/55">
                      {note}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="proximos-passos"
          label="09. Como começamos"
          title={C.nextSteps.headline}
          icon={Handshake}
        >
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/65">
            {C.nextSteps.lead}
          </p>
          <ol className="grid gap-4 sm:grid-cols-2">
            {C.nextSteps.items.map((step, i) => (
              <li key={step.title} className={polishedCard}>
                <div className="h-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                <div className="p-5">
                  <p className="font-mono text-[10px] font-semibold text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <section
          id="encerramento"
          className={cn(r1ScrollAnchor, r1SectionPy, "border-b border-white/[0.06]")}
        >
          <div className={r1Shell}>
            <div className="overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.1] via-white/[0.03] to-transparent">
              <div className="h-1 bg-gradient-to-r from-orange-500/80 to-emerald-500/40" />
              <div className="p-6 sm:p-8 lg:p-10">
                <p className={r1LabelClass}>Encerramento</p>
                <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {C.closing.title}
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70">
                  {C.closing.body}
                </p>
                <p className="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-white/75">
                  {C.closing.invitation}
                </p>
                <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
                  {C.closing.brandLine}
                </p>
                <p className="mt-3 text-sm text-white/45">{C.closing.partnershipLine}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-16">
        <div className={cn(r1Shell, "text-center")}>
          <p className="text-lg font-semibold text-white sm:text-xl">{C.cta.footerLine}</p>
          {ctaHref && (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
          <p className="mt-8 text-[11px] text-white/30">{C.closing.partnershipLine}</p>
        </div>
      </footer>
    </div>
  );
}

export function isTayGrillReferenceProposal(proposal: Proposal): boolean {
  const slug = proposal.slug.toLowerCase();
  const company = proposal.company_name.toLowerCase();

  return (
    slug === "taygrill" ||
    slug === "tay-grill" ||
    company.includes("tay grill") ||
    company.includes("taygrill")
  );
}

/** Proposta sintética para a rota estática /proposta/taygrill. */
export function createTayGrillStaticProposal(): Proposal {
  const now = new Date().toISOString();
  return {
    id: "taygrill-static",
    slug: "taygrill",
    title: "Tay Grill: Projeto de Crescimento Digital",
    template: "custom_solution",
    status: "published",
    company_id: null,
    prospect_id: null,
    copilot_session_id: null,
    commercial_blueprint_id: null,
    client_name: "Tay Grill",
    company_name: "Tay Grill",
    creative_brief: null,
    content: {
      hero: {
        eyebrow: C.hero.eyebrow,
        title: C.hero.headline,
        subtitle: C.hero.lead,
      },
      sections: [],
      cta: {
        label: C.cta.label,
        whatsappMessage: C.cta.message,
      },
      pricing: [...TAY_GRILL_PRICING],
      templateVersion: "tay-grill-reference-v2",
    },
    published_at: now,
    created_at: now,
    updated_at: now,
  };
}
