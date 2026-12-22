import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { TrackOrderPanel } from "@/components/TrackOrderPanel";

export const metadata: Metadata = {
  title: "Track order | Peternity",
  description: "Track your Peternity order with the phone number from your order.",
};

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen bg-[#fcf8f5]">
      <Navbar />
      <main className="px-4 py-8 md:py-14">
        <TrackOrderPanel asPage />
      </main>
    </div>
  );
}
