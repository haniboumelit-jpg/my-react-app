import {
  isRouteErrorResponse,
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Syne:wght@600;700;800&display=swap",
  },
];

function NavItem({
  to,
  label,
  end,
}: {
  to: string;
  label: string;
  end?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          "text-sm no-underline transition hover:text-[#f2f0ed]",
          isActive ? "font-semibold text-accent" : "font-medium text-muted",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="relative min-h-screen bg-[#050505] font-sans text-[#f2f0ed] antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <div
        className="site-noise pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed right-[-10%] top-[-20%] z-0 aspect-square w-[55vw] max-w-[720px] rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.14)_0%,transparent_65%)] blur-[80px]"
        aria-hidden="true"
      />

      <header className="relative z-10 pt-5">
        <div className="mx-auto w-[min(100%-2.5rem,1080px)]">
          <nav className="flex items-center justify-between gap-4 py-2" aria-label="Primary">
            <NavLink
              className="font-display text-[1.05rem] font-bold tracking-[-0.02em] text-[#f2f0ed] no-underline"
              to="/"
              end
            >
              Dev<span className="text-accent">.</span>Freelance
            </NavLink>
            <ul className="m-0 flex list-none gap-6 p-0">
              <li>
                <NavItem to="/" end label="Home" />
              </li>
              <li>
                <NavItem to="/bio" label="Bio" />
              </li>
              <li>
                <NavItem to="/services" label="Services" />
              </li>
              <li>
                <NavItem to="/contact" label="Contact" />
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="relative z-10">
        <Outlet />
      </main>

      <footer className="relative z-10 py-10 text-center text-[0.88rem] text-muted">
        <div className="mx-auto w-[min(100%-2.5rem,1080px)]">
          <p className="m-0">
            © {year} Your Name ·{" "}
            <a
              className="font-semibold text-accent no-underline hover:underline"
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{" "}
            ·{" "}
            <a
              className="font-semibold text-accent no-underline hover:underline"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="relative z-10 mx-auto w-[min(100%-2rem,720px)] px-4 py-16 text-[#f2f0ed]">
      <h1 className="font-display text-2xl font-bold">{message}</h1>
      <p className="mt-2 text-muted">{details}</p>
      {stack && (
        <pre className="mt-6 w-full overflow-x-auto rounded-[10px] border border-white/10 bg-panel p-4 text-xs text-muted">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
