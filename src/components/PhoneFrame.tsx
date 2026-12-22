import type { ReactNode } from "react";

function StatusBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-ink">
      <span className="tnum font-display text-[13px] font-semibold">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={i * 4.4}
              y={8 - i * 2.4}
              width="3"
              height={3 + i * 2.4}
              rx="1"
              fill="#141B34"
            />
          ))}
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" aria-hidden="true">
          <path
            d="M1 4.2C3 2.2 5.2 1.3 7.5 1.3S12 2.2 14 4.2M3.6 6.7c1.1-1.1 2.4-1.7 3.9-1.7s2.8.6 3.9 1.7M6.2 9.1c.4-.4.8-.6 1.3-.6s.9.2 1.3.6"
            stroke="#141B34"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true">
          <rect
            x="0.5"
            y="0.5"
            width="20"
            height="11"
            rx="3"
            stroke="#141B34"
            strokeOpacity="0.4"
            fill="none"
          />
          <rect x="2" y="2" width="15" height="8" rx="2" fill="#141B34" />
          <path d="M22.5 4v4c1-.4 1.6-1.1 1.6-2s-.6-1.6-1.6-2Z" fill="#141B34" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

export function PhoneFrame({
  children,
  footer,
  overlay,
  caption = "Mobile application — 393 × 852",
}: {
  children: ReactNode;
  footer?: ReactNode;
  overlay?: ReactNode;
  caption?: string;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center gap-7 bg-[linear-gradient(150deg,#F8F9FC_0%,#E8E5FF_55%,#E1F3FF_100%)] px-4 py-10">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-ink/20" />
        <p className="label text-ink/70">{caption}</p>
        <span className="h-px w-8 bg-ink/20" />
      </div>

      <div className="relative w-full max-w-[393px]">
        <div className="relative h-[852px] w-full overflow-hidden rounded-[46px] border-[10px] border-[#141B34] bg-white shadow-[0_70px_130px_-55px_rgba(20,27,52,0.9)]">
          <div className="absolute left-1/2 top-2 z-40 h-[26px] w-[112px] -translate-x-1/2 rounded-full bg-[#141B34]" />
          <div className="flex h-full flex-col">
            <StatusBar />
            <div className="device-scroll flex-1 overflow-y-auto overscroll-contain">{children}</div>
            {footer}
          </div>
          {overlay}
        </div>
      </div>
    </div>
  );
}
