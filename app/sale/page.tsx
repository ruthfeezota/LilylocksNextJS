
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const availablePonytails = [
  {
    id: 1,
    quantity: 2,
    name: 'Elite™ 18" Ponytail',
    price: 179.99,
    color: "Black",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
  {
    id: 2,
    quantity: 3,
    name: 'Elite™ 18" Ponytail',
    price: 179.99,
    color: "Medium Brown",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
  {
    id: 3,
    quantity: 3,
    name: 'Varsity™ 14" Ponytail',
    price: 149.99,
    color: "Medium Brown",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
  {
    id: 4,
    quantity: 3,
    name: 'Elite™ 18" Ponytail',
    price: 179.99,
    color: "Honey Brown",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
  {
    id: 5,
    quantity: 3,
    name: 'Varsity™ 14" Ponytail',
    price: 149.99,
    color: "Honey Brown",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
  {
    id: 6,
    quantity: 2,
    name: 'Elite™ 18" Ponytail',
    price: 179.99,
    color: "Honey Blonde",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
  {
    id: 7,
    quantity: 2,
    name: 'Varsity™ 14" Ponytail',
    price: 149.99,
    color: "Honey Blonde",
    bun: "Medium Bun",
    image: "/sales/Lilylockssales.png",
  },
];

const totalAvailable = availablePonytails.reduce(
  (total, item) => total + item.quantity,
  0
);

const salePrice = (price: number) => (price * 0.9).toFixed(2);

const saleCollectionUrl =
  "https://shop.lilylocks.com/collections/ready-to-ship";

export default function PonytailsUnderTheTreePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-[#171717]">

      {/* HERO + AVAILABLE INVENTORY */}
      <section id="shop-sale" className="bg-white">

        {/* FULL-WIDTH HERO */}
        <div className="relative mb-12 flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-[#fff0f7] text-center md:min-h-[600px]">

          <Image
            src="/sales/PonytailUnderTreeLilylocks.jpg"
            alt="LilyLocks Ponytails Under the Tree holiday collection"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 px-5 py-16 md:px-12">

            <h1 className="heading-font text-3xl font-black uppercase leading-[0.95] text-white md:text-5xl lg:text-8xl">
              Ponytails
              <span className="block text-[#ff0a8a]">
                Under the Tree
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-white md:text-lg">
              Your next competition look is ready to ship.
              Shop select LilyLocks ponytails and enjoy 10% off
              available styles.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

              <span className="bg-[#E8FF00] px-5 py-3 text-sm font-black uppercase tracking-widest text-black">
                10% OFF
              </span>

              <span className="text-sm font-bold uppercase tracking-wider text-white">
                Order by December 20
              </span>

            </div>

            <Link
              href="#available-inventory"
              className="mt-8 inline-flex items-center gap-3 bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition hover:bg-[#E8FF00]"
            >
              Shop Available Ponytails
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>

        {/* INVENTORY */}
        <div className="mx-auto max-w-7xl px-5 pb-16 md:px-8">

          {/* INVENTORY HEADER */}
          <div
            id="available-inventory"
            className="mb-8 flex scroll-mt-8 flex-col justify-between gap-3 border-b border-gray-200 pb-5 sm:flex-row sm:items-end"
          >
            <div>

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff0a8a]">
                The Holiday Collection
              </p>

              <h2 className="heading-font mt-2 text-3xl font-black uppercase md:text-4xl">
                Available Now
              </h2>

            </div>

            <p className="text-sm font-semibold text-gray-500">
              {totalAvailable} ponytails available · 7 styles
            </p>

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
                    10% OFF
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

                  {/* PRICING */}
                  <div className="mt-5 border-t border-gray-100 pt-4">

                    <div className="flex flex-wrap items-center gap-2">

                      <span className="text-2xl font-black text-[#ff0a8a]">
                        ${salePrice(item.price)}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        ${item.price.toFixed(2)}
                      </span>

                      <span className="bg-[#E8FF00] px-2 py-1 text-[10px] font-black uppercase text-black">
                        Save 10%
                      </span>

                    </div>

                    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                      Ready to Ship
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.quantity} units remaining
                    </p>

                  </div>

                  {/* BUY NOW */}
                  <Link
                    href={saleCollectionUrl}
                    className="mt-5 flex w-full items-center justify-center gap-2 bg-[#ff0a8a] px-5 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-black"
                  >
                    Buy Now
                   
                  </Link>

                </div>

              </article>

            ))}

          </div>

          {/* INVENTORY CTA */}
          <div className="mt-12 text-center">

           

            <Link
              href="/ponytails"
              className="mt-6 inline-flex items-center gap-3 bg-[#ff0a8a] px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-black"
            >
              Shop ponytails
             
            </Link>

          </div>

        </div>
      </section>

      {/* HOLIDAY PROMOTION */}
      <section className="bg-[#ff0a8a] px-6 py-16 text-center text-white">

        <div className="mx-auto max-w-4xl">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">
            A Little Holiday Magic
          </p>

          <h2 className="heading-font mt-4 text-4xl font-black uppercase md:text-6xl">
            10% Off Select Styles
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            Shop select ready-to-ship Varsity™ and Elite™ ponytails.
            These styles are already made, so you can skip the
            custom production wait.
          </p>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em]">
            Available while supplies last
          </p>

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
              Is Waiting
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-600">
            Shop the available LilyLocks ponytails before your
            favorite style sells out.
          </p>

          <Link
            href="#available-inventory"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#E8FF00] px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition hover:bg-[#ff0a8a] hover:text-white"
          >
            Shop The Sale
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}
