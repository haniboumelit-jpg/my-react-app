import type { Route } from "./+types/services";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Services — Freelance Web Developer" },
    {
      name: "description",
      content:
        "Services — landing pages, frontend development, accessibility, performance, integrations, support.",
    },
  ];
}

export default function Services() {
  return (
    <section
      id="services"
      className="border-y border-white/10 bg-gradient-to-b from-transparent to-[rgba(255,138,31,0.05)] py-14"
      aria-labelledby="services-title"
    >
      <div className="mx-auto w-[min(100%-2.5rem,1080px)]">
        <h1
          id="services-title"
          className="mb-2 font-display text-[clamp(1.6rem,3vw,2rem)] font-bold tracking-[-0.02em]"
        >
          Services
        </h1>
        <p className="mb-9 max-w-[52ch] text-muted">
          Pick the blocks that fit your offer — each card is easy to rename or
          remove in the HTML.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-[14px] border border-white/10 bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-[rgba(255,138,31,0.35)]">
            <div
              className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[rgba(255,138,31,0.14)] text-xl text-accent"
              aria-hidden="true"
            >
              ◇
            </div>
            <h2 className="mb-2 font-display text-[1.05rem] font-bold tracking-[-0.02em]">
              Landing &amp; marketing sites
            </h2>
            <p className="m-0 text-[0.9rem] text-muted">
              High-converting pages with crisp typography, motion where it
              helps, and analytics-ready structure.
            </p>
          </article>
          <article className="rounded-[14px] border border-white/10 bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-[rgba(255,138,31,0.35)]">
            <div
              className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[rgba(255,138,31,0.14)] text-xl text-accent"
              aria-hidden="true"
            >
              ◎
            </div>
            <h2 className="mb-2 font-display text-[1.05rem] font-bold tracking-[-0.02em]">
              Frontend development
            </h2>
            <p className="m-0 text-[0.9rem] text-muted">
              Component-based UIs from Figma or briefs — semantic HTML, modern
              CSS, and JavaScript where needed.
            </p>
          </article>
          <article className="rounded-[14px] border border-white/10 bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-[rgba(255,138,31,0.35)]">
            <div
              className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[rgba(255,138,31,0.14)] text-xl text-accent"
              aria-hidden="true"
            >
              ▣
            </div>
            <h2 className="mb-2 font-display text-[1.05rem] font-bold tracking-[-0.02em]">
              Responsive &amp; accessible
            </h2>
            <p className="m-0 text-[0.9rem] text-muted">
              Layouts that work on phones and desktops, with keyboard support
              and sensible contrast.
            </p>
          </article>
          <article className="rounded-[14px] border border-white/10 bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-[rgba(255,138,31,0.35)]">
            <div
              className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[rgba(255,138,31,0.14)] text-xl text-accent"
              aria-hidden="true"
            >
              ⚡
            </div>
            <h2 className="mb-2 font-display text-[1.05rem] font-bold tracking-[-0.02em]">
              Performance &amp; SEO basics
            </h2>
            <p className="m-0 text-[0.9rem] text-muted">
              Faster loads, Core Web Vitals awareness, meta tags, and structured
              content for search engines.
            </p>
          </article>
          <article className="rounded-[14px] border border-white/10 bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-[rgba(255,138,31,0.35)]">
            <div
              className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[rgba(255,138,31,0.14)] text-xl text-accent"
              aria-hidden="true"
            >
              ↔
            </div>
            <h2 className="mb-2 font-display text-[1.05rem] font-bold tracking-[-0.02em]">
              Integrations
            </h2>
            <p className="m-0 text-[0.9rem] text-muted">
              Forms, newsletters, headless CMS fields, or REST/JSON APIs — wired
              up securely on the client.
            </p>
          </article>
          <article className="rounded-[14px] border border-white/10 bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-[rgba(255,138,31,0.35)]">
            <div
              className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[rgba(255,138,31,0.14)] text-xl text-accent"
              aria-hidden="true"
            >
              ✎
            </div>
            <h2 className="mb-2 font-display text-[1.05rem] font-bold tracking-[-0.02em]">
              Ongoing support
            </h2>
            <p className="m-0 text-[0.9rem] text-muted">
              Small updates, bug fixes, and iterative improvements after launch
              — on a retainer or hourly basis.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

