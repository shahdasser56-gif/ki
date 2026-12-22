"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronRight,
  Heart,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useShop } from "@/components/Providers";
import { PRODUCTS, fmtJD } from "@/data/catalog";
import { WishlistPanel } from "@/components/Overlays";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Shop by Room", href: "/#rooms" },
  { label: "All Products", href: "/#trending" },
  { label: "Special Offers", href: "/#offers" },
  { label: "About Us", href: "/#why" },
];

type Panel = null | "search" | "wishlist" | "account";

export function Header() {
  const {
    cartCount,
    wishlist,
    setCartOpen,
    openProduct,
    hydrated,
    cartTotal,
  } = useShop();
  const [panel, setPanel] = useState<Panel>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (panel === "search") inputRef.current?.focus();
  }, [panel]);

  useEffect(() => {
    setMenuOpen(false);
    setPanel(null);
  }, [pathname]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      [p.name, p.brand, p.category].join(" ").toLowerCase().includes(q),
    ).slice(0, 5);
  }, [query]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-warm/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center gap-8 px-6 lg:px-10">
        <Link href="/" aria-label="TECHVERSE home" className="shrink-0">
          <Logo size={34} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative text-[13px] font-medium text-ink-soft transition-colors hover:text-blue"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPanel((p) => (p === "search" ? null : "search"))}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-white"
            aria-label="Search products"
            aria-expanded={panel === "search"}
          >
            {panel === "search" ? (
              <X className="h-[18px] w-[18px]" />
            ) : (
              <Search className="h-[18px] w-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setPanel((p) => (p === "wishlist" ? null : "wishlist"))}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-white"
            aria-label="Wishlist"
            aria-expanded={panel === "wishlist"}
          >
            <Heart
              className="h-[18px] w-[18px]"
              fill={wishlist.length > 0 ? "currentColor" : "none"}
              strokeWidth={1.8}
            />
            {hydrated && wishlist.length > 0 ? (
              <span className="tnum absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-white"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {hydrated && cartCount > 0 ? (
              <span className="tnum absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setPanel((p) => (p === "account" ? null : "account"))}
            className="hidden h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-white sm:flex"
            aria-label="Your profile"
            aria-expanded={panel === "account"}
          >
            <UserRound className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-white lg:hidden"
            aria-label="Menu"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" />
            ) : (
              <Menu className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>
      </div>

      {/* ---------------- search panel ---------------- */}
      {panel === "search" ? (
        <div className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_30px_60px_-40px_rgba(20,27,52,0.8)]">
          <div className="mx-auto w-full max-w-[1440px] px-6 py-5 lg:px-10">
            <div className="flex items-center gap-3 border-b border-line pb-3">
              <Search className="h-5 w-5 text-slate-ink" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search headphones, monitors, smart lighting…"
                className="w-full bg-transparent font-display text-[19px] text-ink outline-none placeholder:text-[#A7ACC2]"
              />
              <span className="label tnum hidden text-slate-ink sm:block">
                {results.length} results
              </span>
            </div>

            {query ? (
              <div className="mt-4">
                {results.length === 0 ? (
                  <p className="py-6 text-[14px] text-slate-ink">
                    No products matched “{query}”. Try “monitor”, “Sony” or “lighting”.
                  </p>
                ) : (
                  <ul className="grid gap-2">
                    {results.map((product) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => {
                            openProduct(product.id);
                            setPanel(null);
                          }}
                          className="flex w-full items-center gap-4 rounded-xl px-2 py-2 text-left transition hover:bg-warm"
                        >
                          <img
                            src={product.image}
                            alt=""
                            className="h-11 w-11 rounded-lg object-cover"
                          />
                          <span className="flex-1">
                            <span className="block font-display text-[14px] font-medium text-ink">
                              {product.name}
                            </span>
                            <span className="label text-slate-ink">
                              {product.brand} · {product.category}
                            </span>
                          </span>
                          <span className="tnum font-display text-[14px] font-semibold">
                            {fmtJD(product.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {["Headphones", "MacBook", "Monitor", "Lighting", "Security", "Gaming"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-full border border-line px-3.5 py-1.5 text-[12px] font-medium text-ink-soft transition hover:border-ink"
                    >
                      {term}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* ---------------- wishlist panel ---------------- */}
      {panel === "wishlist" ? (
        <div className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_30px_60px_-40px_rgba(20,27,52,0.8)]">
          <div className="mx-auto w-full max-w-[1440px] px-6 py-6 lg:px-10">
            <WishlistPanel />
          </div>
        </div>
      ) : null}

      {/* ---------------- account panel ---------------- */}
      {panel === "account" ? (
        <div className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_30px_60px_-40px_rgba(20,27,52,0.8)]">
          <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-6 py-6 lg:grid-cols-[1.1fr_1fr_1fr] lg:px-10">
            <div className="flex items-center gap-4 rounded-2xl border border-line p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lavender font-display text-[15px] font-bold text-blue-dark">
                LH
              </div>
              <div>
                <p className="font-display text-[15px] font-semibold text-ink">
                  Lina Haddad
                </p>
                <p className="label text-slate-ink">Gold member · Amman</p>
              </div>
            </div>

            <div className="rounded-2xl border border-line p-5">
              <p className="label text-slate-ink">Current basket</p>
              <p className="tnum mt-2 font-display text-[22px] font-bold text-ink">
                {fmtJD(cartTotal)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPanel(null);
                  setCartOpen(true);
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-blue"
              >
                Review cart <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid gap-2">
              {[
                { icon: Package, label: "Order history & tracking" },
                { icon: Sparkles, label: "Saved room configurations" },
                { icon: LogOut, label: "Sign out of this device" },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setPanel(null)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-ink-soft transition hover:bg-warm hover:text-ink"
                >
                  <item.icon className="h-4 w-4 text-slate-ink" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* ---------------- mobile menu ---------------- */}
      {menuOpen ? (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="mx-auto flex w-full max-w-[1440px] flex-col px-6 py-3">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-3 font-display text-[15px] text-ink last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                router.push("/mobile");
              }}
              className="py-3 text-left font-display text-[15px] text-blue"
            >
              Open the mobile app →
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
