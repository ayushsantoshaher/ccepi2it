import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { Link } from "@tanstack/react-router";

export function Page({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pt-10 pb-20">
        <header className="rise-in mb-8 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-xs font-medium tracking-[0.18em] text-primary uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h1>
          {intro && <p className="mt-3 text-sm text-muted-foreground sm:text-base">{intro}</p>}
        </header>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-xs text-muted-foreground">
        <p>
          Community Engagement Programme · Chemical Use in Daily Life. Educational reference only —
          not medical advice.
        </p>
        <Link to="/emergency" className="font-medium text-danger">
          Emergency first aid
        </Link>
      </div>
    </footer>
  );
}

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`glass rounded-2xl p-6 ${className}`}>{children}</div>;
}
