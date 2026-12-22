import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ROOMS } from "@/data/catalog";
import { NewsletterForm } from "@/components/NewsletterForm";

const SUPPORT = [
  "Shipping & Delivery",
  "Returns & Refunds",
  "Order Tracking",
  "Warranty & Repairs",
  "Contact Support",
];

const ABOUT = ["Our Story", "TECHVERSE Showroom", "Careers", "Press Kit", "Sustainability"];

const SOCIALS = [
  {
    name: "Instagram",
    paths: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: "Facebook",
    paths: (
      <>
        <path d="M14.8 8.4h2.2V5.3h-2.6c-2.3 0-3.9 1.5-3.9 3.9v1.9H8.2v3.1h2.3V21h3.2v-6.8h2.4l.4-3.1h-2.8V9.5c0-.7.3-1.1 1.1-1.1Z" />
      </>
    ),
  },
  {
    name: "X",
    paths: (
      <>
        <path d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5" />
      </>
    ),
  },
  {
    name: "YouTube",
    paths: (
      <>
        <rect x="2.8" y="5.8" width="18.4" height="12.4" rx="4" />
        <path d="M10.4 9.6 15 12l-4.6 2.4V9.6Z" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer id="why" className="border-t border-line bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr] lg:gap-10">
          <div>
            <Logo size={38} />
            <p className="mt-5 max-w-[280px] text-[14px] leading-relaxed text-slate-ink">
              A room-based electronics store built in Amman. We organise technology
              around the way you actually live — one room at a time.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href="#why"
                  aria-label={`TECHVERSE on ${social.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink hover:bg-warm"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {social.paths}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="label text-slate-ink">Shop by room</p>
            <ul className="mt-5 space-y-3">
              {ROOMS.map((room) => (
                <li key={room.slug}>
                  <Link
                    href={`/room/${room.slug}`}
                    className="group inline-flex items-center gap-1.5 text-[14px] text-ink-soft transition-colors hover:text-blue"
                  >
                    {room.name}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-slate-ink">Customer support</p>
            <ul className="mt-5 space-y-3">
              {SUPPORT.map((item) => (
                <li key={item}>
                  <a
                    href="#why"
                    className="text-[14px] text-ink-soft transition-colors hover:text-blue"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-slate-ink">About us</p>
            <ul className="mt-5 space-y-3">
              {ABOUT.map((item) => (
                <li key={item}>
                  <a
                    href="#why"
                    className="text-[14px] text-ink-soft transition-colors hover:text-blue"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-slate-ink">Stay in the loop</p>
            <p className="mt-5 text-[14px] leading-relaxed text-slate-ink">
              New arrivals, room guides and members-only offers. One email a month,
              no noise.
            </p>
            <NewsletterForm />
            <div className="mt-6 rounded-2xl border border-line bg-warm p-4">
              <p className="label text-slate-ink">Showroom</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                14 Rainbow Street, Jabal Amman
                <br />
                Sun–Thu · 10:00 – 21:00
                <br />
                +962 6 200 4400
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-7 text-[12px] text-slate-ink sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TECHVERSE Electronics. All rights reserved.</p>
          <p className="tnum">
            All prices are displayed in Jordanian Dinars (JD) and include sales tax.
          </p>
          <div className="flex items-center gap-5">
            <a href="#why" className="transition hover:text-ink">
              Privacy
            </a>
            <a href="#why" className="transition hover:text-ink">
              Terms
            </a>
            <a href="#why" className="transition hover:text-ink">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
