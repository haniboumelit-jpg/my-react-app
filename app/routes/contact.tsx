import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact — Freelance Web Developer" },
    {
      name: "description",
      content: "Contact — email and links to reach this freelance web developer.",
    },
  ];
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-14"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto w-[min(100%-2.5rem,1080px)]">
        <h1
          id="contact-title"
          className="mb-2 font-display text-[clamp(1.6rem,3vw,2rem)] font-bold tracking-[-0.02em]"
        >
          Contact
        </h1>
        <p className="mb-9 max-w-[52ch] text-muted">
          Replace the email below with yours, or add links to LinkedIn / GitHub
          / Calendly in the footer.
        </p>
        <div className="max-w-[480px] rounded-[14px] border border-white/10 bg-panel px-6 py-6">
          <p className="mb-2 font-semibold text-[#f2f0ed]">Email</p>
          <p className="m-0">
            <a
              className="font-semibold text-accent no-underline"
              href="mailto:you@example.com"
            >
              you@example.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

