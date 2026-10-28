import fs from 'node:fs';
import path from 'node:path';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideHighlight {
  feature: string;
  detail: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideSource {
  name: string;
  url: string;
}

export interface ToolGuide {
  slug: string;
  updatedAt: string;
  intro: string[];
  highlights: GuideHighlight[];
  sections: GuideSection[];
  limitations: string[];
  faq: GuideFaq[];
  sources: GuideSource[];
}

const GUIDES_DIR = path.join(process.cwd(), 'content', 'tool-guides');

export function getToolGuide(slug: string): ToolGuide | null {
  const file = path.join(GUIDES_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;

  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8')) as Partial<ToolGuide>;
    if (typeof raw.slug !== 'string' || !Array.isArray(raw.sections)) return null;

    const sections = raw.sections.filter(
      (section): section is GuideSection =>
        !!section &&
        typeof section.heading === 'string' &&
        Array.isArray(section.paragraphs) &&
        section.paragraphs.every((p) => typeof p === 'string')
    );
    const intro = Array.isArray(raw.intro) ? raw.intro.filter((p): p is string => typeof p === 'string') : [];
    const highlights = Array.isArray(raw.highlights)
      ? raw.highlights.filter(
          (item): item is GuideHighlight =>
            !!item && typeof item.feature === 'string' && typeof item.detail === 'string'
        )
      : [];
    const limitations = Array.isArray(raw.limitations)
      ? raw.limitations.filter((item): item is string => typeof item === 'string')
      : [];

    const body = [
      ...intro,
      ...sections.flatMap((section) => section.paragraphs),
      ...highlights.map((item) => item.detail),
      ...limitations,
    ].join(' ');
    const words = body.split(/\s+/).filter(Boolean).length;
    if (words < 500 || sections.length < 3) return null;

    const sources = Array.isArray(raw.sources)
      ? raw.sources.filter(
          (source): source is GuideSource =>
            !!source && typeof source.name === 'string' && /^https?:\/\//.test(source.url)
        )
      : [];
    if (sources.length < 2) return null;

    return {
      slug: raw.slug,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
      intro: Array.isArray(raw.intro) ? raw.intro.filter((p): p is string => typeof p === 'string') : [],
      highlights: Array.isArray(raw.highlights)
        ? raw.highlights.filter(
            (item): item is GuideHighlight =>
              !!item && typeof item.feature === 'string' && typeof item.detail === 'string'
          )
        : [],
      sections,
      limitations: Array.isArray(raw.limitations)
        ? raw.limitations.filter((item): item is string => typeof item === 'string')
        : [],
      faq: Array.isArray(raw.faq)
        ? raw.faq.filter(
            (item): item is GuideFaq =>
              !!item && typeof item.question === 'string' && typeof item.answer === 'string'
          )
        : [],
      sources,
    };
  } catch {
    return null;
  }
}
