"use client";

import { useRoomSelection } from "@/lib/room-selection";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { HouseMap, ROOM_HOTSPOTS } from "@/components/HouseMap";
import { Price, QtyStepper, SmartImage, Stars, WishButton } from "@/components/ui";
import { useShop } from "@/components/Providers";
import {
  PRODUCTS,
  fmtJD,
  productsInRoom,
  roomBySlug,
  type Product,
} from "@/data/catalog";

const CHIPS = ["All", "Laptops", "Monitors", "Accessories", "Lighting"];

export function MobileRoom({ slug }: { slug: string }) {
  const router = useRouter();
  const room = roomBySlug(slug) ?? roomBySlug("home-office")!;
  const roomProducts = productsInRoom(room.slug);
  const { addToCart, openProduct, setCartOpen, cartCount, isWished, toggleWishlist, hydrated, notify } =
    useShop();

  const [chip, setChip] = useState("All");
  const { selection, setSelection, saveRoom } = useRoomSelection(slug, notify);
  const [sheet, setSheet] = useState<string | null>(null);
  const [color, setColor] = useState(0);
  const [sheetQty, setSheetQty] = useState(1);

  const chips = useMemo(() => {
    const extra = Array.from(new Set(roomProducts.map((p) => p.category)));
    return Array.from(new Set([...CHIPS, ...extra]));
  }, [roomProducts]);

  const list = roomProducts.filter((p) => chip === "All" || p.category === chip);
  const sheetProduct: Product | undefined = sheet
    ? (PRODUCTS.find((p) => p.id === sheet) ?? undefined)
    : undefined;

  const selectedTotal = Object.entries(selection).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === id);
    return sum + (product ? product.price * qty : 0);
  }, 0);

  const setQty = (id: string, qty: number) =>
    setSelection((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(qty, 99);
      return next;
    });

  const openSheet = (id: string) => {
    setSheet(id);
    setColor(0);
    setSheetQty(Math.max(selection[id] ?? 1, 1));
  };

  return (
    <PhoneFrame
      caption={`Mobile application — ${room.name} room screen`}
      footer={
        <div className="shrink-0 border-t border-line bg-white px-5 pb-6 pt-3.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="label text-slate-ink">
                {Object.values(selection).reduce((a, b) => a + b, 0)} items selected
              </p>
              <p className="tnum mt-1 font-display text-[18px] font-bold leading-none text-ink">
                {fmtJD(selectedTotal)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="btn btn-primary rounded-full px-6 py-3.5 text-[12.5px]"
            >
              <ShoppingBag className="h-4 w-4" />
              View Cart
              {hydrated && cartCount > 0 ? (
                <span className="tnum ml-1 rounded-full bg-white/20 px-1.5 text-[10px]">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      }
      overlay={
        sheetProduct ? (
          <div className="absolute inset-0 z-50 flex flex-col justify-end">
            <button
              type="button"
              className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
              aria-label="Close product sheet"
              onClick={() => setSheet(null)}
            />
            <div className="relative rounded-t-[28px] bg-white pb-7 shadow-[0_-30px_70px_-30px_rgba(20,27,52,0.8)]">
              <div className="mx-auto mt-3 h-1 w-11 rounded-full bg-line" />
              <button
                type="button"
                onClick={() => setSheet(null)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-warm text-ink"
                aria-label="Close"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="px-5 pt-4">
                <SmartImage
                  src={sheetProduct.image}
                  alt={sheetProduct.name}
                  label={sheetProduct.brand}
                  className="h-[190px] w-full rounded-[18px] object-cover"
                />

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="label text-slate-ink">
                      {sheetProduct.brand} · {sheetProduct.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-[17px] font-bold leading-tight text-ink">
                      {sheetProduct.name}
                    </h3>
                  </div>
                  <WishButton id={sheetProduct.id} className="h-9 w-9" />
                </div>

                <div className="mt-2.5">
                  <Stars rating={sheetProduct.rating} reviews={sheetProduct.reviews} size={11} />
                </div>

                <p className="mt-3 text-[11.5px] leading-relaxed text-slate-ink">
                  {sheetProduct.blurb}
                </p>

                <div className="mt-3.5">
                  <p className="label text-slate-ink">Available colours</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sheetProduct.colors.map((c, i) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(i)}
                        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-medium transition ${
                          color === i ? "border-ink text-ink" : "border-line text-slate-ink"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/10"
                          style={{ background: c.hex }}
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="label text-slate-ink">Price</p>
                    <div className="mt-1">
                      <Price price={sheetProduct.price} oldPrice={sheetProduct.oldPrice} />
                    </div>
                  </div>
                  <QtyStepper qty={sheetQty} onChange={(n) => setSheetQty(Math.max(1, n))} />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(sheetProduct.id, sheetQty);
                    setQty(sheetProduct.id, (selection[sheetProduct.id] ?? 0) + sheetQty);
                    setSheet(null);
                  }}
                  className="btn btn-primary mt-4 w-full rounded-full px-6 py-4 text-[13px]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart — {fmtJD(sheetProduct.price * sheetQty)}
                </button>
              </div>
            </div>
          </div>
        ) : null
      }
    >
      <div className="px-5 pb-8">
        {/* top bar */}
        <header className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => router.push("/mobile")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
            aria-label="Back"
          >
            <ArrowLeft className="h-[17px] w-[17px]" />
          </button>
          <div className="text-center">
            <p className="label tnum text-slate-ink">Room {room.index}</p>
            <h1 className="font-display text-[15px] font-bold leading-tight text-ink">
              {room.name}
            </h1>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => router.push("/mobile")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
              aria-label="Wishlist"
            >
              <Heart
                className="h-[16px] w-[16px]"
                fill={roomProducts.some((p) => isWished(p.id)) ? "currentColor" : "none"}
                strokeWidth={1.8}
              />
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
              aria-label="Cart"
            >
              <ShoppingBag className="h-[16px] w-[16px]" />
              {hydrated && cartCount > 0 ? (
                <span className="tnum absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue px-1 text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </header>

        {/* model */}
        <div className="relative mt-4 overflow-hidden rounded-[22px] border border-line bg-[linear-gradient(160deg,#FFFFFF_0%,#F3F5FB_55%,#E8E5FF_130%)]">
          <span
            className="label absolute left-4 top-4 z-20 rounded-full px-2.5 py-1"
            style={{ background: room.tint, color: room.ink }}
          >
            Tap a + hotspot
          </span>
          <HouseMap
            image={room.image}
            hotspots={ROOM_HOTSPOTS[room.slug] ?? []}
            compact
            onHotspotClick={(id) => openSheet(id)}
            className="aspect-[3/2] w-full"
          />
          <div className="flex items-center justify-between border-t border-line bg-white/70 px-4 py-3">
            <p className="text-[10.5px] text-slate-ink">
              Interactive room model · pinch to zoom is simulated
            </p>
            <p className="label tnum text-slate-ink">
              {String(roomProducts.length).padStart(2, "0")} devices
            </p>
          </div>
        </div>

        {/* chips */}
        <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5">
          {chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setChip(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold transition ${
                chip === c
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink-soft"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* product list */}
        <div className="mt-5 space-y-3">
          {list.length === 0 ? (
            <p className="rounded-2xl border border-line bg-white px-4 py-8 text-center text-[11.5px] text-slate-ink">
              Nothing in this category for the {room.name.toLowerCase()} yet.
            </p>
          ) : (
            list.map((product) => {
              const qty = selection[product.id] ?? 0;
              return (
                <article
                  key={product.id}
                  className={`flex gap-3 rounded-[18px] border bg-white p-3 transition ${
                    qty > 0 ? "border-blue/45 bg-lavender/25" : "border-line"
                  }`}
                >
                  <button type="button" onClick={() => openSheet(product.id)} aria-label={product.name}>
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      label={product.brand}
                      className="h-[74px] w-[74px] rounded-[13px] object-cover"
                    />
                  </button>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openSheet(product.id)}
                        className="text-left"
                      >
                        <p className="label text-slate-ink">{product.brand}</p>
                        <h3 className="mt-1 font-display text-[12px] font-semibold leading-snug text-ink">
                          {product.name}
                        </h3>
                      </button>
                      <WishButton id={product.id} size={12} className="h-7 w-7" />
                    </div>

                    <div className="mt-1.5">
                      <Stars rating={product.rating} reviews={product.reviews} size={9} />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <Price price={product.price} oldPrice={product.oldPrice} size="sm" />
                      {qty > 0 ? (
                        <QtyStepper qty={qty} onChange={(n) => setQty(product.id, n)} compact />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setQty(product.id, 1)}
                          className="btn btn-primary rounded-full px-4 py-2 text-[11px]"
                        >
                          <Plus className="h-3 w-3" />
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* save room */}
        <div className="mt-6 flex items-center justify-between rounded-[18px] border border-line bg-white p-4">
          <div>
            <p className="font-display text-[12px] font-semibold text-ink">
              Like this setup?
            </p>
            <p className="mt-1 text-[10.5px] text-slate-ink">
              Save the {room.name.toLowerCase()} for later.
            </p>
          </div>
          <button
            type="button"
            onClick={saveRoom}
            className="btn btn-ghost rounded-full px-4 py-2.5 text-[11px]"
          >
            <Check className="h-3 w-3" />
            Save Room
          </button>
        </div>

        <button
          type="button"
          onClick={() => router.push("/mobile")}
          className="mt-5 flex w-full items-center justify-between rounded-[18px] border border-line bg-white px-4 py-3.5 text-left"
        >
          <span>
            <span className="label text-slate-ink">Back to</span>
            <span className="mt-1 block font-display text-[12px] font-semibold text-ink">
              Mobile home screen
            </span>
          </span>
          <ChevronRight className="h-4 w-4 text-ink" />
        </button>
      </div>
    </PhoneFrame>
  );
}
