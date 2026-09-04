import { Link } from "@tanstack/react-router";
import { Siren, Menu, X } from "lucide-react";
import { useState } from "react";
import logoAsset from "@/assets/logo.png.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Search & Scan" },
  { to: "/calculator", label: "Risk Calculator" },
  { to: "/alternatives", label: "Alternatives" },
  { to: "/add-product", label: "Add Product" },
  { to: "/community", label: "Community Hub" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-x-0 border-t-0">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <img
              src={logoAsset.url}
              alt="Safe Chemical & Product Guide"
              width={36}
              height={36}
              className="size-9 rounded-xl object-contain"
            />
            <span className="hidden text-sm leading-tight font-semibold sm:block">
              Safe Chemical
              <span className="block text-xs font-normal text-muted-foreground">
                & Product Guide
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/emergency"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-danger/30 bg-danger/10 px-3.5 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/20 lg:ml-2"
          >
            <Siren className="size-4" />
            <span className="hidden sm:inline">Emergency</span>
          </Link>

          <button
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-border p-2 text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>

        {open && (
          <nav className="grid gap-1 border-t border-border/60 px-5 py-3 lg:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                className="rounded-xl px-3 py-2 text-sm text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
