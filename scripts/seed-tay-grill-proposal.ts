#!/usr/bin/env npx tsx
/**
 * Publica a proposta referência Tay Grill (slug: taygrill).
 *
 * Uso:
 *   npx tsx scripts/seed-tay-grill-proposal.ts
 *
 * Requer: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */

import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, "..", ".env");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

async function main() {
  const repo = await import("../src/domains/proposals/repository.server");
  const { TAY_GRILL_SLUG, TAY_GRILL_REFERENCE, TAY_GRILL_PRICING } = await import(
    "../src/domains/proposals/reference/tay-grill-content"
  );

  const existing = await repo.findProposalBySlug(TAY_GRILL_SLUG);
  const content = {
    hero: {
      eyebrow: TAY_GRILL_REFERENCE.hero.eyebrow,
      title: TAY_GRILL_REFERENCE.hero.headlineLines.join(" "),
      subtitle: TAY_GRILL_REFERENCE.hero.lead,
    },
    sections: [],
    cta: {
      label: TAY_GRILL_REFERENCE.cta.label,
      whatsappMessage: TAY_GRILL_REFERENCE.cta.message,
    },
    pricing: TAY_GRILL_PRICING,
    templateVersion: "tay-grill-pitch-v3",
  };

  if (existing) {
    const updated = await repo.patchProposal(existing.id, {
      title: "Tay Grill: Projeto de Crescimento Digital",
      company_name: "Tay Grill",
      client_name: "Tay Grill",
      template: "custom_solution",
      status: "published",
      published_at: existing.published_at ?? new Date().toISOString(),
      content,
    });
    console.log("✓ Proposta Tay Grill atualizada:", updated?.id);
    console.log(`  URL estática: /proposta/taygrill`);
    console.log(`  URL pública:  /propostas/${TAY_GRILL_SLUG}`);
    return;
  }

  const created = await repo.insertProposal({
    slug: TAY_GRILL_SLUG,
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
    content,
    published_at: new Date().toISOString(),
  });

  console.log("✓ Proposta Tay Grill publicada:", created.id);
  console.log(`  URL estática: /proposta/taygrill`);
  console.log(`  URL pública:  /propostas/${TAY_GRILL_SLUG}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
