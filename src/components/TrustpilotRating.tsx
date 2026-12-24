import { Star } from "lucide-react";

/** Trustpilot-style boxes: full, half (grey right half) and empty stars for a 0–5 rating in halves. */
function RatingStars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = Math.max(0, 5 - full - (half ? 1 : 0));
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="flex items-center gap-[2px]">
      {[...Array(full)].map((_, i) => (
        <div key={`full-${i}`} className="bg-[#00b67a] w-[22px] h-[22px] flex items-center justify-center">
          <Star size={13} className="fill-white text-white" />
        </div>
      ))}
      {half ? (
        <div className="bg-[#00b67a] w-[22px] h-[22px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[#DCDCDC]"></div>
          <Star size={13} className="fill-white text-white relative z-10" />
        </div>
      ) : null}
      {[...Array(empty)].map((_, i) => (
        <div key={`empty-${i}`} className="bg-[#DCDCDC] w-[22px] h-[22px] flex items-center justify-center">
          <Star size={13} className="fill-white text-white" />
        </div>
      ))}
    </div>
  );
}

/**
 * Stars and "Trustpilot" on one row, shared by the home page and the product pages.
 * The rating and its label are edited once, in Admin → Landing & home → Page text → Home page.
 */
export function TrustpilotRating({
  rating,
  label,
  className = "flex items-center justify-center gap-2 mt-1",
}: {
  rating: number;
  label: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <RatingStars rating={rating} />
      {label ? (
        <div className="flex items-center gap-1 ml-1">
          <Star size={18} className="fill-[#00b67a] text-[#00b67a]" />
          <span className="font-bold text-[#1a1a1b] text-[15px] tracking-tight">{label}</span>
        </div>
      ) : null}
    </div>
  );
}
