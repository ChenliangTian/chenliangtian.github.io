import Link from "next/link";
import type { ReactNode } from "react";
import { InkIcon } from "./InkIcon";
import "./ink.css";

export function InkRule() {
  return (
    <div className="ink-rule" aria-hidden="true">
      <i></i>
      <svg viewBox="0 0 24 23">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          d="M12 2c1 6 2 7 8 9-6 1-7 3-8 9-2-6-3-8-9-9 6-2 7-3 9-9Z"
        />
      </svg>
      <i></i>
    </div>
  );
}

export function AcademicPage({
  current,
  children,
}: {
  current: "Home" | "CV";
  children: ReactNode;
}) {
  return (
    <div className="ink-site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <div className="wrap top-inner">
          <Link href="/" className="brand">
            <InkIcon name="cat" />
            <span>Chenliang Tian</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link
              href="/"
              aria-current={current === "Home" ? "page" : undefined}
            >
              Home
            </Link>
            <Link
              href="/cv"
              aria-current={current === "CV" ? "page" : undefined}
            >
              CV
            </Link>
          </nav>
        </div>
      </header>
      <main className="wrap" id="main">
        {children}
      </main>
      <footer className="wrap footer">
        <div>
          <InkIcon name="atom" /> Chenliang Tian
        </div>
        <a className="github" href="https://github.com/ChenliangTian">
          <InkIcon name="github" />
          GitHub
        </a>
        <span>
          {current === "CV"
            ? "Last updated December 2026"
            : "McKelvey School of Engineering · St. Louis"}
        </span>
      </footer>
    </div>
  );
}
