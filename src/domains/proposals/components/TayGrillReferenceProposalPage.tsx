"use client";

import type { Proposal } from "../types";
import {
  TAY_GRILL_INVESTMENT,
  TAY_GRILL_NAV,
  TAY_GRILL_PRICES_READY,
  TAY_GRILL_PRICING,
  TAY_GRILL_REFERENCE as C,
} from "../reference/tay-grill-content";
import { polishedCard } from "../components/ProposalReferenceBlocks";
import { R1ProposalNav } from "../shell/R1ProposalNav";
import { R1ScrollProgress } from "../shell/R1ScrollProgress";
import {
  r1LabelClass,
  r1ScrollAnchor,
  r1Shell,
  r1ShellWide,
  r1SectionPy,
} from "../shell/r1-tokens";
import heroVisual from "@/assets/proposals/tay-grill/hero-visual.png";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  CircleDollarSign,
  Instagram,
  Link2,
  MapPin,
  Megaphone,
  Moon,
  Sun,
} from "lucide-react";

const WORK_ICONS: LucideIcon[] = [Megaphone, Instagram, Link2];
const WORK_TONES = [
  "from-orange-500/70 to-transparent",
  "from-emerald-500/60 to-transparent",
  "from-sky-500/60 to-transparent",
] as const;

const INVEST_TONES = [
  "from-sky-500/70 to-transparent",
  "from-emerald-500/70 to-transparent",
  "from-orange-500/70 to-transparent",
] as const;

const INVEST_PRICE_TONES = [
  "border-sky-500/25 bg-sky-500/[0.1]",
  "border-emerald-500/25 bg-emerald-500/[0.1]",
  "border-orange-500/25 bg-orange-500/[0.1]",
] as const;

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
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-10">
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
                <span className="block text-white/85">{C.hero.headlineLines[1]}</span>
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-white/65 sm:text-[1.05rem]">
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

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#transformacao"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/15"
                >
                  {C.hero.cta}
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                {ctaHref && (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
                  >
                    {ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <figure className="relative mx-auto flex w-full max-w-xl items-center justify-center lg:mx-0 lg:max-w-none">
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.1] blur-3xl"
                aria-hidden
              />
              <img
                src={heroVisual}
                alt="Tay Grill impulsionado pelo marketing digital da Raise One: anúncios, pedidos e delivery"
                width={1200}
                height={900}
                decoding="async"
                fetchPriority="high"
                draggable={false}
                className="relative z-10 h-auto w-full max-h-[min(520px,68vh)] object-contain select-none lg:max-h-[min(580px,70vh)]"
              />
            </figure>
          </div>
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
        {/* 1 · Valor / transformação */}
        <section
          id="transformacao"
          className={cn(r1ScrollAnchor, r1SectionPy, "border-b border-white/[0.06]")}
        >
          <div className={r1Shell}>
            <p className={r1LabelClass}>01 · O projeto</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {C.transformation.headline}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60">
              {C.transformation.lead}
            </p>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <article className={polishedCard}>
                <div className="h-1 bg-gradient-to-r from-white/20 to-transparent" />
                <div className="p-5 sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                    {C.transformation.from.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {C.transformation.from.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/60">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/25" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className={cn(polishedCard, "border-emerald-500/20")}>
                <div className="h-1 bg-gradient-to-r from-emerald-500/70 to-transparent" />
                <div className="p-5 sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/80">
                    {C.transformation.to.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {C.transformation.to.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <article className={polishedCard}>
                <div className="h-1 bg-gradient-to-r from-amber-500/60 to-transparent" />
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10">
                      <Sun className="h-4 w-4 text-amber-300/90" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {C.transformation.periods.lunch.title}
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300/80">
                        {C.transformation.periods.lunch.subtitle}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {C.transformation.periods.lunch.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-white/65">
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
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/10">
                        <Moon className="h-4 w-4 text-orange-300/90" strokeWidth={2} />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-white">
                          {C.transformation.periods.dinner.title}
                        </h3>
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-orange-300/80">
                          {C.transformation.periods.dinner.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-orange-200/90">
                      Prioridade
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {C.transformation.periods.dinner.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-white/65">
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
          </div>
        </section>

        {/* 2 · Como operamos · ads em destaque */}
        <section
          id="trabalho"
          className={cn(
            r1ScrollAnchor,
            r1SectionPy,
            "border-b border-white/[0.06] bg-white/[0.012]",
          )}
        >
          <div className={r1Shell}>
            <p className={r1LabelClass}>02 · Como operamos</p>
            <h2 className="mt-2 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {C.work.headline}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/60">{C.work.lead}</p>

            <div className="mt-10 space-y-5">
              {C.work.fronts.map((front, i) => {
                const Icon = WORK_ICONS[i] ?? Megaphone;
                const highlighted = "highlight" in front && front.highlight;
                return (
                  <article
                    key={front.title}
                    className={cn(polishedCard, highlighted && "border-orange-500/25")}
                  >
                    <div className={cn("h-1 bg-gradient-to-r", WORK_TONES[i])} />
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-start gap-4">
                        <span
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                            highlighted
                              ? "border-orange-500/30 bg-orange-500/10 text-orange-300"
                              : "border-white/10 bg-white/[0.04] text-emerald-400/90",
                          )}
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-mono text-[10px] font-semibold text-white/30">
                              {front.number}
                            </p>
                            {highlighted && (
                              <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-200/90">
                                Motor de crescimento
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-xl font-bold text-white">{front.title}</h3>
                          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/60">
                            {front.body}
                          </p>
                        </div>
                      </div>
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {front.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 text-[13px] font-medium text-white/75"
                          >
                            <Check
                              className={cn(
                                "mt-0.5 h-3.5 w-3.5 shrink-0",
                                highlighted ? "text-orange-300/90" : "text-emerald-400/80",
                              )}
                              strokeWidth={2.5}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3 · Operação mensal ampliada */}
        <section
          id="entregas"
          className={cn(r1ScrollAnchor, r1SectionPy, "border-b border-white/[0.06]")}
        >
          <div className={r1Shell}>
            <p className={r1LabelClass}>03 · Operação mensal</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {C.deliverables.headline}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60">
              {C.deliverables.lead}
            </p>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {C.deliverables.groups.map((group, gi) => (
                <article
                  key={group.title}
                  className={cn(polishedCard, gi === 1 && "border-orange-500/20")}
                >
                  <div
                    className={cn(
                      "h-1 bg-gradient-to-r",
                      gi === 0 ? "from-emerald-500/60 to-transparent" : "from-orange-500/70 to-transparent",
                    )}
                  />
                  <div className="p-5 sm:p-6">
                    <p
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-[0.16em]",
                        gi === 1 ? "text-orange-300/80" : "text-emerald-400/75",
                      )}
                    >
                      {group.title}
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {group.items.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 text-center"
                        >
                          <p className="text-lg font-bold tracking-tight text-white">{item.value}</p>
                          <p className="mt-1 text-[11px] leading-snug text-white/50">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className={cn(polishedCard, "mt-6")}>
              <div className="h-1 bg-gradient-to-r from-orange-500/60 to-transparent" />
              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-300/80">
                  {C.deliverables.practiceTitle}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {C.deliverables.practice.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-white/70"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-white/40">{C.deliverables.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 · Resultados */}
        <section
          id="resultados"
          className={cn(
            r1ScrollAnchor,
            r1SectionPy,
            "border-b border-white/[0.06] bg-white/[0.012]",
          )}
        >
          <div className={r1Shell}>
            <p className={r1LabelClass}>04 · Resultados</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {C.results.headline}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60">{C.results.lead}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {C.results.items.map((item) => (
                <article key={item.title} className={polishedCard}>
                  <div className="h-1 bg-gradient-to-r from-orange-500/60 to-transparent" />
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className={cn(polishedCard, "mt-6")}>
              <div className="h-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10">
                    <BarChart3 className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/75">
                    {C.results.trackingTitle}
                  </p>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {C.results.tracking.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-white/70"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-white/40">{C.results.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5 · Investimento (depois do valor) */}
        <section
          id="investimento"
          className={cn(r1ScrollAnchor, r1SectionPy, "border-b border-white/[0.06]")}
        >
          <div className={r1Shell}>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <CircleDollarSign className="h-4 w-4 text-emerald-400/85" strokeWidth={2} />
              </span>
              <div>
                <p className={r1LabelClass}>05 · Investimento</p>
                <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {inv.headline}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60">{inv.lead}</p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {inv.packages.map((pkg, i) => (
                <article key={pkg.id} className={polishedCard}>
                  <div className={cn("h-1 bg-gradient-to-r", INVEST_TONES[i])} />
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <p className="font-mono text-[10px] font-semibold text-white/30">{pkg.code}</p>
                    <h3 className="mt-2 text-lg font-bold text-white">{pkg.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{pkg.body}</p>
                    <div className={cn("mt-5 rounded-xl border px-4 py-3", INVEST_PRICE_TONES[i])}>
                      <p className="text-2xl font-bold tracking-tight text-white">{pkg.price}</p>
                      <p className="mt-1 text-xs font-medium text-white/70">{pkg.note}</p>
                    </div>
                    <ul className="mt-5 space-y-2">
                      {pkg.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-snug text-white/70"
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

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400/75">
                  Primeiro mês
                </p>
                <p className="mt-1 text-xl font-bold text-white">{inv.firstMonth}</p>
                <p className="mt-1 text-xs text-white/45">Implantação + operação + anúncios</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                  A partir do 2º mês
                </p>
                <p className="mt-1 text-xl font-bold text-white">{inv.recurring}</p>
                <p className="mt-1 text-xs text-white/45">Operação + verba de anúncios sugerida</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6 · Próximos passos */}
        <section
          id="proximos-passos"
          className={cn(
            r1ScrollAnchor,
            r1SectionPy,
            "border-b border-white/[0.06] bg-white/[0.012]",
          )}
        >
          <div className={r1Shell}>
            <p className={r1LabelClass}>06 · Próximos passos</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {C.nextSteps.headline}
            </h2>

            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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

            <div className="mt-12 overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.1] via-white/[0.03] to-transparent">
              <div className="h-1 bg-gradient-to-r from-orange-500/80 to-emerald-500/40" />
              <div className="px-6 py-8 text-center sm:px-10 sm:py-10">
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {C.closing.title}
                </h3>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/65">
                  {C.closing.body}
                </p>
                {ctaHref && (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
                  >
                    {ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">
                  {C.closing.brandLine}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-10">
        <div className={r1Shell}>
          <p className="text-center text-[11px] text-white/30">{C.closing.partnershipLine}</p>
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
        title: C.hero.headlineLines.join(" "),
        subtitle: C.hero.lead,
      },
      sections: [],
      cta: {
        label: C.cta.label,
        whatsappMessage: C.cta.message,
      },
      pricing: [...TAY_GRILL_PRICING],
      templateVersion: "tay-grill-pitch-v3",
    },
    published_at: now,
    created_at: now,
    updated_at: now,
  };
}
