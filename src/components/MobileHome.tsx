"use client";

import { assetUrl } from "@/lib/deployment";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronRight,
  Compass,
  Heart,
  Home,
  Plus,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { HouseMap, HERO_HOTSPOTS, HERO_ZONES } from "@/components/HouseMap";
import { SmartImage, Stars, WishButton } from "@/components/ui";
import { useShop } from "@/components/Providers";
import {
  PRODUCTS,
  ROOMS,
  countInRoom,
  fmtJD,
  productById,
} from "@/data/catalog";

const NAV = [
  { id: "home", label: "Home", icon: Home },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "cart", label: "Cart", icon: ShoppingBag },
  { id: "profile", label: "Profile", icon: UserRound },
] as const;

export function MobileHome() {
  const router = useRouter();
  const {
    addToCart,
    openProduct,
    setCartOpen,
    cartCount,
    wishlist,
    hydrated,
  } = useShop();
  const [tab, setTab] = useState<(typeof NAV)[number]["id"]>("home");
  const [query, setQuery] = useState("");

  const trending = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? PRODUCTS.filter((p) =>
          `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q),
        )
      : PRODUCTS.slice(0, 6);
    return list.slice(0, 6);
  }, [query]);

  const saved = wishlist
    .map(productById)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const goTo = (id: (typeof NAV)[number]["id"]) => {
    setTab(id);
    if (id === "cart") {
      setCartOpen(true);
      return;
    }
    const target =
      id === "explore"
        ? "m-rooms"
        : id === "wishlist"
          ? "m-wishlist"
          : id === "profile"
            ? "m-profile"
            : "m-top";
    document
      .getElementById(target)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PhoneFrame
      footer={
        <nav className="relative z-30 shrink-0 border-t border-line bg-white/95 px-3 pb-6 pt-2.5 backdrop-blur">
          <ul className="flex items-center justify-between">
            {NAV.map((item) => {
              const active = tab === item.id;
              return (
                <li key={item.id} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(item.id)}
                    className="mx-auto flex w-full flex-col items-center gap-1 rounded-2xl py-1.5 transition"
                    aria-current={active ? "page" : undefined}
                  >
                    <span
                      className={`relative flex h-9 w-9 items-center justify-center rounded-full transition ${
                        active ? "bg-ink text-white" : "text-ink-soft"
                      }`}
                    >
                      <item.icon className="h-[18px] w-[18px]" />
                      {item.id === "cart" && hydrated && cartCount > 0 ? (
                        <span className="tnum absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[9px] font-bold text-white">
                          {cartCount}
                        </span>
                      ) : null}
                      {item.id === "wishlist" && hydrated && wishlist.length > 0 ? (
                        <span className="tnum absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue px-1 text-[9px] font-bold text-white">
                          {wishlist.length}
                        </span>
                      ) : null}
                    </span>
                    <span
                      className={`text-[9.5px] font-semibold tracking-[0.04em] uppercase ${
                        active ? "text-ink" : "text-slate-ink"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      }
    >
      <div id="m-top" className="px-5 pb-8">
        {/* header */}
        <header className="flex items-center justify-between pt-2">
          <Link href="/" aria-label="TECHVERSE home">
            <span className="inline-flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <path d="M3.6 18.4 20 5.2l16.4 13.2" stroke="#141B34" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7.6 20.6V33.4h24.8V20.6" stroke="#141B34" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 21.2 26.6 25 20 28.8 13.4 25Z" fill="#485BFF" fillOpacity="0.18" stroke="#485BFF" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M13.4 25v5.6L20 34.4V28.8Z" stroke="#485BFF" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M26.6 25v5.6L20 34.4V28.8Z" stroke="#485BFF" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
              <span className="font-display text-[15px] font-bold tracking-[0.02em]">
                TECH<span className="text-blue">VERSE</span>
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
              aria-label="Notifications"
            >
              <Bell className="h-[17px] w-[17px]" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-coral" />
            </button>
            <button
              type="button"
              onClick={() => goTo("profile")}
              className="h-10 w-10 overflow-hidden rounded-full border border-line bg-lavender"
              aria-label="Your profile"
            >
              <span className="flex h-full w-full items-center justify-center font-display text-[12px] font-bold text-blue-dark">
                LH
              </span>
            </button>
          </div>
        </header>

        {/* search */}
        <div className="mt-5 flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-3 shadow-[0_16px_36px_-30px_rgba(20,27,52,0.9)]">
          <Search className="h-[17px] w-[17px] text-slate-ink" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tech for your home"
            aria-label="Search products"
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-[#A7ACC2]"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} className="text-[11px] font-semibold text-blue">
              Clear
            </button>
          ) : null}
        </div>

        {/* hero */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-[linear-gradient(150deg,#E8E5FF_0%,#E1F3FF_55%,#FFFFFF_100%)]">
          <div className="px-5 pt-6">
            <p className="label text-blue-dark">Welcome back, Lina</p>
            <h1 className="mt-2.5 font-display text-[27px] font-bold leading-[1.08] tracking-[-0.02em] text-ink">
              Discover
              <br />
              Your Tech
            </h1>
            <p className="mt-2.5 max-w-[230px] text-[11.5px] leading-relaxed text-ink-soft">
              From your morning coffee to your midnight gaming sessions — smarter
              technology for every corner.
            </p>
          </div>

          <div className="relative mt-1">
            <HouseMap
              image={assetUrl("/images/house-arena.webp")}
              zones={HERO_ZONES}
              hotspots={HERO_HOTSPOTS.slice(0, 5)}
              compact
              onZoneClick={(slug) => router.push(`/mobile/room/${slug}`)}
              onHotspotClick={(id) => openProduct(id)}
              className="aspect-[3/2] w-full"
            />
          </div>

          <div className="px-5 pb-6">
            <button
              type="button"
              onClick={() => router.push("/mobile/room/home-office")}
              className="btn btn-primary w-full rounded-full px-6 py-3.5 text-[13px]"
            >
              Explore the House
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* rooms */}
        <section id="m-rooms" className="mt-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[16px] font-bold text-ink">Shop by Room</h2>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-[11px] font-semibold text-blue"
            >
              See all
            </button>
          </div>

          <div className="no-scrollbar -mx-5 mt-3.5 flex gap-3 overflow-x-auto px-5 pb-1">
            {ROOMS.map((room) => (
              <button
                key={room.slug}
                type="button"
                onClick={() => router.push(`/mobile/room/${room.slug}`)}
                className="group w-[132px] shrink-0 overflow-hidden rounded-[18px] border border-line bg-white text-left transition active:scale-[0.97]"
              >
                <div className="h-[84px] w-full" style={{ background: room.tint }}>
                  <SmartImage
                    src={room.image}
                    alt={room.name}
                    label={room.name}
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="label tnum text-slate-ink">{room.index}</p>
                  <p className="mt-1 font-display text-[12px] font-semibold leading-tight text-ink">
                    {room.name}
                  </p>
                  <p className="tnum mt-1 text-[10px] text-slate-ink">
                    {String(countInRoom(room.slug)).padStart(2, "0")} products
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* trending */}
        <section className="mt-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[16px] font-bold text-ink">
              {query ? "Search results" : "Trending Now"}
            </h2>
            <span className="label tnum text-slate-ink">
              {String(trending.length).padStart(2, "0")} items
            </span>
          </div>

          {trending.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-line bg-white px-4 py-6 text-center text-[12px] text-slate-ink">
              Nothing matched “{query}”. Try “speaker”, “camera” or “monitor”.
            </p>
          ) : (
            <div className="mt-3.5 grid grid-cols-2 gap-3">
              {trending.map((product) => (
                <article
                  key={product.id}
                  className="group rounded-[18px] border border-line bg-white p-2.5"
                >
                  <div className="relative overflow-hidden rounded-[13px] bg-warm">
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      label={product.brand}
                      className="aspect-square w-full object-cover"
                    />
                    <WishButton id={product.id} size={13} className="absolute right-2 top-2 h-7 w-7" />
                    {product.oldPrice ? (
                      <span className="label absolute left-2 top-2 rounded-full bg-coral px-2 py-0.5 text-white">
                        Sale
                      </span>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => openProduct(product.id)}
                    className="mt-2.5 block w-full text-left"
                  >
                    <p className="truncate font-display text-[11.5px] font-semibold leading-tight text-ink">
                      {product.name}
                    </p>
                  </button>
                  <div className="mt-1">
                    <Stars rating={product.rating} size={9} />
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="tnum font-display text-[12.5px] font-bold text-ink">
                      {fmtJD(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition active:scale-90"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* wishlist */}
        <section id="m-wishlist" className="mt-7">
          <div className="rounded-[20px] border border-line bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[15px] font-bold text-ink">
                Your Wishlist
              </h2>
              <span className="label tnum text-slate-ink">
                {hydrated ? `${saved.length} saved` : "—"}
              </span>
            </div>

            {saved.length === 0 ? (
              <p className="mt-3 text-[11.5px] leading-relaxed text-slate-ink">
                Tap the heart on any product to keep it here. Your wishlist stays on
                this device.
              </p>
            ) : (
              <ul className="mt-3.5 space-y-3">
                {saved.slice(0, 4).map((product) => (
                  <li key={product.id} className="flex items-center gap-3">
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      label={product.brand}
                      className="h-11 w-11 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-[11.5px] font-semibold text-ink">
                        {product.name}
                      </p>
                      <p className="tnum text-[10.5px] text-slate-ink">
                        {fmtJD(product.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className="btn btn-primary rounded-full px-3 py-2 text-[10px]"
                    >
                      Add
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* profile */}
        <section id="m-profile" className="mt-7">
          <div className="flex items-center gap-4 rounded-[20px] border border-line bg-[linear-gradient(135deg,#E8E5FF,#E1F3FF)] p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white font-display text-[15px] font-bold text-blue-dark">
              LH
            </div>
            <div className="flex-1">
              <p className="font-display text-[13.5px] font-semibold text-ink">
                Lina Haddad
              </p>
              <p className="tnum text-[10.5px] text-ink-soft">
                Gold member · 4 orders · Amman
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-ink" />
          </div>
        </section>

        <p className="mt-7 text-center text-[9.5px] leading-relaxed text-slate-ink">
          © 2026 TECHVERSE · All prices in Jordanian Dinars (JD)
        </p>
      </div>
    </PhoneFrame>
  );
}
