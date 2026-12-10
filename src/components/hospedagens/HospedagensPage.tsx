import { Logo } from "@/components/landing/shared/Logo";
import { HomeFooter } from "@/components/home/HomeFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import facadePhoto from "@/assets/case-colonia-fem/apply-facade.webp";
import identityPhoto from "@/assets/case-colonia-fem/apply-key.webp";
import landingShot from "@/assets/case-colonia-fem/hero-lp.png";
import landingMobile from "@/assets/case-colonia-fem/lp-mobile.png";
import heroPhoto from "@/assets/proposals/colonia-fem/hero-visual-hd.jpg";
import { submitLead } from "@/lib/api/leads.functions";
import { trackHospedagemEvent } from "@/lib/hospedagens/analytics";
import {
  caseDeliverables,
  caseMetrics,
  deliveryBlocks,
  differentials,
  heroMetrics,
  hospedagensFaq,
  hospedagensNav,
  hospedagensWhatsAppMessage,
  problemBlocks,
  searchExamples,
  solutionSteps,
} from "@/lib/hospedagens/content";
import { buildLeadConfirmationSummary, saveLeadSummary } from "@/lib/lead-summary";
import { hospedagensSchemas } from "@/lib/seo/pages";
import { cn } from "@/lib/utils";
import { captureUtmFromUrl, readPersistedUtm } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Loader2, Menu, Play, Search, X } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

const CASE_PATH = "/cases/colonia-fem";
const WHATSAPP_URL = buildWhatsAppUrl(hospedagensWhatsAppMessage);
const FILM_SRC = "/colonia-fem-video/comercial-horizontal.mp4";

const primaryCtaClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-primary-foreground transition duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:translate-y-px";

function formatMetric(value: number, kind: "int" | "currency") {
  if (kind === "currency") {
    return `R$ ${value.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return Math.round(value).toLocaleString("pt-BR");
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("hosp-rise", visible && "is-in", className)}>
      {children}
    </div>
  );
}

function AnimatedMetric({
  value,
  kind,
  className,
}: {
  value: number;
  kind: "int" | "currency";
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setCurrent(value);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      setCurrent(value);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 900);
          const eased = 1 - (1 - progress) ** 3;
          setCurrent(value * eased);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {formatMetric(current, kind)}
    </span>
  );
}

function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "text-[11px] font-semibold uppercase tracking-[0.22em]",
        onDark ? "text-brand" : "text-[#9a3412]",
      )}
    >
      {children}
    </p>
  );
}

function useScrollDepth() {
  useEffect(() => {
    let fired = false;
    const onScroll = () => {
      if (fired) return;
      const height = document.documentElement.scrollHeight;
      if (height <= window.innerHeight) return;
      const seen = (window.scrollY + window.innerHeight) / height;
      if (seen >= 0.75) {
        fired = true;
        trackHospedagemEvent("scroll_75");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

function useHideMobileBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const ids = ["diagnostico", "contato"];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0 || !("IntersectionObserver" in window)) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
        }
        setHidden(visible.size > 0);
      },
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return hidden;
}

function Header({ onMenuChange }: { onMenuChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  const setMenu = (next: boolean) => {
    setOpen(next);
    onMenuChange?.(next);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0a]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Raise One, página inicial">
          <Logo size="nav" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Seções">
          {hospedagensNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-white/72 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#diagnostico" className={cn(primaryCtaClass, "hidden px-5 py-2.5 sm:inline-flex")}>
            Solicitar diagnóstico
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id={menuId} className="border-t border-white/10 px-5 py-4 lg:hidden" aria-label="Seções">
          {hospedagensNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block py-3 text-base text-white/80"
              onClick={() => setMenu(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#diagnostico"
            className={cn(primaryCtaClass, "mt-3 w-full")}
            onClick={() => setMenu(false)}
          >
            Solicitar diagnóstico
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top_right,rgba(194,90,30,0.08),transparent_58%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.96fr)] lg:gap-16 lg:py-24">
        <div>
          <Eyebrow>Soluções de aquisição para hospedagens</Eyebrow>
          <h1 className="mt-5 max-w-xl text-[2.35rem] font-medium leading-[1.02] tracking-[-0.04em] text-balance text-[#1c1915] sm:text-5xl lg:text-[4.15rem]">
            Sua próxima reserva pode começar com uma busca no Google.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5e584f] sm:text-lg">
            Sua hospedagem pode estar perdendo oportunidades todos os dias para quem aparece
            primeiro. Criamos estruturas de aquisição que conectam sua empresa a pessoas que já
            estão procurando onde se hospedar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#diagnostico" className={primaryCtaClass}>
              Quero atrair mais hóspedes
            </a>
            <a
              href="#resultados"
              className="inline-flex items-center justify-center rounded-full border border-[#1c1915]/15 px-6 py-3.5 text-sm font-semibold text-[#1c1915] transition duration-200 hover:border-[#1c1915]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Conhecer resultados reais
            </a>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#5e584f]">
            Estratégia, tecnologia, produção audiovisual e Google Ads em uma única operação.
          </p>
        </div>

        <figure className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#d9d1c4] sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src={heroPhoto}
              alt="Piscina e fachada da Pousada Colônia FEM, em Itanhaém, com espreguiçadeiras e o mar ao fundo."
              className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
              fetchPriority="high"
            />
          </div>
          <figcaption className="absolute bottom-4 left-4 right-4 bg-[#0a0a0a] p-5 text-white shadow-[0_18px_50px_-28px_rgba(0,0,0,0.85)] sm:right-auto sm:w-[19rem]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
              Case Colônia FEM
            </p>
            <p className="mt-3 font-display text-5xl leading-none tracking-[-0.04em]">
              <AnimatedMetric value={heroMetrics[0].value} kind={heroMetrics[0].kind} />
            </p>
            <p className="mt-2 text-sm text-white/65">{heroMetrics[0].label}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              {heroMetrics.slice(1).map((metric) => (
                <div key={metric.label}>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-white/45">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 text-lg font-medium tracking-tight">
                    <AnimatedMetric value={metric.value} kind={metric.kind} />
                  </dd>
                </div>
              ))}
            </dl>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="border-t border-[#1c1915]/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
              Ter uma boa hospedagem não garante que as pessoas vão encontrá-la.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[#5e584f] sm:text-lg">
              <p>
                Sua pousada pode oferecer uma excelente experiência, mas, quando alguém pesquisa
                por hospedagem na sua região, precisa conseguir encontrar, conhecer e escolher o
                seu estabelecimento.
              </p>
              <p>
                Muitas hospedagens ainda dependem de indicações, redes sociais e plataformas de
                reservas para atrair novos hóspedes.
              </p>
              <p>
                Enquanto isso, existe uma demanda ativa no Google que pode estar sendo aproveitada
                por outros estabelecimentos.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-16 grid gap-10 border-t border-[#1c1915]/10 pt-10 md:grid-cols-3 md:gap-0">
          {problemBlocks.map((block, index) => (
            <li
              key={block.title}
              className={cn(
                "md:px-8",
                index > 0 && "md:border-l md:border-[#1c1915]/10",
                index === 0 && "md:pl-0",
                index === problemBlocks.length - 1 && "md:pr-0",
              )}
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-[#9a3412]">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em]">{block.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5e584f] sm:text-base">{block.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-16 max-w-3xl text-2xl font-medium leading-snug tracking-[-0.03em] text-balance sm:text-3xl">
          O problema nem sempre é a hospedagem. Muitas vezes, é a forma como ela chega até o
          cliente.
        </p>
      </div>
    </section>
  );
}

function Opportunity() {
  return (
    <section className="bg-[#0c0c0b] text-white">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-8 pt-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)] lg:items-start lg:gap-20 lg:pb-10 lg:pt-28">
        <Reveal>
          <Eyebrow onDark>A oportunidade</Eyebrow>
          <h2 className="mt-5 text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
            Enquanto alguém pesquisa onde se hospedar, existe uma oportunidade de conquistar esse
            cliente.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/68 sm:text-lg">
            O Google Ads permite alcançar pessoas no momento em que elas demonstram interesse por
            uma hospedagem. A estratégia é posicionar sua empresa diante dessas pesquisas,
            apresentar seus diferenciais e facilitar o contato.
          </p>
        </Reveal>

        <div className="border border-white/12">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4 text-white/45">
            <Search className="h-4 w-4" aria-hidden="true" />
            <p className="text-sm">Pesquisas com intenção de hospedagem</p>
          </div>
          <ul>
            {searchExamples.map((query) => (
              <li
                key={query}
                className="border-b border-white/10 px-5 py-4 text-lg tracking-[-0.02em] text-white last:border-b-0"
              >
                {query}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <p className="max-w-4xl border-t border-white/10 pt-10 text-2xl font-medium leading-snug tracking-[-0.03em] text-balance text-white sm:text-3xl">
          Não precisamos interromper alguém para despertar o interesse por uma viagem. Podemos
          apresentar sua hospedagem para quem já está procurando.
        </p>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section id="solucao" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Eyebrow>A solução</Eyebrow>
          <h2 className="mt-5 text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
            Da pesquisa no Google até o WhatsApp da sua hospedagem.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#5e584f] sm:text-lg">
            Cinco etapas de uma mesma estrutura. Estratégia, produção, página, mídia e leitura da
            campanha trabalham juntas. Não são cinco serviços para contratar separado.
          </p>
        </div>

        <ol id="como-funciona" className="scroll-mt-24 border-l border-[#1c1915]/15">
          {solutionSteps.map((step) => (
            <li key={step.number} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center bg-[#f3efe7] text-[11px] font-semibold tracking-wide text-[#9a3412]">
                {step.number}
              </span>
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5e584f]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section id="resultados" className="scroll-mt-20 bg-[#0c0c0b] text-white">
      <div className="relative overflow-hidden">
        <img
          src={facadePhoto}
          alt="Fachada da Pousada Colônia FEM, em Itanhaém, com a marca na entrada."
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0b] via-[#0c0c0b]/82 to-[#0c0c0b]/45" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <Eyebrow onDark>Resultado real · Itanhaém/SP</Eyebrow>
            <h2 className="mt-5 max-w-4xl text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
              551 contatos gerados em uma estrutura de aquisição desenvolvida pela Raise One.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-white/72 sm:text-lg">
              <p>
                A Colônia FEM já possuía uma operação de hospedagem estruturada, com pensão
                completa, piscina, localização próxima à praia e atendimento próprio.
              </p>
              <p>
                Nosso trabalho foi construir a estrutura digital para apresentar essa experiência e
                capturar a demanda de pessoas que procuravam hospedagem na região.
              </p>
            </div>
          </Reveal>

          <dl className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
            {caseMetrics.map((metric) => (
              <div key={metric.label}>
                <dd className="font-display text-5xl leading-none tracking-[-0.04em] sm:text-6xl">
                  <AnimatedMetric value={metric.value} kind={metric.kind} />
                </dd>
                <dt className="mt-3 text-sm text-white/60">{metric.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <p className="max-w-3xl text-sm leading-relaxed text-white/55">
          Período: 15/10 a 10/12/2026. Contatos contabilizados como conversões a partir dos cliques
          nos CTAs de WhatsApp. Campanha em andamento.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:items-start">
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#161513]">
              <img
                src={landingShot}
                alt="Landing page da Pousada Colônia FEM, com fotografia da sacada e chamada para reserva."
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-white/45">
              Landing page
            </figcaption>
          </figure>
          <figure>
            <div className="relative mx-auto aspect-[9/16] max-h-[34rem] overflow-hidden border border-white/10 bg-[#161513] lg:max-h-none">
              <img
                src={landingMobile}
                alt="Versão mobile da landing page da Pousada Colônia FEM."
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-white/45">
              A mesma página no celular
            </figcaption>
          </figure>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-8 text-sm text-white/75">
          {caseDeliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <Link
          to={CASE_PATH}
          onClick={() => trackHospedagemEvent("click_case")}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Ver o case completo
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function CommercialFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const video = videoRef.current;
    if (!video) return;
    const play = video.play();
    play?.catch(() => {});
  }, [started]);

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#1c1915]">
      <video
        ref={videoRef}
        poster={heroPhoto}
        src={started ? FILM_SRC : undefined}
        controls={started}
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      {!started && (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label="Reproduzir o filme comercial da Colônia FEM"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#1c1915] shadow-[0_12px_40px_-18px_rgba(0,0,0,0.8)]">
            <Play className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}

function Deliverables() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow>O que entregamos</Eyebrow>
            <h2 className="mt-5 text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
              Uma estrutura completa. Cada elemento trabalhando para gerar oportunidades.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px bg-[#1c1915]/12 lg:grid-cols-6">
          <article className="bg-[#f3efe7] lg:col-span-3">
            <img
              src={identityPhoto}
              alt="Cartão e chave de quarto com a identidade visual da Pousada Colônia FEM."
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{deliveryBlocks[0].title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5e584f] sm:text-base">
                {deliveryBlocks[0].text}
              </p>
            </div>
          </article>

          <article className="bg-[#f3efe7] lg:col-span-3">
            <CommercialFilm />
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{deliveryBlocks[1].title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5e584f] sm:text-base">
                {deliveryBlocks[1].text}
              </p>
            </div>
          </article>

          <article className="bg-[#f3efe7] lg:col-span-6 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
            <img
              src={landingShot}
              alt="Primeira dobra da landing page desenvolvida para a Colônia FEM."
              className="aspect-[16/10] h-full w-full object-cover object-top lg:aspect-auto"
            />
            <div className="flex flex-col justify-end p-6 sm:p-8">
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{deliveryBlocks[2].title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5e584f] sm:text-base">
                {deliveryBlocks[2].text}
              </p>
            </div>
          </article>

          <article className="bg-[#f3efe7] p-6 sm:p-8 lg:col-span-2">
            <h3 className="text-2xl font-medium tracking-[-0.03em]">{deliveryBlocks[3].title}</h3>
            <ul className="mt-5 space-y-2 border-t border-[#1c1915]/10 pt-5">
              {searchExamples.slice(0, 3).map((query) => (
                <li key={query} className="text-sm text-[#1c1915]">
                  {query}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-[#5e584f]">{deliveryBlocks[3].text}</p>
          </article>

          <article className="bg-[#f3efe7] p-6 sm:p-8 lg:col-span-2">
            <h3 className="text-2xl font-medium tracking-[-0.03em]">{deliveryBlocks[4].title}</h3>
            <ol className="mt-5 space-y-3 border-t border-[#1c1915]/10 pt-5 text-sm">
              <li>Clique no anúncio</li>
              <li>Visita à página</li>
              <li>Contato no WhatsApp</li>
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-[#5e584f]">{deliveryBlocks[4].text}</p>
          </article>

          <article className="bg-[#f3efe7] p-6 sm:p-8 lg:col-span-2">
            <h3 className="text-2xl font-medium tracking-[-0.03em]">{deliveryBlocks[5].title}</h3>
            <ol className="mt-5 space-y-3 border-t border-[#1c1915]/10 pt-5 text-sm">
              <li>Publicar</li>
              <li>Ler os contatos</li>
              <li>Ajustar a campanha</li>
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-[#5e584f]">{deliveryBlocks[5].text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Differentials() {
  return (
    <section className="border-t border-[#1c1915]/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-3xl text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
          Não somos apenas mais uma agência de tráfego pago.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5e584f] sm:text-lg">
          A Raise One une estratégia, design, desenvolvimento, audiovisual e mídia na mesma
          operação.
        </p>
        <ol className="mt-12 border-b border-[#1c1915]/10">
          {differentials.map((item) => (
            <li
              key={item.number}
              className="grid gap-3 border-t border-[#1c1915]/10 py-8 md:grid-cols-[5rem_minmax(0,0.8fr)_minmax(0,1.1fr)] md:items-baseline md:gap-8"
            >
              <p className="text-sm font-semibold tracking-[0.16em] text-[#9a3412]">{item.number}</p>
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{item.title}</h3>
              <p className="text-base leading-relaxed text-[#5e584f]">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type FormValues = {
  name: string;
  business: string;
  city: string;
  phone: string;
  link: string;
};

type FieldName = keyof FormValues;

function maskBrazilPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length < 3) return `(${digits}`;
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (digits.length <= 6) return `(${ddd}) ${rest}`;
  if (digits.length <= 10) return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
  return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
}

function validateForm(values: FormValues) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Informe seu nome.";
  if (values.business.trim().length < 2) errors.business = "Informe o nome da hospedagem.";
  if (values.city.trim().length < 2) errors.city = "Informe a cidade.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11 || digits.startsWith("0")) {
    errors.phone = "Informe um WhatsApp com DDD.";
  }
  if (values.link.trim().length > 200) errors.link = "Use um link mais curto.";
  return errors;
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
        {label}
        {optional && <span className="font-medium normal-case tracking-normal text-white/35">opcional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ffb4a8]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full border border-white/15 bg-transparent px-3.5 py-3.5 text-base text-white placeholder:text-white/30 focus:border-brand focus:outline-none";

function DiagnosticForm() {
  const navigate = useNavigate();
  const started = useRef(false);
  const [values, setValues] = useState<FormValues>({
    name: "",
    business: "",
    city: "",
    phone: "",
    link: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    trackHospedagemEvent("form_start");
  };

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    const name = values.name.trim();
    const business = values.business.trim();
    const city = values.city.trim();
    const link = values.link.trim();

    try {
      const result = await submitLead({
        data: {
          name,
          phone: values.phone.trim(),
          city,
          business,
          displayLabel: business,
          segment: "hospedagem",
          templateSlug: "solucoes-hospedagens",
          negocio: "hospedagem",
          source: "lp",
          link: link || undefined,
          ...readPersistedUtm(),
        },
      });

      saveLeadSummary(
        buildLeadConfirmationSummary({
          name,
          business,
          city,
          link: link || undefined,
          searchExamples: searchExamples.slice(0, 4),
        }),
      );

      if (result.whatsappUrl) {
        sessionStorage.setItem("raise_whatsapp_url", result.whatsappUrl);
      }

      trackHospedagemEvent("form_submit");
      await navigate({
        to: "/obrigado",
        search: {
          segment: "hospedagem",
          negocio: business,
          cidade: city,
        },
      });
    } catch (error) {
      console.error("[hospedagens submitLead]", error);
      setFormError(
        import.meta.env.DEV && error instanceof Error
          ? error.message
          : "Não foi possível enviar. Tente novamente ou fale conosco pelo WhatsApp.",
      );
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      onFocus={markStarted}
      noValidate
      className="border border-white/12 bg-white/[0.03] p-5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="business" label="Nome da hospedagem" error={errors.business}>
          <input
            id="business"
            name="business"
            autoComplete="organization"
            value={values.business}
            onChange={(event) => update("business", event.target.value)}
            aria-invalid={Boolean(errors.business)}
            aria-describedby={errors.business ? "business-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="city" label="Cidade" error={errors.city}>
          <input
            id="city"
            name="city"
            autoComplete="address-level2"
            value={values.city}
            onChange={(event) => update("city", event.target.value)}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "city-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="phone" label="WhatsApp" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="(13) 99999-9999"
            value={values.phone}
            onChange={(event) => update("phone", maskBrazilPhone(event.target.value))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="link" label="Site ou Instagram" optional error={errors.link}>
            <input
              id="link"
              name="link"
              autoComplete="url"
              placeholder="instagram.com/suahospedagem"
              value={values.link}
              onChange={(event) => update("link", event.target.value)}
              aria-invalid={Boolean(errors.link)}
              aria-describedby={errors.link ? "link-error" : undefined}
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      {formError && (
        <p role="alert" className="mt-4 text-sm text-[#ffb4a8]">
          {formError}
        </p>
      )}

      <button type="submit" disabled={submitting} className={cn(primaryCtaClass, "mt-6 w-full disabled:opacity-60")}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          "Solicitar análise da minha hospedagem"
        )}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-white/50">
        Sem compromisso. Nossa equipe entrará em contato para entender sua operação e avaliar as
        oportunidades.
      </p>
    </form>
  );
}

function Diagnostic() {
  return (
    <section id="diagnostico" className="scroll-mt-20 bg-[#0c0c0b] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:py-28">
        <div>
          <Eyebrow onDark>Diagnóstico</Eyebrow>
          <h2 className="mt-5 text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
            Quanto potencial de aquisição sua hospedagem está deixando passar?
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/68 sm:text-lg">
            Vamos analisar sua presença digital, seus concorrentes e as oportunidades de captação
            de hóspedes através do Google.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/68 sm:text-lg">
            Solicite uma avaliação inicial e descubra como podemos estruturar uma estratégia para
            sua hospedagem.
          </p>
          <p className="mt-8 text-sm text-white/55">Prefere falar agora?</p>
          {WHATSAPP_URL ? (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackHospedagemEvent("click_whatsapp")}
              className="mt-3 inline-flex text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
            >
              Chamar a Raise One no WhatsApp
            </a>
          ) : (
            <a
              href="mailto:contato@raiseone.com.br"
              className="mt-3 inline-flex text-sm font-semibold text-white underline decoration-white/30 underline-offset-4"
            >
              contato@raiseone.com.br
            </a>
          )}
        </div>
        <DiagnosticForm />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
        <Eyebrow>Perguntas frequentes</Eyebrow>
        <h2 className="mt-5 text-3xl font-medium tracking-[-0.035em] sm:text-4xl">
          Antes de solicitar a análise
        </h2>
        <Accordion type="single" collapsible className="mt-8">
          {hospedagensFaq.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="border-[#1c1915]/10">
              <AccordionTrigger className="py-6 text-left text-lg font-medium tracking-[-0.02em] text-[#1c1915] hover:no-underline hover:text-[#9a3412] [&_svg]:text-[#5e584f]">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-[#5e584f]">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-[#111110] text-white">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
          Sua hospedagem tem uma experiência para oferecer. Vamos fazer mais pessoas encontrarem
          você.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/68 sm:text-lg">
          Construa um canal próprio de aquisição e aproveite melhor a demanda de pessoas que já
          procuram hospedagem.
        </p>
        <a href="#diagnostico" className={cn(primaryCtaClass, "mt-10")}>
          Quero conversar com a Raise One
        </a>
      </div>
    </section>
  );
}

function MobileBar({ hidden }: { hidden: boolean }) {
  if (hidden) return null;
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0a0a]/95 px-4 py-3 backdrop-blur lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a href="#diagnostico" className={cn(primaryCtaClass, "w-full")}>
        Quero atrair mais hóspedes
      </a>
    </div>
  );
}

export function HospedagensPage() {
  const hideMobileBar = useHideMobileBar();
  const [menuOpen, setMenuOpen] = useState(false);
  useScrollDepth();

  useEffect(() => {
    captureUtmFromUrl();
  }, []);

  return (
    <div className="hosp min-h-screen bg-[#f3efe7] pb-24 text-[#1c1915] antialiased lg:pb-0">
      <JsonLd data={hospedagensSchemas()} />
      <Header onMenuChange={setMenuOpen} />
      <main id="main-content">
        <Hero />
        <Problem />
        <Opportunity />
        <Solution />
        <CaseStudy />
        <Deliverables />
        <Differentials />
        <Diagnostic />
        <Faq />
        <FinalCta />
      </main>
      <HomeFooter />
      <MobileBar hidden={hideMobileBar || menuOpen} />
    </div>
  );
}
