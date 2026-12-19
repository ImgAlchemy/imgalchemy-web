import type { FormatId } from '@imgalchemy/formats';

import ar from '@/content/seo/ar.ts';
import de from '@/content/seo/de.ts';
import en from '@/content/seo/en.ts';
import es from '@/content/seo/es.ts';
import fr from '@/content/seo/fr.ts';
import pt from '@/content/seo/pt.ts';
import type { Locale } from '@/i18n/config.ts';
import { CLOUD_ENABLED } from '@/lib/flags.ts';

import type { PairSlug } from './pairs.ts';

/**
 * Written content of the SEO pages, per language (apps/web/content/seo/<locale>.ts). Only server
 * components read it: none of it ships to the browser as JavaScript. A page exists in a language
 * only when its content does (never English text under /fr).
 */
export interface PairContent {
  /** ≤ 60 characters (spec §12.1). */
  title: string;
  /** ≤ 155 characters. */
  description: string;
  /** Answer-first paragraph: 1–2 sentences (spec §13.3). */
  answer: string;
  /** Explainer: what the formats are, why convert. 150–300 words, unique. */
  explainer: string[];
  /** 4–6 questions phrased like real searches. */
  faq: Array<{ q: string; a: string }>;
  /** Last content update, ISO date. */
  updated: string;
}

export interface FormatContent {
  title: string;
  description: string;
  /** Answer-first: what the format is, in one or two sentences. */
  answer: string;
  /** Guide: history, strengths, limits, when to use it. */
  body: string[];
  /** Comparison table cells. */
  support: string;
  size: string;
  updated: string;
}

export interface HubContent {
  title: string;
  description: string;
  answer: string;
  /** 4–6 questions, shown on live hubs. True whether or not the cloud is on. */
  faq?: Array<{ q: string; a: string }>;
  updated: string;
}

/** A tool page (`/compress`, `/resize`…): same rules as a pair page, plus its own heading. */
export interface ToolContent {
  /** ≤ 60 characters with the suffix. */
  title: string;
  /** ≤ 155 characters. */
  description: string;
  h1: string;
  /** 1–2 sentences. */
  answer: string;
  /** 150–300 words, unique. */
  explainer: string[];
  /** 4–6 questions. */
  faq: Array<{ q: string; a: string }>;
  updated: string;
}

export const TOOL_IDS = ['compress', 'resize', 'optimize-gif', 'watermark', 'blur'] as const;
export type ToolId = (typeof TOOL_IDS)[number];

/** Home page text under the converter: answer-first paragraph and FAQ (spec §13.3). */
export interface HomeContent {
  howTitle: string;
  /** 1–2 sentences. */
  answer: string;
  /** 4–6 questions. */
  faq: Array<{ q: string; a: string }>;
}

export interface SeoContent {
  pairs: Partial<Record<PairSlug, PairContent>>;
  formats: Partial<Record<FormatId, FormatContent>>;
  hubs: Partial<Record<FormatId, HubContent>>;
  tools: Record<ToolId, ToolContent>;
  home: HomeContent;
  /**
   * v1 (cloud off, lib/flags.ts): the sentences that would promise our server, rewritten for a
   * device-only service. Paragraphs and questions are replaced by index.
   */
  local?: LocalPatches;
}

export interface PairPatch {
  description?: string;
  answer?: string;
  explainer?: Record<number, string>;
  faq?: Record<number, { q: string; a: string }>;
}

export interface LocalPatches {
  pairs?: Partial<Record<PairSlug, PairPatch>>;
  hubs?: Partial<Record<FormatId, Partial<Pick<HubContent, 'description' | 'answer'>>>>;
}

const patchList = <T>(list: readonly T[], patch: Record<number, T> | undefined): T[] =>
  list.map((item, i) => patch?.[i] ?? item);

/** The content as published: with the cloud off, the local rewrites replace the cloud wording. */
export function forMode(content: SeoContent, cloud: boolean): SeoContent {
  if (cloud || !content.local) return content;
  const { local } = content;
  const pairs = Object.fromEntries(
    Object.entries(content.pairs).map(([slug, page]) => {
      const patch = local.pairs?.[slug as PairSlug];
      if (!page || !patch) return [slug, page];
      return [
        slug,
        {
          ...page,
          description: patch.description ?? page.description,
          answer: patch.answer ?? page.answer,
          explainer: patchList(page.explainer, patch.explainer),
          faq: patchList(page.faq, patch.faq),
        },
      ];
    }),
  ) as SeoContent['pairs'];
  const hubs = Object.fromEntries(
    Object.entries(content.hubs).map(([id, hub]) => [
      id,
      hub && { ...hub, ...local.hubs?.[id as FormatId] },
    ]),
  ) as SeoContent['hubs'];
  return { ...content, pairs, hubs };
}

/**
 * Static imports: this module is only used by server components, so nothing here reaches the
 * browser, and the build can prerender every page from it.
 */
const CONTENT: Record<Locale, SeoContent> = {
  en,
  fr,
  es,
  de,
  pt,
  ar,
};

/** The written content of a language, before the v1 rewrites (tests check both modes). */
export function rawSeoContent(locale: Locale): SeoContent {
  return CONTENT[locale];
}

export async function seoContent(locale: Locale): Promise<SeoContent> {
  return forMode(CONTENT[locale], CLOUD_ENABLED);
}

/** Languages in which a page exists (its content is written), for hreflang and the sitemap. */
export async function localesWith(pick: (content: SeoContent) => unknown): Promise<Locale[]> {
  const codes = Object.keys(CONTENT) as Locale[];
  const present = await Promise.all(
    codes.map(async (code) => Boolean(pick(await seoContent(code)))),
  );
  return codes.filter((_, i) => present[i]);
}

/** "30 November 2026", in the page's language. */
export function formatDate(iso: string, intlLocale: string): string {
  return new Intl.DateTimeFormat(intlLocale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
