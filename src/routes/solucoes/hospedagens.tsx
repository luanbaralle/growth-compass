import heroOg from "@/assets/proposals/colonia-fem/hero-visual-hd.jpg";
import { HospedagensPage } from "@/components/hospedagens/HospedagensPage";
import { hospedagensSeoHead } from "@/lib/seo/pages";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/solucoes/hospedagens")({
  head: () => hospedagensSeoHead(heroOg),
  component: HospedagensPage,
});
