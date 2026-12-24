"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const CAROUSEL_ROW =
  "flex snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:scroll-px-6 md:px-6";

/** Where a swipe row can stop: at the start of each card, and at the end of the row for the last cards on wide screens. */
function rowStops(row: HTMLElement) {
  const cards = Array.from(row.children) as HTMLElement[];
  const end = row.scrollWidth - row.clientWidth;
  const starts = cards.map((card) => Math.min(card.offsetLeft - cards[0].offsetLeft, end));
  return starts.filter((left, i) => i === 0 || left > starts[i - 1] + 1);
}

/** Which stop a swipe row is on, and how many it has: one dot per stop, so every dot moves the row. */
export function useCarouselIndex(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [stops, setStops] = useState(count);

  const onScroll = useCallback(() => {
    const row = ref.current;
    if (!row) return;
    const lefts = rowStops(row);
    const distance = lefts.map((left) => Math.abs(left - row.scrollLeft));
    setStops(lefts.length);
    setIndex(Math.max(0, distance.indexOf(Math.min(...distance))));
  }, []);

  // Wide screens show several cards at once, so they need fewer dots than phones.
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const observer = new ResizeObserver(onScroll);
    observer.observe(row);
    return () => observer.disconnect();
  }, [count, onScroll]);

  const goTo = (target: number) => {
    const row = ref.current;
    if (row) row.scrollTo({ left: rowStops(row)[target] ?? 0, behavior: "smooth" });
  };

  return { ref, index, stops, onScroll, goTo };
}

export function CarouselDots({
  count,
  index,
  label,
  onSelect,
}: {
  count: number;
  index: number;
  label: string;
  onSelect: (index: number) => void;
}) {
  if (count < 2) return null;
  return (
    <div className="mt-3 flex justify-center">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`${label} ${i + 1}`}
          aria-current={i === index}
          onClick={() => onSelect(i)}
          className="p-1.5"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-5 bg-terracotta" : "w-1.5 bg-cocoa/20"}`}
          />
        </button>
      ))}
    </div>
  );
}
