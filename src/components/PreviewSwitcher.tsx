"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Eye, EyeOff, Monitor, Smartphone } from "lucide-react";

const SCREENS = [
  { href: "/", label: "Desktop Home", icon: Monitor },
  { href: "/room/home-office", label: "Desktop Room", icon: Monitor },
  { href: "/mobile", label: "Mobile Home", icon: Smartphone },
  { href: "/mobile/room/home-office", label: "Mobile Room", icon: Smartphone },
];

export function PreviewSwitcher() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className="fixed bottom-5 right-5 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-ink shadow-[0_18px_40px_-22px_rgba(20,27,52,0.8)] backdrop-blur transition hover:border-ink"
        aria-label="Show preview controls"
      >
        <Eye className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] print:hidden">
      {open ? (
        <div className="mb-2 w-56 overflow-hidden rounded-2xl border border-line bg-white/95 shadow-[0_28px_60px_-30px_rgba(20,27,52,0.75)] backdrop-blur">
          <p className="label border-b border-line px-4 py-3 text-slate-ink">
            Prototype screens
          </p>
          {SCREENS.map((screen) => {
            const active = pathname === screen.href;
            return (
              <Link
                key={screen.href}
                href={screen.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-lavender text-blue-dark"
                    : "text-ink hover:bg-warm"
                }`}
              >
                <screen.icon className="h-4 w-4" />
                {screen.label}
              </Link>
            );
          })}
        </div>
      ) : null}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-line bg-white/95 px-4 py-2.5 text-[12px] font-semibold text-ink shadow-[0_18px_40px_-22px_rgba(20,27,52,0.8)] backdrop-blur transition hover:border-ink"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-blue" />
          Preview
        </button>
        <button
          type="button"
          onClick={() => {
            setHidden(true);
            setOpen(false);
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/95 text-slate-ink shadow-[0_18px_40px_-22px_rgba(20,27,52,0.8)] backdrop-blur transition hover:border-ink hover:text-ink"
          aria-label="Hide preview controls"
        >
          <EyeOff className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
