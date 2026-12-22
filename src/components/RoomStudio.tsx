"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Plus,
  RotateCcw,
  Save,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  ArrowLeftRight,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { HouseMap, ROOM_HOTSPOTS } from "@/components/HouseMap";
import { Price, QtyStepper, SmartImage, Stars, WishButton } from "@/components/ui";
import { useShop } from "@/components/Providers";
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  fmtJD,
  productsInRoom,
  roomBySlug,
  type Product,
} from "@/data/catalog";

type Props = { slug: string };

export function RoomStudio({ slug }: Props) {
  const room = roomBySlug(slug) ?? roomBySlug("home-office")!;
  const routerProducts = productsInRoom(room.slug);
  const { addToCart, openProduct, notify } = useShop();

  const [zoom, setZoom] = useState(1);
  const [maxPrice, setMaxPrice] = useState(1300);
  const [brands, setBrands] = useState<string[]>([]);
  const [category, setCategory] = useState<string>("All");
  const [sort, setSort] = useState<"featured" | "asc" | "desc">("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selection, setSelection] = useState<Record<string, number>>({});
  const [highlight, setHighlight] = useState<string | null>(null);
  const [swapping, setSwapping] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    let list = routerProducts.filter((p) => {
      if (p.price > maxPrice) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (category !== "All" && p.category !== category) return false;
      if (inStockOnly && p.stock === 0) return false;
      return true;
    });
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [routerProducts, maxPrice, brands, category, sort, inStockOnly]);

  const selectedLines = Object.entries(selection)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id)!, qty }))
    .filter((line) => line.product);

  const selectionTotal = selectedLines.reduce(
    (sum, line) => sum + line.product.price * line.qty,
    0,
  );

  const setQty = (id: string, qty: number) =>
    setSelection((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(qty, 99);
      return next;
    });

  const focusProduct = (id: string) => {
    setHighlight(id);
    setSelection((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, 1) }));
    const node = document.getElementById(`room-card-${id}`);
    node?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const toggleBrand = (brand: string) =>
    setBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );

  const alternatives = swapping
    ? PRODUCTS.filter(
        (p) =>
          p.id !== swapping &&
          p.category === PRODUCTS.find((x) => x.id === swapping)?.category,
      ).slice(0, 4)
    : [];

  return (
    <div className="min-h-screen bg-warm">
      <main>
        {/* title band */}
        <section className="border-b border-line bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-6 pb-12 pt-8 lg:px-10 lg:pb-14">
            <nav className="flex flex-wrap items-center gap-2 text-[12px] text-slate-ink">
              <Link href="/" className="transition hover:text-ink">
                Home
              </Link>
              <span className="text-line">/</span>
              <Link href="/#rooms" className="transition hover:text-ink">
                Shop by Room
              </Link>
              <span className="text-line">/</span>
              <span className="font-medium text-ink">{room.name}</span>
            </nav>

            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-blue" />
                  <p className="label tnum text-blue">
                    Room {room.index} — {room.tagline}
                  </p>
                </div>
                <h1 className="mt-5 font-display text-[clamp(2.3rem,4.6vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.025em] text-ink">
                  Explore Your{" "}
                  <span style={{ color: room.ink }}>{room.name}</span>
                </h1>
                <p className="mt-5 max-w-[560px] text-[15px] leading-[1.75] text-slate-ink">
                  {room.description}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-line px-5 py-4">
                  <p className="label text-slate-ink">Products in this room</p>
                  <p className="tnum mt-1.5 font-display text-[24px] font-bold leading-none text-ink">
                    {String(routerProducts.length).padStart(2, "0")}
                  </p>
                </div>
                <div
                  className="rounded-2xl px-5 py-4"
                  style={{ background: room.tint }}
                >
                  <p className="label" style={{ color: room.ink }}>
                    Room budget
                  </p>
                  <p className="tnum mt-1.5 font-display text-[24px] font-bold leading-none text-ink">
                    {fmtJD(routerProducts.reduce((s, p) => s + p.price, 0))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* studio */}
        <section className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-10 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
            {/* ---- left: model ---- */}
            <div>
              <div
                className="relative overflow-hidden rounded-[24px] border border-line bg-[linear-gradient(160deg,#FFFFFF_0%,#F3F5FB_60%,#E8E5FF_140%)]"
                style={{ minHeight: 420 }}
              >
                <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
                  <span
                    className="label rounded-full px-3 py-1.5"
                    style={{ background: room.tint, color: room.ink }}
                  >
                    Live room model
                  </span>
                </div>

                <div className="absolute right-5 top-5 z-20 flex flex-col gap-2">
                  {[
                    {
                      icon: ZoomIn,
                      label: "Zoom in",
                      action: () => setZoom((z) => Math.min(1.8, z + 0.2)),
                    },
                    {
                      icon: ZoomOut,
                      label: "Zoom out",
                      action: () => setZoom((z) => Math.max(0.8, z - 0.2)),
                    },
                    {
                      icon: RotateCcw,
                      label: "Reset view",
                      action: () => setZoom(1),
                    },
                  ].map((control) => (
                    <button
                      key={control.label}
                      type="button"
                      onClick={control.action}
                      aria-label={control.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-ink shadow-[0_12px_28px_-18px_rgba(20,27,52,0.9)] backdrop-blur transition hover:border-ink"
                    >
                      <control.icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>

                <div className="relative flex items-center justify-center overflow-hidden p-6 lg:p-10">
                  <div
                    className="w-full transition-transform duration-300 ease-out"
                    style={{ transform: `scale(${zoom})` }}
                  >
                    <HouseMap
                      image={room.image}
                      hotspots={ROOM_HOTSPOTS[room.slug] ?? []}
                      onHotspotClick={focusProduct}
                      className="aspect-[3/2] w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white/70 px-6 py-4">
                  <p className="text-[12px] text-slate-ink">
                    Tap a{" "}
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue align-middle text-white">
                      <Plus className="h-2.5 w-2.5" />
                    </span>{" "}
                    hotspot to jump to that device in the panel.
                  </p>
                  <p className="label tnum text-slate-ink">
                    Zoom {Math.round(zoom * 100)}%
                  </p>
                </div>
              </div>

              {/* room switcher */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[17px] font-semibold text-ink">
                    Switch rooms
                  </h2>
                  <Link
                    href="/#rooms"
                    className="label text-blue transition hover:text-blue-dark"
                  >
                    All rooms
                  </Link>
                </div>
                <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-2">
                  {(
                    [
                      "living-room",
                      "home-office",
                      "gaming-room",
                      "kitchen",
                      "bedroom",
                      "outdoor",
                    ] as const
                  ).map((roomSlug) => {
                    const target = roomBySlug(roomSlug)!;
                    const active = target.slug === room.slug;
                    return (
                      <Link
                        key={roomSlug}
                        href={`/room/${roomSlug}`}
                        className={`group flex min-w-[190px] flex-col overflow-hidden rounded-2xl border transition ${
                          active
                            ? "border-ink shadow-[0_22px_50px_-30px_rgba(20,27,52,0.9)]"
                            : "border-line hover:-translate-y-1 hover:border-ink"
                        }`}
                      >
                        <div className="h-[86px] w-full" style={{ background: target.tint }}>
                          <SmartImage
                            src={target.image}
                            alt={target.name}
                            label={target.name}
                            className="h-full w-full object-contain mix-blend-multiply"
                          />
                        </div>
                        <div className="flex items-center justify-between px-3.5 py-2.5">
                          <div>
                            <p className="label tnum text-slate-ink">{target.index}</p>
                            <p className="mt-0.5 font-display text-[13px] font-semibold text-ink">
                              {target.name}
                            </p>
                          </div>
                          <ArrowUpRight
                            className={`h-4 w-4 transition ${active ? "text-blue" : "text-slate-ink"}`}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ---- right: instrument panel ---- */}
            <aside className="lg:sticky lg:top-[96px] lg:self-start">
              <div className="rounded-[24px] border border-line bg-white">
                <div className="border-b border-line px-6 py-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-[21px] font-bold text-ink">
                      Shop This Room
                    </h2>
                    <span className="label tnum rounded-full bg-warm px-3 py-1.5 text-slate-ink">
                      {String(filtered.length).padStart(2, "0")} available
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-ink">
                    Curated for the {room.name.toLowerCase()}. Adjust the filters and
                    the model stays in sync.
                  </p>
                </div>

                {/* filters */}
                <div className="border-b border-line px-6 py-5">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-blue" />
                    <p className="label text-ink">Filters</p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between">
                      <p className="label text-slate-ink">Price range</p>
                      <p className="tnum text-[12px] font-semibold text-ink">
                        up to {fmtJD(maxPrice)}
                      </p>
                    </div>
                    <input
                      type="range"
                      min={39}
                      max={1300}
                      step={10}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="mt-2.5 w-full accent-[#485BFF]"
                      aria-label="Maximum price"
                    />
                  </div>

                  <div className="mt-5">
                    <p className="label text-slate-ink">Brand</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {BRANDS.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => toggleBrand(brand)}
                          className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition ${
                            brands.includes(brand)
                              ? "border-ink bg-ink text-white"
                              : "border-line text-ink-soft hover:border-ink"
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="label text-slate-ink">Category</span>
                      <span className="relative mt-2 block">
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-line bg-warm px-3.5 py-2.5 text-[12px] text-ink outline-none transition focus:border-blue"
                        >
                          <option>All</option>
                          {CATEGORIES.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-ink" />
                      </span>
                    </label>

                    <label className="block">
                      <span className="label text-slate-ink">Sort by price</span>
                      <span className="relative mt-2 block">
                        <select
                          value={sort}
                          onChange={(e) =>
                            setSort(e.target.value as typeof sort)
                          }
                          className="w-full appearance-none rounded-xl border border-line bg-warm px-3.5 py-2.5 text-[12px] text-ink outline-none transition focus:border-blue"
                        >
                          <option value="featured">Featured</option>
                          <option value="asc">Low to high</option>
                          <option value="desc">High to low</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-ink" />
                      </span>
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={() => setInStockOnly((v) => !v)}
                    className="mt-4 flex w-full items-center justify-between rounded-xl border border-line px-4 py-3 transition hover:border-ink"
                  >
                    <span className="text-[12px] font-medium text-ink">
                      Availability — in stock only
                    </span>
                    <span
                      className={`relative h-5 w-9 rounded-full transition ${
                        inStockOnly ? "bg-blue" : "bg-[#D8DCE8]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                          inStockOnly ? "left-[18px]" : "left-0.5"
                        }`}
                      />
                    </span>
                  </button>

                  {brands.length || category !== "All" || inStockOnly || maxPrice < 1300 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setBrands([]);
                        setCategory("All");
                        setInStockOnly(false);
                        setMaxPrice(1300);
                      }}
                      className="mt-3 text-[11px] font-semibold text-blue transition hover:text-blue-dark"
                    >
                      Reset all filters
                    </button>
                  ) : null}
                </div>

                {/* product list */}
                <div ref={listRef} className="max-h-[520px] overflow-y-auto px-6 py-5">
                  {filtered.length === 0 ? (
                    <div className="py-10 text-center">
                      <p className="font-display text-[15px] font-semibold text-ink">
                        No devices match these filters
                      </p>
                      <p className="mt-2 text-[12px] text-slate-ink">
                        Widen the price range or clear a brand to see more.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {filtered.map((product) => {
                        const qty = selection[product.id] ?? 0;
                        const active = highlight === product.id;
                        return (
                          <li
                            key={product.id}
                            id={`room-card-${product.id}`}
                            className={`rounded-2xl border p-3 transition duration-300 ${
                              active
                                ? "border-blue bg-lavender/35 shadow-[0_20px_44px_-30px_rgba(72,91,255,0.9)]"
                                : "border-line hover:border-ink/30"
                            }`}
                          >
                            <div className="flex gap-3">
                              <button
                                type="button"
                                onClick={() => openProduct(product.id)}
                                className="shrink-0"
                                aria-label={`View ${product.name}`}
                              >
                                <SmartImage
                                  src={product.image}
                                  alt={product.name}
                                  label={product.brand}
                                  className="h-[68px] w-[68px] rounded-xl object-cover"
                                />
                              </button>

                              <div className="flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <p className="label text-slate-ink">
                                      {product.brand}
                                    </p>
                                    <h3 className="mt-1 font-display text-[13px] font-semibold leading-snug text-ink">
                                      {product.name}
                                    </h3>
                                  </div>
                                  <WishButton id={product.id} size={13} className="h-7 w-7" />
                                </div>

                                <div className="mt-1.5 flex items-center justify-between">
                                  <Stars rating={product.rating} size={10} />
                                  <Price price={product.price} oldPrice={product.oldPrice} size="sm" />
                                </div>

                                <div className="mt-2.5 flex items-center justify-between gap-2">
                                  {qty > 0 ? (
                                    <QtyStepper
                                      qty={qty}
                                      onChange={(n) => setQty(product.id, n)}
                                      compact
                                    />
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setSwapping(product.id)}
                                      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-ink transition hover:text-blue"
                                    >
                                      <ArrowLeftRight className="h-3 w-3" /> Swap device
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setQty(product.id, qty + 1)}
                                    className="btn btn-primary rounded-full px-3.5 py-2 text-[11px]"
                                  >
                                    {qty > 0 ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                    {qty > 0 ? "Added" : "Add"}
                                  </button>
                                </div>
                              </div>
                            </div>

                            {swapping === product.id ? (
                              <div className="mt-3 rounded-xl bg-warm p-3">
                                <div className="flex items-center justify-between">
                                  <p className="label text-slate-ink">
                                    Replace with a similar device
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => setSwapping(null)}
                                    className="text-[11px] font-semibold text-blue"
                                  >
                                    Close
                                  </button>
                                </div>
                                <div className="mt-2.5 grid grid-cols-2 gap-2">
                                  {alternatives.map((alt) => (
                                    <button
                                      key={alt.id}
                                      type="button"
                                      onClick={() => {
                                        setSelection((prev) => {
                                          const next = { ...prev };
                                          delete next[product.id];
                                          next[alt.id] = Math.max(prev[alt.id] ?? 0, 1);
                                          return next;
                                        });
                                        setSwapping(null);
                                        setHighlight(alt.id);
                                        notify(`${alt.name} swapped in`);
                                      }}
                                      className="flex items-center gap-2 rounded-lg border border-line bg-white p-2 text-left transition hover:border-ink"
                                    >
                                      <SmartImage
                                        src={alt.image}
                                        alt={alt.name}
                                        label={alt.brand}
                                        className="h-9 w-9 rounded-md object-cover"
                                      />
                                      <span className="min-w-0">
                                        <span className="block truncate text-[10px] font-semibold text-ink">
                                          {alt.name}
                                        </span>
                                        <span className="tnum block text-[10px] text-slate-ink">
                                          {fmtJD(alt.price)}
                                        </span>
                                      </span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* sticky summary */}
                <div className="sticky bottom-0 rounded-b-[24px] border-t border-line bg-white px-6 py-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="label text-slate-ink">Selected products</p>
                      <p className="tnum mt-1 font-display text-[13px] text-ink">
                        {selectedLines.length === 0
                          ? "Nothing selected yet"
                          : selectedLines
                              .map((line) => `${line.qty}× ${line.product.brand}`)
                              .join(" · ")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="label text-slate-ink">Total</p>
                      <p className="tnum mt-1 font-display text-[20px] font-bold text-ink">
                        {fmtJD(selectionTotal)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={selectedLines.length === 0}
                    onClick={() => {
                      selectedLines.forEach((line) =>
                        addToCart(line.product.id, line.qty),
                      );
                      setSelection({});
                    }}
                    className="btn btn-primary mt-4 w-full rounded-full px-6 py-3.5 text-[13px] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add Selected Items to Cart
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      const ids = selectedLines.map((line) => line.product.id);
                      try {
                        const res = await fetch("/api/saved-rooms", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            roomSlug: room.slug,
                            productIds: ids.length ? ids : routerProducts.map((p) => p.id),
                            total: selectionTotal,
                          }),
                        });
                        const data = (await res.json()) as { persisted?: boolean };
                        notify(
                          data.persisted
                            ? `${room.name} saved to your collection`
                            : `${room.name} saved locally (offline mode)`,
                        );
                      } catch {
                        notify(`${room.name} saved locally (offline mode)`);
                      }
                    }}
                    className="btn btn-ghost mt-2.5 w-full rounded-full px-6 py-3 text-[13px]"
                  >
                    <Save className="h-4 w-4" />
                    Save This Room
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* you may also like */}
        <section className="border-t border-line bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-blue" />
                  <p className="label text-blue">Complete the room</p>
                </div>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-ink">
                  You May Also Like
                </h2>
              </div>
              <Link
                href="/#trending"
                className="btn btn-ghost hidden rounded-full px-6 py-3 text-[12px] sm:inline-flex"
              >
                View all products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {PRODUCTS.filter((p: Product) => !p.rooms.includes(room.slug))
                .slice(0, 4)
                .map((product) => (
                  <article
                    key={product.id}
                    className="group cursor-pointer"
                    onClick={() => openProduct(product.id)}
                  >
                    <div className="relative overflow-hidden rounded-[18px] border border-line bg-warm">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        label={product.brand}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                      <WishButton id={product.id} className="absolute right-3 top-3 h-8 w-8" />
                    </div>
                    <p className="label mt-4 text-slate-ink">{product.brand}</p>
                    <h3 className="mt-1.5 font-display text-[15px] font-medium leading-snug text-ink">
                      {product.name}
                    </h3>
                    <div className="mt-2">
                      <Price price={product.price} oldPrice={product.oldPrice} />
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>

        {/* reassurance */}
        <section className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 py-12 lg:px-10">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-blue" />
            <p className="text-[13px] text-slate-ink">
              Every room package is configured by our Amman team and tested before
              it ships.
            </p>
          </div>
          <Link
            href="/"
            className="btn btn-ghost rounded-full px-6 py-3 text-[12px]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Back to the house
          </Link>
        </section>
      </main>
    </div>
  );
}
