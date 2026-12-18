
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SalesBanner() {
  return (
    <section className="bg-[#143D2B] px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-5xl space-y-5">

        {/* Ponytails Under the Tree */}
        <div className="grid overflow-hidden rounded-sm bg-[#FFF9EF] md:grid-cols-2">
          <div className="relative min-h-[210px] md:min-h-[260px]">
            <Image
              src="/sales/PonytailUnderTreeLilylocks.jpg"
              alt="LilyLocks ready-to-ship ponytails"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <span className="absolute left-4 top-4 bg-[#B52C3A] px-3 py-2 text-xs font-black uppercase tracking-wider text-white shadow-md">
              10% Off
            </span>
          </div>

          <div className="flex flex-col justify-center border-t-4 border-[#B52C3A] px-7 py-8 md:border-l-4 md:border-t-0 md:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B52C3A]">
              Holiday Sale
            </p>

            <h3 className="heading-font mt-3 text-3xl font-black uppercase leading-tight text-[#143D2B] md:text-4xl">
              Ponytails
              <span className="block text-[#B52C3A]">
                Under the Tree
              </span>
            </h3>

            <div className="mt-3 h-1 w-12 bg-[#D9BC83]" />

            <p className="mt-3 text-sm leading-relaxed text-[#5D625B]">
              10% off select Varsity™ & Elite™ ponytails.
              Ready to ship.
            </p>

            <p className="mt-2 text-xs font-semibold text-[#143D2B]">
              Order by December 20
            </p>

            <Link
              href="/ready-to-ship"
              className="mt-6 inline-flex w-fit items-center gap-3 bg-[#B52C3A] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#143D2B] rounded-full"
            >
              Shop the Sale
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Gift Cards */}
        <div className="grid overflow-hidden rounded-sm bg-[#FFF9EF] md:grid-cols-2">

          <div className="order-2 flex flex-col justify-center border-t-4 border-[#D9BC83] px-7 py-8 md:order-1 md:border-r-4 md:border-t-0 md:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B52C3A]">
              Holiday Gifting
            </p>

            <h3 className="heading-font mt-3 text-3xl font-black uppercase leading-tight text-[#143D2B] md:text-4xl">
              The Perfect Gift.
              <span className="block text-[#B52C3A]">
                Her Choice.
              </span>
            </h3>

            <div className="mt-3 h-1 w-12 bg-[#D9BC83]" />

            <p className="mt-3 text-sm leading-relaxed text-[#5D625B]">
              Give her the gift of LilyLocks.
              Digital gift cards available.
            </p>

            <p className="mt-2 text-xs font-semibold text-[#143D2B]">
              Delivered digitally
            </p>

            <Link
              href="https://shop.lilylocks.com/products/gift-card"
              className="mt-6 inline-flex w-fit items-center gap-3 bg-[#143D2B] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#B52C3A] rounded-full"
            >
              Shop Gift Cards
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative order-1 min-h-[210px] md:order-2 md:min-h-[260px]">
            <Image
              src="/sales/GiftCardsLilylocks.jpg"
              alt="LilyLocks digital gift card"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
