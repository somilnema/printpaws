import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";
import type { BundleContent } from "@/lib/everyday-content";

type TrackOrderCopy = Pick<BundleContent, "trackOrderTitle" | "trackOrderDescription" | "trackOrderButton">;

/**
 * Gift Bundle step 1: for customers who already ordered. The button opens the shop's order tracking page.
 * It sits where the other product pages check a PIN code; that check estimates a new delivery, this one finds an order.
 */
export function TrackOrderCard({ copy }: { copy: TrackOrderCopy }) {
  return (
    <section
      aria-labelledby="track-order-card-title"
      className="mt-4 rounded-2xl border-[1.5px] border-[#A87B62]/40 bg-[var(--card-surface,#FFFFFF)] p-4"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A87B62] text-white" aria-hidden>
          <PackageSearch size={18} strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <h3 id="track-order-card-title" className="font-inter! text-[14px] font-black! leading-tight text-[#1a1a1b]">
            {copy.trackOrderTitle}
          </h3>
          {copy.trackOrderDescription ? (
            <p className="mt-0.5 text-[12px] font-medium leading-snug text-gray-500">{copy.trackOrderDescription}</p>
          ) : null}
        </div>
      </div>
      <Link
        href="/track-order"
        className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#A87B62] bg-white px-4 text-sm font-bold text-[#8C5A3F] transition-colors hover:bg-[#FAF4EC]"
      >
        {copy.trackOrderButton} <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
      </Link>
    </section>
  );
}
