import type { Route } from "./+types/bio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Bio — Freelance Web Developer" },
    {
      name: "description",
      content:
        "About me — freelance web developer: collaboration, stack, and how I work with clients.",
    },
  ];
}

export default function Bio() {
  return (
    <section
      id="bio"
      className="py-14"
      aria-labelledby="bio-title"
    >
      <div className="mx-auto w-[min(100%-2.5rem,1080px)]">
        <h1
          id="bio-title"
          className="mb-2 font-display text-[clamp(1.6rem,3vw,2rem)] font-bold tracking-[-0.02em]"
        >
          Bio
        </h1>
        <p className="mb-9 max-w-[52ch] text-muted">
          Short bio for clients: who you are, what you care about, and how you
          like to collaborate.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[14px] border border-white/10 bg-panel px-6 py-6">
            <p className="m-0 text-[0.98rem] text-muted">
              I’m a freelance web developer who turns ideas into responsive,
              accessible sites. I enjoy working closely with founders and small
              teams — clear communication, realistic timelines, and maintainable
              codebases.
            </p>
            <p className="mt-4 text-[0.98rem] text-muted">
              Whether you need a marketing landing page, a refreshed company
              site, or help shipping a product UI, I’ll align with your brand
              and ship something you’re proud to show.
            </p>
          </div>
          <div className="rounded-[14px] border border-white/10 bg-panel px-6 py-6">
            <p className="m-0 font-medium text-[#f2f0ed]">
              Typical stack &amp; tools
            </p>
            <div className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                HTML / CSS
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                JavaScript
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                React
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                Responsive layout
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                Performance
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                Git
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                Figma handoff
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1.5 text-xs font-semibold text-[#f2f0ed]">
                API integration
              </span>
            </div>
            <p className="mt-5 text-[0.9rem] text-muted">
              Edit this list to match what you actually offer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

