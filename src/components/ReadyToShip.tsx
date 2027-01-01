"use client";

import Image from "next/image";
import Link from "next/link";

const readyToShipProducts = [
  {
    id: 1,
    name: "Elite™",
    subtitle: '18” Big Hair Ponytail',
    tagline: "Jet Black · Medium Bun",
    image: "/ponytails/DarkBrown18inlilylocks.png",
    hoverImage: "/color-match/jet_black.png",
    price: "$179.99",
    quantity: 2,
    href: "https://lilylocksshop.square.site/product/the-elite-18-cheerleading-ponytail/RAIO6CKL5LJH6KLWT7EZ5B6A?cs=true&cst=custom",
  },
  {
    id: 2,
    name: "Varsity™",
    subtitle: '14” Mid-Level Ponytail',
    tagline: "Medium Brown · Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
    hoverImage: "/color-match/medium_brown.png",
    price: "$149.99",
    quantity: 1,
    href: "https://lilylocksshop.square.site/product/the-varsity-14-cheerleading-ponytail/MZRC36EPWI6K7JWTHFHFIMNY?cs=true&cst=custom",
  },
  {
    id: 3,
    name: "Varsity™",
    subtitle: '14” Mid-Level Ponytail',
    tagline: "Honey Brown · Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
    hoverImage: "/color-match/honey_brown.png",
    price: "$149.99",
    quantity: 1,
    href: "https://lilylocksshop.square.site/product/the-varsity-14-cheerleading-ponytail/MZRC36EPWI6K7JWTHFHFIMNY?cs=true&cst=custom",
  },
  {
    id: 4,
    name: "Varsity™",
    subtitle: '14” Mid-Level Ponytail',
    tagline: "Honey Blonde · Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
    hoverImage: "/color-match/honey_blonde.png",
    price: "$149.99",
    quantity: 1,
    href: "https://lilylocksshop.square.site/product/the-varsity-14-cheerleading-ponytail/MZRC36EPWI6K7JWTHFHFIMNY?cs=true&cst=custom",
  },
  {
    id: 5,
    name: "Varsity™",
    subtitle: '14” Mid-Level Ponytail',
    tagline: "Black · Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
    hoverImage: "/color-match/jet_black.png",
    price: "$149.99",
    quantity: 1,
    href: "https://lilylocksshop.square.site/product/the-varsity-14-cheerleading-ponytail/MZRC36EPWI6K7JWTHFHFIMNY?cs=true&cst=custom",
  },
  {
    id: 6,
    name: "Elite™",
    subtitle: '18” Big Hair Ponytail',
    tagline: "Medium Brown · Medium Bun",
    image: "/ponytails/DarkBrown18inlilylocks.png",
    hoverImage: "/color-match/medium_brown.png",
    price: "$179.99",
    quantity: 2,
    href: "https://lilylocksshop.square.site/product/the-elite-18-cheerleading-ponytail/RAIO6CKL5LJH6KLWT7EZ5B6A?cs=true&cst=custom",
  },
  {
    id: 7,
    name: "Varsity™",
    subtitle: '14” Mid-Level Ponytail',
    tagline: "Medium Brown · Medium Bun",
    image: "/ponytails/14in_lilylocks_ponytail.png",
    hoverImage: "/color-match/medium_brown.png",
    price: "$149.99",
    quantity: 1,
    href: "https://lilylocksshop.square.site/product/the-varsity-14-cheerleading-ponytail/MZRC36EPWI6K7JWTHFHFIMNY?cs=true&cst=custom",
  },
  {
    id: 8,
    name: "Elite™",
    subtitle: '18” Big Hair Ponytail',
    tagline: "Dark Brown · Large Bun",
    image: "/ponytails/DarkBrown18inlilylocks.png",
    hoverImage: "/color-match/dark_brown.png",
    price: "$179.99",
    quantity: 2,
    href: "https://lilylocksshop.square.site/product/the-elite-18-cheerleading-ponytail/RAIO6CKL5LJH6KLWT7EZ5B6A?cs=true&cst=custom",
  },
];

export default function ReadyToShip() {
  return (
    <section className="w-full overflow-hidden bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="mx-auto w-full max-w-[1500px]">

        {/* Heading */}
        <div className="mb-7 text-center sm:mb-8">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="text-sm font-black text-[#ff0a8a] sm:text-base">
              ✦
            </span>

            <h2 className="font-holtwood text-3xl uppercase tracking-wide text-black sm:text-4xl md:text-5xl">
              Ready to Ship
            </h2>

            <span className="text-sm font-black text-[#ff0a8a] sm:text-base">
              ✦
            </span>
          </div>

          <p className="mt-2 text-lg text-black/70">
            Your next competition look, without the wait.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {readyToShipProducts.map((product) => (
            <div
              key={product.id}
              className="
                group
                flex
                flex-col
                overflow-hidden
                rounded-[22px]
                border
                border-black/10
                bg-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              {/* Product Image with Hover Effect */}
              <Link
                href={product.href}
                className="
                  group/image
                  relative
                  block
                  aspect-[1/0.95]
                  overflow-hidden
                  bg-white
                "
              >
                {/* Main Product Image */}
                <Image
                  src={product.image}
                  alt={`LilyLocks ${product.name} ${product.subtitle}`}
                  fill
                  sizes="
                    (max-width: 640px) 100vw,
                    (max-width: 1024px) 50vw,
                    25vw
                  "
                  className="
                    object-contain
                    p-3
                    transition-opacity
                    duration-500
                    group-hover/image:opacity-0
                  "
                />

                {/* Hover Color Detail Image */}
                <Image
                  src={product.hoverImage}
                  alt={`${product.tagline} color detail`}
                  fill
                  sizes="
                    (max-width: 640px) 100vw,
                    (max-width: 1024px) 50vw,
                    25vw
                  "
                  className="
                    object-contain
                    p-3
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover/image:opacity-100
                  "
                />
              </Link>

              {/* Product Information */}
              <div className="flex flex-1 flex-col px-5 pb-5 text-center sm:px-6 sm:pb-6">

                {/* Product Name */}
                <h3 className="mt-3 font-holtwood text-[24px] uppercase tracking-wide text-black sm:text-[28px]">
                  {product.name}
                </h3>

                {/* Product Type */}
                <p className="mt-0.5 text-[15px] font-semibold uppercase tracking-wide text-black/70 sm:text-[16px]">
                  {product.subtitle}
                </p>

                {/* Color and Bun */}
                <p className="mt-1 text-[14px] italic leading-snug text-black/60 sm:text-[15px]">
                  {product.tagline}
                </p>

                {/* Availability */}
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-500" />

                  <span className="text-[11px] font-semibold text-green-700">
                    {product.quantity} Available
                  </span>
                </div>

                {/* Shipping */}
                <p className="mt-1 text-[11px] text-black/50">
                  Ships within 2 business days
                </p>

                {/* Price */}
                <p className="mt-3 text-[17px] font-bold text-black">
                  {product.price}
                </p>

                {/* CTA */}
                <Link
                  href={product.href}
                  className="
                    mt-4
                    inline-flex
                    min-h-[48px]
                    w-full
                    items-center
                    justify-center
                    rounded-full
                    bg-[#dfff00]
                    px-5
                    text-[12px]
                    font-bold
                    uppercase
                    tracking-wide
                    text-black
                    transition-colors
                    hover:bg-[#caff00]
                  "
                >
                  Shop Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href="/ready-to-ship"
            className="
              inline-flex
              min-h-[50px]
              items-center
              justify-center
              rounded-full
              bg-[#ff0a8a]
              px-9
              text-sm
              font-bold
              uppercase
              tracking-wide
              text-white
              transition-colors
              hover:bg-[#ff176f]
            "
          >
            Shop All Ready-to-Ship
          </Link>
        </div>

      </div>
    </section>
  );
}