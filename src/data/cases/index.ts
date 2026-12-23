import type { Case } from "@/types/case";
import { coloniaFem } from "./colonia-fem";
import { nobre } from "./nobre";
import { studio21 } from "./studio21";
import { unip } from "./unip";

const rawCases: Case[] = [coloniaFem, studio21, unip, nobre];

function isPublicCase(caseItem: Case): boolean {
  return caseItem.archived !== true;
}

function attachNextProjects(cases: Case[]): Case[] {
  return cases.map((current) => ({
    ...current,
    nextProjects: cases
      .filter((other) => other.slug !== current.slug)
      .slice(0, 3)
      .map((other) => ({
        slug: other.slug,
        title: other.title,
        coverImage: other.coverImage,
      })),
  }));
}

const publicCases = rawCases.filter(isPublicCase);

/** Cases publicados no site. */
export const allCases: Case[] = attachNextProjects(publicCases);

/** Cases arquivados, fora da exibição pública. */
export const archivedCases: Case[] = rawCases.filter((c) => c.archived === true);

export function getAllCases(): Case[] {
  return allCases;
}

export function getCaseBySlug(slug: string): Case | undefined {
  return allCases.find((c) => c.slug === slug);
}

export function getCaseSlugs(): string[] {
  return allCases.map((c) => c.slug);
}
