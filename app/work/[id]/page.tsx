import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CaseStudyVideo from "@/components/work/CaseStudyVideo";
import { caseStudies, caseStudyPath, getCaseStudy } from "@/data/case-studies";
import { portfolioData } from "@/data/portfolio";

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400 sm:text-[12px]";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).id);
  if (!study) return {};
  const title = `${study.title} — Case study`;
  const url = caseStudyPath(study.id);
  return {
    title,
    description: study.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: study.tagline,
      images: [{ url: study.ogImage, width: 1200, height: 750, alt: study.hero.alt }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: study.tagline,
      images: [study.ogImage]
    }
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).id);
  if (!study) notFound();
  const screenCount = study.sections.reduce((n, s) => n + s.screens.length, 0);
  let screenNo = 0;

  return (
    // The home page locks html/body scrolling for the silo scene, so this
    // page scrolls inside its own full-screen container.
    <main className="scrollable-area fixed inset-0 select-text overflow-y-auto scroll-smooth bg-[#0e0804] text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-800/80 bg-[#0e0804]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className={`${eyebrow} inline-flex items-center gap-2 transition hover:text-white`}>
            <ArrowLeft className="h-3.5 w-3.5" />
            {portfolioData.profile.name}
          </a>
          <span className={eyebrow}>Case study</span>
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        {/* Title */}
        <section className="pt-12 sm:pt-20">
          <p className={`${eyebrow} text-orange-300`}>
            {study.facts.find((f) => f.label === "Platform")?.value ?? "Project"} · {screenCount} screens
          </p>
          <h1 className="mt-4 flex flex-wrap items-baseline gap-x-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            {study.title}
            {study.nativeTitle && (
              <span lang="bn" className="text-3xl font-medium text-orange-300 sm:text-5xl">
                {study.nativeTitle}
              </span>
            )}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
            {study.tagline}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-zinc-800 py-6 sm:grid-cols-4">
            {study.facts.map((f) => (
              <div key={f.label}>
                <dt className={eyebrow}>{f.label}</dt>
                <dd className="mt-1.5 text-[15px] text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Hero */}
        <figure className="mt-10 overflow-hidden rounded-2xl border border-zinc-800">
          {study.video ? (
            <CaseStudyVideo {...study.video} />
          ) : (
            <img
              src={study.hero.src}
              alt={study.hero.alt}
              width={1920}
              height={1200}
              className="block h-auto w-full"
            />
          )}
        </figure>

        {/* Overview */}
        <section className="mt-14 grid gap-10 lg:grid-cols-[1fr_18rem]">
          <div className="space-y-5">
            <h2 className={eyebrow}>Overview</h2>
            {study.summary.map((p, i) => (
              <p key={i} className="max-w-2xl text-[17px] leading-relaxed text-zinc-200">
                {p}
              </p>
            ))}
          </div>
          <div>
            <h2 className={eyebrow}>Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {study.stack.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-zinc-700 px-3 py-1 font-mono text-[12px] text-zinc-200"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contents */}
        <nav aria-label="Sections" className="mt-14 border-t border-zinc-800 pt-6">
          <ol className="flex flex-wrap gap-x-6 gap-y-3">
            {study.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={`${eyebrow} transition hover:text-white`}>
                  <span className="text-orange-300">{String(i + 1).padStart(2, "0")}</span> {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Screens */}
        {study.sections.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            // One or two screens leave empty columns, so there the text takes the first one
            className={`scroll-mt-20 pt-20 ${
              section.screens.length < 3 ? "lg:grid lg:grid-cols-3 lg:gap-x-8" : ""
            }`}
          >
            <div>
              <p className={`${eyebrow} text-orange-300`}>{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {section.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-zinc-300">{section.intro}</p>
            </div>

            <div
              className={`mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 ${
                section.screens.length < 3 ? "lg:col-span-2 lg:mt-0" : "lg:grid-cols-3"
              }`}
            >
              {section.screens.map((screen) => {
                screenNo += 1;
                return (
                  <figure key={screen.src}>
                    <div className="mx-auto max-w-[300px] rounded-[2.4rem] border border-zinc-700 bg-black p-2 shadow-[0_30px_60px_-30px_rgba(245,133,26,0.35)]">
                      <img
                        src={screen.src}
                        alt={`${study.title}: ${screen.title}`}
                        width={720}
                        height={1605}
                        loading="lazy"
                        className="block h-auto w-full rounded-[2rem]"
                      />
                    </div>
                    <figcaption className="mx-auto mt-6 max-w-[340px]">
                      <p className={eyebrow}>
                        {String(screenNo).padStart(2, "0")} / {String(screenCount).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1.5 text-lg font-medium text-white">{screen.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-zinc-300">{screen.body}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        ))}

        {/* Footer */}
        <footer className="mt-24 flex flex-col gap-6 border-t border-zinc-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className={`${eyebrow} inline-flex items-center gap-2 transition hover:text-white`}>
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </a>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className={`${eyebrow} inline-flex items-center gap-1 transition hover:text-white`}
            >
              Email
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={portfolioData.profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`${eyebrow} inline-flex items-center gap-1 transition hover:text-white`}
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </footer>
      </article>
    </main>
  );
}
