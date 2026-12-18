
import Link from "next/link";

export default function TopBanner() {
  return (
    <div className="w-full bg-[#174B35] px-4 py-2.5">
      <Link
        href="/ready-to-ship"
        className="heading-font flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[10px]  uppercase tracking-wide text-white transition hover:text-[#E8FF00] md:text-sm"
      >
        <span>Ponytails Under the Tree</span>

        <span className="text-[#E8FF00]">•</span>

        <span>10% Off Select Styles</span>

        <span className="text-[#E8FF00]">•</span>

        <span>
          Order by <strong className="text-[#E8FF00]">December 20</strong>
        </span>
      </Link>
    </div>
  );
}
