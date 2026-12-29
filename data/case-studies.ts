/**
 * Long-form project write-ups served at /work/<id>. Content lives in
 * case-studies.json; like portfolio.ts, it is validated at build time so a
 * typo fails `next build` with the file and field named.
 */
import caseStudiesJson from "./case-studies.json";

export interface CaseStudyScreen {
  src: string;
  title: string;
  body: string;
}

export interface CaseStudySection {
  id: string;
  heading: string;
  intro: string;
  screens: CaseStudyScreen[];
}

export interface CaseStudy {
  id: string;
  title: string;
  nativeTitle?: string;
  tagline: string;
  summary: string[];
  facts: { label: string; value: string }[];
  stack: string[];
  hero: { src: string; alt: string };
  /** Silent 16:9 film shown in place of the hero image (source in /video) */
  video?: { src: string; poster: string; label: string };
  ogImage: string;
  sections: CaseStudySection[];
}

type Json = Record<string, unknown>;
const F = "case-studies.json";

function fail(where: string, message: string): never {
  throw new Error(`[data] ${F} ${where}: ${message}`);
}

function obj(value: unknown, where: string): Json {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    fail(where, "must be an object");
  }
  return value as Json;
}

function str(value: unknown, where: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    fail(where, "must be a non-empty string");
  }
  return value;
}

function list<T>(value: unknown, where: string, item: (v: unknown, w: string) => T): T[] {
  if (!Array.isArray(value) || value.length === 0) fail(where, "must be a non-empty array");
  return value.map((v, i) => item(v, `${where}[${i}]`));
}

function parse(raw: unknown): CaseStudy[] {
  const seen = new Set<string>();
  return list(obj(raw, "root").studies, "studies", (v, w) => {
    const s = obj(v, w);
    const id = str(s.id, `${w}.id`);
    if (!/^[a-z0-9-]+$/.test(id)) fail(`${w}.id`, "use lowercase letters, digits and dashes");
    if (seen.has(id)) fail(w, `duplicate id "${id}"`);
    seen.add(id);
    const hero = obj(s.hero, `${w}.hero`);
    const video = s.video === undefined ? undefined : obj(s.video, `${w}.video`);
    return {
      id,
      title: str(s.title, `${w}.title`),
      nativeTitle: s.nativeTitle === undefined ? undefined : str(s.nativeTitle, `${w}.nativeTitle`),
      tagline: str(s.tagline, `${w}.tagline`),
      summary: list(s.summary, `${w}.summary`, str),
      facts: list(s.facts, `${w}.facts`, (f, fw) => {
        const o = obj(f, fw);
        return { label: str(o.label, `${fw}.label`), value: str(o.value, `${fw}.value`) };
      }),
      stack: list(s.stack, `${w}.stack`, str),
      hero: { src: str(hero.src, `${w}.hero.src`), alt: str(hero.alt, `${w}.hero.alt`) },
      video: video && {
        src: str(video.src, `${w}.video.src`),
        poster: str(video.poster, `${w}.video.poster`),
        label: str(video.label, `${w}.video.label`)
      },
      ogImage: str(s.ogImage, `${w}.ogImage`),
      sections: list(s.sections, `${w}.sections`, (sec, sw) => {
        const o = obj(sec, sw);
        return {
          id: str(o.id, `${sw}.id`),
          heading: str(o.heading, `${sw}.heading`),
          intro: str(o.intro, `${sw}.intro`),
          screens: list(o.screens, `${sw}.screens`, (sc, scw) => {
            const x = obj(sc, scw);
            return {
              src: str(x.src, `${scw}.src`),
              title: str(x.title, `${scw}.title`),
              body: str(x.body, `${scw}.body`)
            };
          })
        };
      })
    };
  });
}

export const caseStudies: CaseStudy[] = parse(caseStudiesJson);

export function getCaseStudy(id: string): CaseStudy | undefined {
  return caseStudies.find((s) => s.id === id);
}

export const caseStudyPath = (id: string) => `/work/${id}`;
