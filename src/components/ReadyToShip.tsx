
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type ReadyToShipProduct = {
  id: number;
  name: string;
  productName: string;
  subtitle: string;
  tagline: string;
  collection: string;
  length: string;
  color: string;
  bun: string;
  image: string;
  hoverImage: string;
  price: number;
  quantity: number;
  productUrl: string;
};

type ReadyToShipData = {
  products: ReadyToShipProduct[];
  shipping: {
    shippingTime: string;
    shippingDays: number;
  };
  urls: {
    readyToShip: string;
  };
};

export default function ReadyToShip() {
  const [products, setProducts] = useState<ReadyToShipProduct[]>([]);
  const [shippingTime, setShippingTime] = useState(
    "Ships within 2 business days"
  );
  const [readyToShipUrl, setReadyToShipUrl] = useState(
    "/ready-to-ship"
  );
  const [loading, setLoading] = useState(true);

  // Fetch centralized inventory data
  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await fetch(
          "/data/ready-to-ship-data.json"
        );

        if (!response.ok) {
          throw new Error("Failed to load ready-to-ship inventory");
        }

        const data: ReadyToShipData = await response.json();

        setProducts(data.products);
        setShippingTime(data.shipping.shippingTime);
        setReadyToShipUrl(data.urls.readyToShip);
      } catch (error) {
        console.error("Error loading ready-to-ship products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  if (loading) {
    return (
      <section className="w-full bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1500px] text-center">
          <p className="text-sm font-semibold text-black/50">
            Loading available ponytails...
          </p>
        </div>
      </section>
    );
  }

  // Only display products currently in stock
  const availableProducts = products.filter(
    (product) => product.quantity > 0
  );

  if (availableProducts.length === 0) {
    return null;
  }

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
          {availableProducts.map((product) => (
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
                href={product.productUrl}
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
                  {shippingTime}
                </p>

                {/* Price */}
                <p className="mt-3 text-[17px] font-bold text-black">
                  ${product.price.toFixed(2)}
                </p>

                {/* CTA */}
                <Link
                  href={product.productUrl}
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
            href={readyToShipUrl}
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
