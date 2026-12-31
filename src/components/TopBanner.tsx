
import Link from "next/link";

export default function TopBanner() {
  return (
    <div className="w-full bg-[#ff0a8a] px-4 py-2.5">
      <Link
        href="/ready-to-ship"
        className="heading-font flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[10px] uppercase tracking-wide text-white transition hover:text-[#E8FF00] md:text-sm"
      >
        <span className="font-black">Ready-to-Ship Ponytails</span>

        <span className="text-[#E8FF00]">•</span>

        <span>In Stock & Ready to Go</span>

        <span className="text-[#E8FF00]">•</span>

        <span>
          Ships Within <strong className="text-[#E8FF00]">2 Business Days</strong>
        </span>

        <span className="text-[#E8FF00]">→</span>
      </Link>
    </div>
  );
}
