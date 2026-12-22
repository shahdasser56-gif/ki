"use client";

import { staticDemo } from "@/lib/deployment";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  CreditCard,
  Loader2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useShop } from "@/components/Providers";
import { Price, QtyStepper, SmartImage, Stars, WishButton } from "@/components/ui";
import { PRODUCTS, fmtJD, productById, roomBySlug } from "@/data/catalog";
import { Logo } from "@/components/Logo";

const DELIVERY = 5;

/* ------------------------------------------------------------------ */
export function ToastHost() {
  const { toast } = useShop();
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex justify-center px-6"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-white shadow-[0_24px_50px_-24px_rgba(20,27,52,0.9)] transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <Check className="h-4 w-4 text-mint" />
        {toast ?? ""}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function ProductModal() {
  const { activeProduct, openProduct, addToCart, setQty, cart } = useShop();
  const [color, setColor] = useState(0);
  const [qty, setLocalQty] = useState(1);
  const product = activeProduct ? productById(activeProduct) : null;

  useEffect(() => {
    setColor(0);
    setLocalQty(1);
  }, [activeProduct]);

  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  if (!product) return null;
  const inCart = cart.find((line) => line.id === product.id)?.qty ?? 0;

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close product details"
        onClick={() => openProduct(null)}
      />
      <div className="relative max-h-[92vh] w-full max-w-[940px] overflow-y-auto rounded-t-[26px] bg-white shadow-[0_50px_120px_-50px_rgba(20,27,52,0.9)] sm:rounded-[26px]">
        <button
          type="button"
          onClick={() => openProduct(null)}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink transition hover:bg-warm"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative bg-warm">
            <SmartImage
              src={product.image}
              alt={product.name}
              label={product.brand}
              className="h-[300px] w-full object-cover md:h-full md:min-h-[460px]"
            />
            <div className="absolute left-5 top-5 flex flex-col items-start gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="label rounded-full bg-white/90 px-2.5 py-1 text-ink"
                >
                  {tag === "sale"
                    ? `${Math.round((1 - product.price / (product.oldPrice ?? product.price)) * 100)}% off`
                    : tag === "new"
                      ? "New arrival"
                      : "Best seller"}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 p-7 md:p-9">
            <div className="flex items-center justify-between">
              <p className="label text-slate-ink">
                {product.brand} · {product.category}
              </p>
              <WishButton id={product.id} className="h-9 w-9" />
            </div>

            <h2 className="font-display text-[26px] font-bold leading-[1.15] text-ink">
              {product.name}
            </h2>

            <div className="flex items-center gap-3">
              <Stars rating={product.rating} reviews={product.reviews} size={14} />
              <span className="label text-mint">
                {product.stock > 10 ? "In stock" : `Only ${product.stock} left`}
              </span>
            </div>

            <Price price={product.price} oldPrice={product.oldPrice} size="lg" />

            <p className="text-[14px] leading-relaxed text-slate-ink">{product.blurb}</p>

            <div>
              <p className="label text-slate-ink">Available colours</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(i)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium transition ${
                      color === i
                        ? "border-ink text-ink"
                        : "border-line text-slate-ink hover:border-ink"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/10"
                      style={{ background: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-lg bg-warm px-2.5 py-1.5 text-[11px] font-medium text-ink-soft"
                >
                  {spec}
                </span>
              ))}
            </div>

            <div className="mt-2 flex items-center gap-3">
              <QtyStepper qty={qty} onChange={(n) => setLocalQty(Math.max(1, n))} />
              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, qty);
                  openProduct(null);
                }}
                className="btn btn-primary flex-1 rounded-full px-6 py-3.5 text-[14px]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart — {fmtJD(product.price * qty)}
              </button>
            </div>

            {inCart > 0 ? (
              <div className="flex items-center justify-between rounded-xl border border-line bg-warm px-4 py-3">
                <p className="text-[12px] text-slate-ink">
                  {inCart} in your cart right now
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQty(product.id, inCart + qty);
                    openProduct(null);
                  }}
                  className="text-[12px] font-semibold text-blue"
                >
                  Add {qty} more <ChevronRight className="inline h-3 w-3" />
                </button>
              </div>
            ) : null}

            <div className="mt-1 flex items-center gap-4 border-t border-line pt-4 text-[11px] text-slate-ink">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5" /> Free delivery over 150 JD
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" /> 2-year warranty
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
type Step = "cart" | "details" | "done";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    cartTotal,
    setQty,
    removeFromCart,
    clearCart,
    notify,
    hydrated,
  } = useShop();
  const [step, setStep] = useState<Step>("cart");
  const [placing, setPlacing] = useState(false);
  const [reference, setReference] = useState("");
  const [form, setForm] = useState({
    customer: "",
    email: "",
    address: "",
    payment: "cod",
  });

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  useEffect(() => {
    if (cartOpen) setStep("cart");
  }, [cartOpen]);

  if (!cartOpen) return null;

  const lines = cart
    .map((line) => ({ line, product: PRODUCTS.find((p) => p.id === line.id) }))
    .filter((entry) => entry.product);
  const total = cartTotal + (cartTotal > 0 && cartTotal < 150 ? DELIVERY : 0);

  async function placeOrder() {
    if (!form.customer || !form.email.includes("@") || !form.address) {
      notify("Please complete all delivery fields");
      return;
    }
    setPlacing(true);
    try {
      if (staticDemo) {
        setReference(`TV-DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`);
      } else {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            total,
            items: lines.map(({ line, product }) => ({
              productId: line.id,
              quantity: line.qty,
              unitPrice: product!.price,
              name: product!.name,
            })),
          }),
        });
        if (!res.ok) throw new Error("Checkout failed");
        const data = await res.json();
        if (!data.ok || !data.reference) throw new Error("Missing order reference");
        setReference(data.reference);
      }
    } catch {
      notify("Checkout could not finish. Your cart is ready to try again.");
      return;
    } finally {
      setPlacing(false);
    }
    setStep("done");
    clearCart();
  }

  return (
    <div className="fixed inset-0 z-[86] flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        aria-label="Close cart"
        onClick={() => setCartOpen(false)}
      />
      <aside className="relative flex h-full w-full max-w-[440px] flex-col bg-white shadow-[0_40px_100px_-40px_rgba(20,27,52,0.8)]">
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="label text-slate-ink">
              {step === "cart" ? "Your cart" : step === "details" ? "Delivery details" : "Order confirmed"}
            </p>
            <h2 className="mt-1 font-display text-[20px] font-bold text-ink">
              {step === "cart"
                ? `${lines.length} ${lines.length === 1 ? "item" : "items"} selected`
                : step === "details"
                  ? "Almost there"
                  : "Thank you"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition hover:bg-warm"
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === "cart" ? (
            lines.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-lavender">
                  <ShoppingBag className="h-8 w-8 text-blue" />
                </div>
                <div>
                  <p className="font-display text-[17px] font-semibold text-ink">
                    Your cart is empty
                  </p>
                  <p className="mt-1.5 max-w-[260px] text-[13px] leading-relaxed text-slate-ink">
                    Walk through the house and add the technology that fits your rooms.
                  </p>
                </div>
                <Link
                  href="/room/home-office"
                  onClick={() => setCartOpen(false)}
                  className="btn btn-primary rounded-full px-6 py-3 text-[13px]"
                >
                  Explore the House
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {lines.map(({ line, product }) => (
                  <li key={line.id} className="flex gap-4">
                    <SmartImage
                      src={product!.image}
                      alt={product!.name}
                      label={product!.brand}
                      className="h-[76px] w-[76px] shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-display text-[13px] font-medium leading-snug text-ink">
                          {product!.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.id)}
                          className="text-slate-ink transition hover:text-coral"
                          aria-label={`Remove ${product!.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="label mt-1 text-slate-ink">{product!.brand}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <QtyStepper
                          qty={line.qty}
                          onChange={(n) => setQty(line.id, n)}
                          compact
                        />
                        <span className="tnum font-display text-[14px] font-semibold text-ink">
                          {fmtJD(product!.price * line.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : null}

          {step === "details" ? (
            <div className="space-y-4">
              {[
                { key: "customer", label: "Full name", placeholder: "Lina Haddad" },
                { key: "email", label: "Email address", placeholder: "lina@example.com" },
                { key: "address", label: "Delivery address", placeholder: "Abdali, Amman" },
              ].map((field) => (
                <label key={field.key} className="block">
                  <span className="label text-slate-ink">{field.label}</span>
                  <input
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="mt-2 w-full rounded-xl border border-line bg-warm px-4 py-3 text-[14px] text-ink outline-none transition focus:border-blue"
                  />
                </label>
              ))}

              <div>
                <span className="label text-slate-ink">Payment method</span>
                <div className="mt-2 space-y-2">
                  {[
                    { id: "cod", label: "Cash on delivery", note: "Pay when it arrives" },
                    { id: "card", label: "Card ending 4242", note: "Simulated payment" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, payment: option.id }))}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                        form.payment === option.id
                          ? "border-blue bg-lavender/50"
                          : "border-line hover:border-ink"
                      }`}
                    >
                      <CreditCard className="h-4 w-4 text-ink" />
                      <span className="flex-1">
                        <span className="block text-[13px] font-semibold text-ink">
                          {option.label}
                        </span>
                        <span className="block text-[11px] text-slate-ink">
                          {option.note}
                        </span>
                      </span>
                      <span
                        className={`h-3.5 w-3.5 rounded-full border ${
                          form.payment === option.id
                            ? "border-blue bg-blue"
                            : "border-line"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <p className="rounded-xl bg-warm px-4 py-3 text-[11px] leading-relaxed text-slate-ink">
                University demo. Use sample delivery details. Payments and deliveries are simulated.
              </p>
            </div>
          ) : null}

          {step === "done" ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-mint">
                <Check className="h-9 w-9 text-[#1B7A5A]" />
              </div>
              <div>
                <p className="font-display text-[19px] font-bold text-ink">
                  Order {reference} confirmed
                </p>
                <p className="mt-2 max-w-[280px] text-[13px] leading-relaxed text-slate-ink">
                  Your demo checkout is complete. Keep the reference above for your records.
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/room/home-office"
                  onClick={() => setCartOpen(false)}
                  className="btn btn-ghost rounded-full px-5 py-3 text-[13px]"
                >
                  Keep exploring
                </Link>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="btn btn-primary rounded-full px-5 py-3 text-[13px]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {step !== "done" && lines.length > 0 ? (
          <footer className="border-t border-line px-6 py-5">
            <div className="space-y-2 text-[13px]">
              <div className="flex items-center justify-between text-slate-ink">
                <span>Subtotal</span>
                <span className="tnum">{fmtJD(cartTotal)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-ink">
                <span>Delivery — Amman</span>
                <span className="tnum">{cartTotal >= 150 ? "Free" : fmtJD(DELIVERY)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-3">
                <span className="font-display text-[15px] font-semibold text-ink">
                  Total
                </span>
                <Price price={total} size="md" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => (step === "cart" ? setStep("details") : placeOrder())}
              disabled={placing}
              className="btn btn-primary mt-4 w-full rounded-full px-6 py-3.5 text-[14px] disabled:opacity-70"
            >
              {placing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Placing order…
                </>
              ) : step === "cart" ? (
                <>
                  Proceed to Checkout <ChevronRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" /> Place Order — {fmtJD(total)}
                </>
              )}
            </button>

            {step === "details" ? (
              <button
                type="button"
                onClick={() => setStep("cart")}
                className="mt-2 w-full rounded-full py-2 text-[12px] font-medium text-slate-ink transition hover:text-ink"
              >
                Back to cart
              </button>
            ) : (
              <p className="mt-3 text-center text-[11px] text-slate-ink">
                Prices in Jordanian Dinars · 2-year warranty on all electronics
              </p>
            )}
          </footer>
        ) : null}
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function WishlistPanel() {
  const { wishlist, hydrated, openProduct, addToCart } = useShop();
  const items = wishlist
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="rounded-[22px] border border-line bg-white p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-[18px] font-bold text-ink">
          Your wishlist
        </h3>
        <span className="label tnum text-slate-ink">
          {hydrated ? `${items.length} saved` : "—"}
        </span>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-[13px] leading-relaxed text-slate-ink">
          Nothing saved yet. Tap the heart on any product to keep it here — your
          wishlist is stored on this device.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((product) => (
            <li key={product.id} className="flex items-center gap-3">
              <SmartImage
                src={product.image}
                alt={product.name}
                label={product.brand}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={() => openProduct(product.id)}
                className="flex-1 text-left"
              >
                <p className="font-display text-[12px] font-medium leading-snug text-ink">
                  {product.name}
                </p>
                <p className="tnum text-[11px] text-slate-ink">
                  {fmtJD(product.price)}
                </p>
              </button>
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink"
                aria-label={`Add ${product.name} to cart`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function CartSummaryLine({ roomId }: { roomId: string }) {
  const room = roomBySlug(roomId);
  return room ? (
    <p className="label text-slate-ink">
      {room.index} — {room.name}
    </p>
  ) : null;
}

export { Minus };
