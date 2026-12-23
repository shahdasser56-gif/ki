"use client";

import { assetUrl } from "@/lib/deployment";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  PackageCheck,
  RefreshCcw,
  Truck,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HouseMap, HERO_HOTSPOTS, HERO_ZONES } from "@/components/HouseMap";
import { ProductCard, Reveal, SmartImage } from "@/components/ui";
import { useShop } from "@/components/Providers";
import { PRODUCTS, ROOMS, countInRoom, type Product } from "@/data/catalog";

const TABS = [
  { id: "all", label: "All Products" },
  { id: "best", label: "Best Sellers" },
  { id: "new", label: "New Arrivals" },
  { id: "sale", label: "On Sale" },
] as const;

const BENEFITS = [
  {
    icon: Truck,
    title: "Fast Delivery",
    note: "Same-day in Amman, 2–3 days across Jordan. Free over 150 JD.",
  },
  {
    icon: BadgeCheck,
    title: "Secure Payments",
    note: "Verified checkout, cash on delivery and instalments on selected banks.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    note: "14-day returns, no questions asked. We collect from your door.",
  },
  {
    icon: PackageCheck,
    title: "Product Warranty",
    note: "Two years on every device, serviced at our Amman workshop.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { openProduct } = useShop();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");

  const featured = useMemo<Product[]>(() => {
    const base = PRODUCTS.filter((p) =>
      tab === "all" ? true : p.tags.includes(tab as Product["tags"][number]),
    );
    return base;
  }, [tab]);

  return (
    <div className="min-h-screen bg-warm">
      <Header />
      <main>
        {/* ---------------- HERO ---------------- */}
        <section className="relative overflow-hidden border-b border-line">
          <div className="pointer-events-none absolute inset-0 grain opacity-60" />
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 pb-16 pt-14 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pb-24 lg:pt-20">
            <div className="relative z-10 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-blue" />
                <p className="label text-blue">Welcome to TECHVERSE</p>
              </div>

              <h1 className="mt-7 font-display text-[clamp(2.55rem,4.2vw,3.7rem)] font-bold leading-[1.02] tracking-[-0.025em] text-ink">
                Explore Your Home.
                <br />
                Discover{" "}
                <span className="relative inline-block text-blue">
                  Your Tech.
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    height="10"
                    viewBox="0 0 220 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7.5C42 2.5 122 1.5 218 5.5"
                      stroke="#485BFF"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.35"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-8 max-w-[440px] text-[16px] leading-[1.7] text-slate-ink">
                From your morning coffee to your midnight gaming sessions, discover
                smarter technology for every corner of your home.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/room/home-office"
                  className="btn btn-primary rounded-full px-7 py-4 text-[14px]"
                >
                  Explore the House
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#trending"
                  className="btn btn-ghost rounded-full px-7 py-4 text-[14px]"
                >
                  Shop All Products
                </Link>
              </div>

              <dl className="mt-12 grid max-w-[430px] grid-cols-3 gap-6 border-t border-line pt-7">
                {[
                  { k: "Rooms mapped", v: "06" },
                  { k: "Devices curated", v: String(PRODUCTS.length) },
                  { k: "Avg. rating", v: "4.7" },
                ].map((stat) => (
                  <div key={stat.k}>
                    <dt className="label text-slate-ink">{stat.k}</dt>
                    <dd className="tnum mt-2 font-display text-[26px] font-bold leading-none text-ink">
                      {stat.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* house — bleeds past the right edge */}
            <div className="relative lg:col-span-6">
              <div className="relative lg:-mr-24 xl:-mr-32">
                <div className="house-float">
                  <HouseMap
                    image={assetUrl("/images/house-arena.webp")}
                    zones={HERO_ZONES}
                    hotspots={HERO_HOTSPOTS}
                    onZoneClick={(slug) => router.push(`/room/${slug}`)}
                    onHotspotClick={(id) => openProduct(id)}
                    className="aspect-[3/2] w-full"
                  />
                </div>
                <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue" />
                  <p className="label text-ink-soft">
                    Tap a room to shop it · Tap + for a product preview
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SHOP BY ROOM ---------------- */}
        <section id="rooms" className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-blue" />
                  <p className="label text-blue">Shop by room</p>
                </div>
                <h2 className="mt-5 max-w-[620px] font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
                  Every Room, A Smarter Experience.
                </h2>
              </div>
              <p className="max-w-[330px] text-[14px] leading-relaxed text-slate-ink">
                Six rooms, each with its own palette and its own set of problems to
                solve. Start where you spend your time.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {ROOMS.map((room, i) => {
              const spans = [
                "lg:col-span-7 h-[380px] lg:h-[430px]",
                "lg:col-span-5 h-[380px] lg:h-[430px]",
                "lg:col-span-4 h-[330px] lg:h-[360px]",
                "lg:col-span-4 h-[330px] lg:h-[360px]",
                "lg:col-span-4 h-[330px] lg:h-[360px]",
                "lg:col-span-12 h-[300px] lg:h-[280px]",
              ];
              return (
                <Reveal key={room.slug} delay={i * 60} className={spans[i]}>
                  <Link
                    href={`/room/${room.slug}`}
                    className="group relative flex h-full overflow-hidden rounded-[22px] border border-line transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_36px_70px_-42px_rgba(20,27,52,0.85)]"
                    style={{ background: room.tint }}
                  >
                    <div className="relative z-10 flex w-full flex-col justify-between p-7">
                      <div className="flex items-start justify-between">
                        <div>
                          <p
                            className="label tnum"
                            style={{ color: room.ink }}
                          >
                            {room.index}
                          </p>
                          <h3 className="mt-3 font-display text-[24px] font-bold leading-tight text-ink lg:text-[28px]">
                            {room.name}
                          </h3>
                          <p className="mt-1.5 text-[13px] text-ink-soft/80">
                            {room.tagline}
                          </p>
                        </div>
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink transition duration-300 group-hover:rotate-45 group-hover:border-blue group-hover:bg-blue group-hover:text-white"
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="h-4.5 w-4.5" />
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="label tnum rounded-full bg-white/70 px-3 py-1.5 text-ink">
                          {String(countInRoom(room.slug)).padStart(2, "0")} products
                        </span>
                        <span className="label text-ink-soft/70">Explore room</span>
                      </div>
                    </div>

                    <SmartImage
                      src={room.image}
                      alt={`${room.name} miniature room model`}
                      label={room.name}
                      className={`absolute bottom-0 right-0 h-[78%] w-[58%] object-contain object-bottom mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.05] ${
                        i === 5 ? "lg:h-[120%] lg:w-[42%]" : ""
                      }`}
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ---------------- TRENDING ---------------- */}
        <section id="trending" className="border-y border-line bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
            <Reveal>
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-10 bg-blue" />
                    <p className="label text-blue">Trending technology</p>
                  </div>
                  <h2 className="mt-5 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
                    Tech Everyone Loves.
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`rounded-full border px-5 py-2.5 text-[12px] font-semibold transition ${
                        tab === t.id
                          ? "border-ink bg-ink text-white"
                          : "border-line text-ink-soft hover:border-ink"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product, i) => (
                <Reveal key={product.id} delay={(i % 4) * 70}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>

            {featured.length === 0 ? (
              <p className="mt-12 text-center text-[14px] text-slate-ink">
                Nothing in this collection right now — try another filter.
              </p>
            ) : null}

            <div className="mt-12 flex justify-center">
              <Link
                href="/room/home-office"
                className="btn btn-ghost rounded-full px-7 py-3.5 text-[13px]"
              >
                Browse the full catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ---------------- BUILD BANNER ---------------- */}
        <section id="offers" className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-[linear-gradient(115deg,#E8E5FF_0%,#E1F3FF_48%,#F8F9FC_100%)]">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
                <div className="p-9 lg:p-14">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-10 bg-blue" />
                    <p className="label text-blue-dark">Build your smart home</p>
                  </div>
                  <h2 className="mt-6 font-display text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.06] tracking-[-0.02em] text-ink">
                    Make Every Corner Smarter.
                  </h2>
                  <p className="mt-5 max-w-[420px] text-[15px] leading-[1.75] text-ink-soft">
                    Choose your room, set your budget and discover the perfect
                    technology for your lifestyle.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="/room/home-office"
                      className="btn btn-primary rounded-full px-7 py-4 text-[14px]"
                    >
                      Start Building
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2.5">
                      <span className="label tnum text-ink">From 39 JD</span>
                      <span className="h-3 w-px bg-ink/15" />
                      <span className="label text-ink-soft">Up to 12 months</span>
                    </div>
                  </div>
                </div>

                <div className="relative h-[320px] lg:h-[430px]">
                  <SmartImage
                    src={assetUrl("/images/house-arena.webp")}
                    alt="TECHVERSE smart home model"
                    label="TECHVERSE"
                    className="absolute inset-0 h-full w-full object-contain object-bottom mix-blend-multiply lg:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F8F9FC] to-transparent" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------------- WHY ---------------- */}
        <section className="border-t border-line bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-blue" />
                <p className="label text-blue">Why TECHVERSE</p>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((benefit, i) => (
                <Reveal key={benefit.title} delay={i * 80}>
                  <div className="border-t border-line pt-7">
                    <div className="flex items-center justify-between">
                      <benefit.icon className="h-6 w-6 text-blue" strokeWidth={1.5} />
                      <span className="label tnum text-slate-ink">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[18px] font-semibold text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-slate-ink">
                      {benefit.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
