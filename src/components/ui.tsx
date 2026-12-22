"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { fmtJD, type Product } from "@/data/catalog";
import { useShop } from "@/components/Providers";

/* ---------------- reveal on scroll ---------------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------------- image with graceful fallback ---------------- */
export function SmartImage({
  src,
  alt,
  className = "",
  label,
}: {
  src: string;
  alt: string;
  className?: string;
  label?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#E8E5FF_0%,#E1F3FF_55%,#F8F9FC_100%)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="label text-blue-dark/70">{label ?? "TECHVERSE"}</span>
        <span className="h-px w-10 bg-blue-dark/25" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/* ---------------- rating ---------------- */
export function Stars({
  rating,
  reviews,
  size = 12,
}: {
  rating: number;
  reviews?: number;
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="relative inline-flex" aria-label={`Rated ${rating} out of 5`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            width={size}
            height={size}
            className="text-[#D6DAE8]"
            fill="currentColor"
            strokeWidth={0}
          />
        ))}
        <span
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${(rating / 5) * 100}%` }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <Star
              key={i}
              width={size}
              height={size}
              className="text-[#FFB547]"
              fill="currentColor"
              strokeWidth={0}
            />
          ))}
        </span>
      </span>
      <span className="tnum text-[11px] font-medium text-slate-ink">
        {rating.toFixed(1)}
        {reviews !== undefined ? ` · ${reviews.toLocaleString("en-US")}` : null}
      </span>
    </span>
  );
}

/* ---------------- price ---------------- */
export function Price({
  price,
  oldPrice,
  size = "md",
}: {
  price: number;
  oldPrice?: number;
  size?: "sm" | "md" | "lg";
}) {
  const classes =
    size === "lg"
      ? "text-[26px]"
      : size === "sm"
        ? "text-[14px]"
        : "text-[17px]";
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className={`tnum font-display font-bold text-ink ${classes}`}>
        {fmtJD(price)}
      </span>
      {oldPrice ? (
        <span className="tnum text-[12px] text-slate-ink line-through">
          {fmtJD(oldPrice)}
        </span>
      ) : null}
    </span>
  );
}

/* ---------------- quantity stepper ---------------- */
export function QtyStepper({
  qty,
  onChange,
  compact = false,
}: {
  qty: number;
  onChange: (next: number) => void;
  compact?: boolean;
}) {
  const base = compact ? "h-7 w-7" : "h-9 w-9";
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-white">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, qty - 1))}
        className={`${base} flex items-center justify-center rounded-full text-ink transition hover:bg-warm`}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        className={`tnum min-w-7 text-center font-display font-semibold ${compact ? "text-[12px]" : "text-[13px]"}`}
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(99, qty + 1))}
        className={`${base} flex items-center justify-center rounded-full text-ink transition hover:bg-warm`}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ---------------- wishlist toggle ---------------- */
export function WishButton({
  id,
  className = "",
  size = 16,
}: {
  id: string;
  className?: string;
  size?: number;
}) {
  const { isWished, toggleWishlist } = useShop();
  const active = isWished(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(id);
      }}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`flex items-center justify-center rounded-full border border-line bg-white/90 text-ink backdrop-blur transition hover:border-coral hover:text-coral ${
        active ? "border-coral text-coral" : ""
      } ${className}`}
    >
      <Heart
        width={size}
        height={size}
        fill={active ? "currentColor" : "none"}
        strokeWidth={1.8}
      />
    </button>
  );
}

/* ---------------- badges ---------------- */
export function TagBadge({ tag }: { tag: string }) {
  const map: Record<string, { label: string; bg: string; fg: string }> = {
    sale: { label: "On Sale", bg: "#FF795B", fg: "#FFFFFF" },
    new: { label: "New", bg: "#485BFF", fg: "#FFFFFF" },
    best: { label: "Best Seller", bg: "#E8E5FF", fg: "#2C3BD6" },
  };
  const entry = map[tag] ?? map.best;
  return (
    <span
      className="label rounded-full px-2.5 py-1"
      style={{ background: entry.bg, color: entry.fg }}
    >
      {entry.label}
    </span>
  );
}

/* ---------------- product card ---------------- */
export function ProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen?: (id: string) => void;
}) {
  const { addToCart, openProduct } = useShop();
  const open = onOpen ?? openProduct;

  return (
    <article className="group flex h-full flex-col rounded-[18px] border border-line bg-white transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_28px_60px_-38px_rgba(20,27,52,0.85)]">
      <div className="relative overflow-hidden rounded-t-[18px]">
        <div className="aspect-[4/3] w-full overflow-hidden bg-warm">
          <SmartImage
            src={product.image}
            alt={product.name}
            label={product.brand}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        </div>
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.tags.slice(0, 1).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <WishButton id={product.id} className="absolute right-3 top-3 h-8 w-8" />
        <button
          type="button"
          onClick={() => open(product.id)}
          className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-white/95 py-2 text-[12px] font-semibold text-ink opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <p className="label text-slate-ink">{product.brand}</p>
          <p className="label tnum text-slate-ink">{product.category}</p>
        </div>
        <h3
          className="cursor-pointer font-display text-[15px] font-medium leading-snug text-ink transition-colors hover:text-blue"
          onClick={() => open(product.id)}
        >
          {product.name}
        </h3>
        <Stars rating={product.rating} reviews={product.reviews} />
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Price price={product.price} oldPrice={product.oldPrice} />
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="btn btn-primary rounded-full px-3.5 py-2 text-[12px]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
