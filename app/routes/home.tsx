import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home — Freelance Web Developer" },
    {
      name: "description",
      content:
        "Freelance web developer — home: fast, modern websites and reliable delivery.",
    },
  ];
}

export default function Home() {
  return (
    <div className="mx-auto w-[min(100%-2.5rem,1080px)]">
      <header className="flex justify-center pt-6 pb-2 md:pt-8">
        <div className="[perspective:1200px]">
          <img
            src="/eren-dev-logo.png"
            alt="Eren DEV"
            className="logo-spin h-auto w-[min(100%,280px)] object-contain select-none"
            width={280}
            height={280}
            draggable={false}
          />
        </div>
      </header>
      <div className="grid gap-8 py-10 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-16">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[rgba(255,138,31,0.14)] px-3.5 py-1.5 text-xs font-semibold tracking-[0.02em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_#ff8a1f]" />
            Available for projects
          </div>
          <h1 className="mb-4 font-display text-[clamp(2.1rem,4.5vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            Hi, I’m <span className="text-accent">HANI</span> — I build fast,
            modern websites.
          </h1>
          <p className="mb-7 max-w-[34ch] text-[1.1rem] text-muted">
            Freelance web developer focused on clean interfaces, solid
            performance, and code you can grow with.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center justify-center rounded-[10px] bg-accent px-5 py-3 text-[0.95rem] font-semibold text-[#140800] no-underline shadow-orange transition hover:-translate-y-px hover:shadow-[0_16px_48px_rgba(255,138,31,0.32)]"
              to="/contact"
            >
              Let’s work together
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-[10px] border border-white/10 px-5 py-3 text-[0.95rem] font-semibold text-[#f2f0ed] no-underline transition hover:border-white/20 hover:bg-panel"
              to="/services"
            >
              View services
            </Link>
          </div>
        </div>
        <aside
          className="rounded-[14px] border border-white/10 bg-gradient-to-br from-elevated to-panel p-7 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
          aria-label="Quick facts"
        >
          <h2 className="mb-4 font-display text-base font-bold uppercase tracking-[0.12em] text-muted">
            At a glance
          </h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <strong className="block font-display text-2xl tracking-[-0.02em] text-accent">
                5+
              </strong>
              <span className="text-xs text-muted">Years exp.</span>
            </div>
            <div>
              <strong className="block font-display text-2xl tracking-[-0.02em] text-accent">
                40+
              </strong>
              <span className="text-xs text-muted">Projects</span>
            </div>
            <div>
              <strong className="block font-display text-2xl tracking-[-0.02em] text-accent">
                100%
              </strong>
              <span className="text-xs text-muted">Remote</span>
            </div>
          </div>
          <p className="mt-6 text-[0.88rem] text-muted">
            Replace the numbers above with your real experience — they’re
            placeholders.
          </p>
        </aside>
      </div>
    </div>
  );
}
