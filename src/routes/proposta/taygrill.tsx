import { createFileRoute } from "@tanstack/react-router";
import {
  createTayGrillStaticProposal,
  TayGrillReferenceProposalPage,
} from "@/domains/proposals/components/TayGrillReferenceProposalPage";

export const Route = createFileRoute("/proposta/taygrill")({
  head: () => ({
    meta: [
      { title: "Tay Grill · Projeto de Crescimento Digital · Raise One" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TayGrillProposalRoute,
});

function TayGrillProposalRoute() {
  const proposal = createTayGrillStaticProposal();
  return <TayGrillReferenceProposalPage proposal={proposal} />;
}
