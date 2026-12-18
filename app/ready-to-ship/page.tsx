
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PackageCheck, Clock3, CheckCircle2 } from "lucide-react";

const availablePonytails = [
  {
    id: 1,
    quantity: 2,
    name: 'Elite™ 18" Ponytail',
    price: 179.99,
    color: "Black",
    bun: "Medium Bun",
    image: "/ponytails/DarkBrown18inlilylocks.png",
  },

  {
    id: 3,
    quantity: 1,
    name: 'Varsity™ 14" Ponytail',
    price: 149.99,
    color: "Medium Brown",
    bun: "Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
  },
  {
    id: 4,
    quantity: 1,
    name: 'Varsity™ 14" Ponytail',
    price: 149.99,
    color: "Dark Blonde",
    bun: "Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
  },


];

const totalAvailable = availablePonytails.reduce(
  (total, item) => total + item.quantity,
  0
);

const readyToShipUrl =
  "https://lilylocksshop.square.site/ready-to-ship";

export default function ReadyToShipPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-[#171717]">

      {/* HERO SECTION */}
      <section className="bg-white">

        <div className="relative mb-12 flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-[#fff0f7] text-center md:min-h-[600px]">

          <Image
            src="/sales/PonytailUnderTreeLilylocks.jpg"
            alt="LilyLocks ready-to-ship ponytails"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 px-5 py-16 md:px-12">

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-white">
              The LilyLocks Ready-to-Ship Collection
            </p>

            <h1 className="heading-font text-3xl font-black uppercase leading-[0.95] text-white md:text-5xl lg:text-8xl">
              Ready When
              <span className="block text-[#ff0a8a]">
                You Are.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-white md:text-lg">
              Your next competition look is ready. Shop our selection
              of handcrafted ponytails that are already made and ready
              to ship. No custom production wait. Just great hair.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

              <span className="inline-flex items-center gap-2 bg-[#E8FF00] px-5 py-3 text-sm font-black uppercase tracking-wider text-black rounded-full">
                <PackageCheck size={18} />
                Ships Within 2 Business Days
              </span>

            </div>

          </div>
        </div>

        {/* INVENTORY SECTION */}
        <div className="mx-auto max-w-7xl px-5 pb-16 md:px-8">

          {/* INVENTORY HEADER */}
          <div
            id="available-inventory"
            className="mb-8 flex scroll-mt-8 flex-col justify-between gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-end"
          >
            <div>

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff0a8a]">
                Shop In-Stock Styles
              </p>

              <h2 className="heading-font mt-2 text-3xl font-black uppercase md:text-4xl">
                Ready to Ship
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-500">
                Already made and available now. Find your perfect
                style and get your order on its way.
              </p>

            </div>

            <p className="text-sm font-semibold text-gray-500">
              {totalAvailable} ponytails available · 7 styles
            </p>

          </div>

          {/* SHIPPING MESSAGE */}
          <div className="mb-10 flex flex-col gap-3 border border-pink-100 bg-[#fff0f7] p-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#ff0a8a]">
                <PackageCheck size={24} />
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-wide">
                  Fast Fulfillment
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  Ready-to-ship orders leave our studio within 2 business days.
                </p>
              </div>
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-[#ff0a8a]">
              No Custom Production Wait
            </span>

          </div>

          {/* PRODUCT GRID */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {availablePonytails.map((item) => (

              <article
                key={item.id}
                className="group flex flex-col overflow-hidden border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* PRODUCT IMAGE */}
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">

                  <Image
                    src={item.image}
                    alt={`LilyLocks ${item.name} in ${item.color}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 bg-[#E8FF00] px-3 py-2 text-xs font-black uppercase tracking-wider text-black">
                    Ready to Ship
                  </span>

                  <span className="absolute bottom-4 right-4 bg-[#ff0a8a] px-3 py-2 text-xs font-black uppercase tracking-wider text-white">
                    {item.quantity} Available
                  </span>

                </div>

                {/* PRODUCT DETAILS */}
                <div className="flex flex-1 flex-col p-5">

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff0a8a]">
                    {item.name.startsWith("Elite")
                      ? "Signature Collection"
                      : "Varsity Collection"}
                  </p>

                  <h3 className="heading-font mt-2 text-xl font-black uppercase text-[#171717]">
                    {item.name}
                  </h3>

                  {/* PRODUCT ATTRIBUTES */}
                  <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">

                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Color
                      </span>

                      <span className="font-semibold text-gray-900">
                        {item.color}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Bun Size
                      </span>

                      <span className="font-semibold text-gray-900">
                        {item.bun}
                      </span>
                    </div>

                  </div>

                  {/* REGULAR PRICING */}
                  <div className="mt-5 border-t border-gray-100 pt-4">

                    <span className="text-2xl font-black text-[#ff0a8a]">
                      ${item.price.toFixed(2)}
                    </span>

                    <div className="mt-3 flex items-center gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-green-600"
                      />

                      <span className="text-xs font-bold uppercase tracking-wider text-green-700">
                        In Stock
                      </span>
                    </div>

                    <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <Clock3 size={14} />
                      Ships within 2 business days
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.quantity} units available
                    </p>

                  </div>

                  {/* SHOP BUTTON */}
                  <Link
                    href={readyToShipUrl}
                    className="mt-5 flex w-full items-center justify-center gap-2 bg-[#ff0a8a] px-5 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-black"
                  >
                    Shop This Style
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

          {/* INVENTORY CTA */}
          <div className="mt-12 text-center">

            <p className="text-sm text-gray-500">
              Looking for something different?
            </p>

            <Link
              href="/ponytails"
              className="mt-5 inline-flex items-center gap-3 bg-[#ff0a8a] px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-black"
            >
              Explore All Ponytails
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

      {/* FAST SHIPPING SECTION */}
      <section className="bg-[#ff0a8a] px-6 py-16 text-center text-white">

        <div className="mx-auto max-w-4xl">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">
            Skip the Wait
          </p>

          <h2 className="heading-font mt-4 text-4xl font-black uppercase md:text-6xl">
            No Wait. Just Great Hair.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            Your competition look shouldn't require weeks of waiting.
            Our ready-to-ship collection features pre-made ponytails
            available to order and ship within 2 business days.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">

            <div>
              <PackageCheck
                size={32}
                className="mx-auto mb-3"
              />
              <h3 className="text-sm font-black uppercase tracking-wider">
                Already Made
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Shop ponytails that are already in stock.
              </p>
            </div>

            <div>
              <Clock3
                size={32}
                className="mx-auto mb-3"
              />
              <h3 className="text-sm font-black uppercase tracking-wider">
                Fast Fulfillment
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Orders ship within 2 business days.
              </p>
            </div>

            <div>
              <CheckCircle2
                size={32}
                className="mx-auto mb-3"
              />
              <h3 className="text-sm font-black uppercase tracking-wider">
                Competition Ready
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Get your look ready for the big stage.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="bg-[#fff0f7] px-6 py-20 text-center">

        <div className="mx-auto max-w-3xl">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff0a8a]">
            Made For The Spotlight
          </p>

          <h2 className="heading-font mt-4 text-4xl font-black uppercase text-[#171717] md:text-6xl">
            Big Hair. Big Energy.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-gray-600 md:text-lg">
            At LilyLocks, we believe every athlete deserves to feel
            confident, polished, and competition-ready. From practice
            to the big stage, we're here to help bring your look to life.
          </p>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-6 py-20 text-center">

        <div className="mx-auto max-w-4xl">

          <h2 className="heading-font text-4xl font-black uppercase text-[#171717] md:text-6xl">
            Your Next Look
            <span className="block text-[#ff0a8a]">
              Is Ready.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-600">
            Find your perfect ponytail, place your order, and get
            ready to shine. Your ready-to-ship ponytail can leave
            our studio within 2 business days.
          </p>

          <Link
            href="#available-inventory"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#E8FF00] px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition hover:bg-[#ff0a8a] hover:text-white"
          >
            Shop Ready-to-Ship
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}
