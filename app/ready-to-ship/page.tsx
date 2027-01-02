
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import {
  PackageCheck,
  Clock3,
  CheckCircle2,
  SlidersHorizontal,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

/* =========================================
   DATA TYPES
========================================= */

type Ponytail = {
  id: number;
  quantity: number;
  name: string;
  productName: string;
  subtitle: string;
  tagline: string;
  collection: string;
  length: string;
  price: number;
  color: string;
  bun: string;
  image: string;
  hoverImage: string;
  productUrl: string;
};

type PriceOption = {
  label: string;
  min: number;
  max: number | null;
};

type ReadyToShipData = {
  products: Ponytail[];

  shipping: {
    shippingTime: string;
    shippingDays: number;
  };

  urls: {
    readyToShip: string;
  };

  filterOptions: {
    colors: string[];
    collections: string[];
    lengths: string[];
    buns: string[];
    prices: PriceOption[];
  };
};

/* =========================================
   REUSABLE FILTER COMPONENTS
========================================= */

function FilterCheckbox({
  label,
  selected,
  onToggle,
}: {
  label: string;
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-2 text-sm text-gray-700 transition hover:text-[#ff0a8a]">
      <input
        type="checkbox"
        checked={selected.includes(label)}
        onChange={() => onToggle(label)}
        className="h-4 w-4 cursor-pointer accent-[#ff0a8a]"
      />

      <span>{label}</span>
    </label>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details open className="border-b border-gray-200 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold uppercase tracking-wider text-[#171717]">
        {title}

        <ChevronDown size={17} className="text-gray-400" />
      </summary>

      <div className="mt-3">{children}</div>
    </details>
  );
}

/* =========================================
   HELPER FUNCTIONS
========================================= */

const normalizeValue = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, " ");

/* =========================================
   MAIN PAGE
========================================= */

export default function ReadyToShipPage() {
  /* DATA STATES */

  const [inventoryData, setInventoryData] =
    useState<ReadyToShipData | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  /* FILTER STATES */

  const [selectedCollections, setSelectedCollections] =
    useState<string[]>([]);

  const [selectedLengths, setSelectedLengths] =
    useState<string[]>([]);

  const [selectedColors, setSelectedColors] =
    useState<string[]>([]);

  const [selectedBuns, setSelectedBuns] =
    useState<string[]>([]);

  const [selectedPrices, setSelectedPrices] =
    useState<string[]>([]);

  const [sortBy, setSortBy] = useState("featured");

  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false);

  /* =========================================
     FETCH CENTRALIZED JSON DATA
  ========================================= */

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        setLoading(true);
        setLoadError(false);

        const response = await fetch(
          "/data/ready-to-ship-data.json"
        );

        if (!response.ok) {
          throw new Error("Unable to load inventory data.");
        }

        const data: ReadyToShipData = await response.json();

        setInventoryData(data);
      } catch (error) {
        console.error(
          "Error loading Ready-to-Ship inventory:",
          error
        );

        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  /* =========================================
     DATA FROM JSON
  ========================================= */

  const availablePonytails = inventoryData?.products ?? [];

  const filterOptions = inventoryData?.filterOptions;

  const colorOptions = filterOptions?.colors ?? [];

  const collectionOptions = filterOptions?.collections ?? [];

  const lengthOptions = filterOptions?.lengths ?? [];

  const bunOptions = filterOptions?.buns ?? [];

  const priceOptions = filterOptions?.prices ?? [];

  const readyToShipUrl =
    inventoryData?.urls.readyToShip ?? "/ready-to-ship";

  const shippingTime =
    inventoryData?.shipping.shippingTime ??
    "Ships within 2 business days";

  /* =========================================
     TOGGLE FILTER
  ========================================= */

  const toggleFilter = (
    value: string,
    selected: string[],
    setter: (value: string[]) => void
  ) => {
    setter(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  };

  /* =========================================
     CLEAR FILTERS
  ========================================= */

  const clearFilters = () => {
    setSelectedCollections([]);
    setSelectedLengths([]);
    setSelectedColors([]);
    setSelectedBuns([]);
    setSelectedPrices([]);
  };

  /* =========================================
     ACTIVE FILTER COUNT
  ========================================= */

  const activeFilterCount =
    selectedCollections.length +
    selectedLengths.length +
    selectedColors.length +
    selectedBuns.length +
    selectedPrices.length;

  /* =========================================
     PRODUCT FILTERING AND SORTING
  ========================================= */

  const filteredPonytails = useMemo(() => {
    let products = availablePonytails.filter((item) => {
      // Only show products currently in stock
      if (item.quantity <= 0) {
        return false;
      }

      const collectionMatch =
        selectedCollections.length === 0 ||
        selectedCollections.some(
          (value) =>
            normalizeValue(value) ===
            normalizeValue(item.collection)
        );

      const lengthMatch =
        selectedLengths.length === 0 ||
        selectedLengths.some(
          (value) =>
            normalizeValue(value) ===
            normalizeValue(item.length)
        );

      const colorMatch =
        selectedColors.length === 0 ||
        selectedColors.some(
          (value) =>
            normalizeValue(value) ===
            normalizeValue(item.color)
        );

      const bunMatch =
        selectedBuns.length === 0 ||
        selectedBuns.some(
          (value) =>
            normalizeValue(value) ===
            normalizeValue(item.bun)
        );

      const priceMatch =
        selectedPrices.length === 0 ||
        selectedPrices.some((price) => {
          const range = priceOptions.find(
            (option) => option.label === price
          );

          return range
            ? item.price >= range.min &&
                (range.max === null ||
                  item.price <= range.max)
            : false;
        });

      return (
        collectionMatch &&
        lengthMatch &&
        colorMatch &&
        bunMatch &&
        priceMatch
      );
    });

    if (sortBy === "price-low") {
      products = [...products].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sortBy === "price-high") {
      products = [...products].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sortBy === "name") {
      products = [...products].sort(
        (a, b) =>
          a.productName.localeCompare(b.productName)
      );
    }

    return products;
  }, [
    availablePonytails,
    selectedCollections,
    selectedLengths,
    selectedColors,
    selectedBuns,
    selectedPrices,
    priceOptions,
    sortBy,
  ]);

  /* =========================================
     INVENTORY COUNTS
  ========================================= */

  const totalAvailable = filteredPonytails.reduce(
    (total, item) => total + item.quantity,
    0
  );

  /* =========================================
     FILTER SIDEBAR
  ========================================= */

  const FilterSidebar = () => (
    <aside className="w-full shrink-0 lg:w-[245px]">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h3 className="text-sm font-black uppercase tracking-widest">
          Filters
        </h3>

        {activeFilterCount > 0 && (
          <button
            onClick={clearFilters}
            className="text-xs font-bold text-[#ff0a8a] hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Collection */}
      <FilterSection title="Collection">
        {collectionOptions.map((option) => (
          <FilterCheckbox
            key={option}
            label={option}
            selected={selectedCollections}
            onToggle={(value) =>
              toggleFilter(
                value,
                selectedCollections,
                setSelectedCollections
              )
            }
          />
        ))}
      </FilterSection>

      {/* Length */}
      <FilterSection title="Length">
        {lengthOptions.map((option) => (
          <FilterCheckbox
            key={option}
            label={option}
            selected={selectedLengths}
            onToggle={(value) =>
              toggleFilter(
                value,
                selectedLengths,
                setSelectedLengths
              )
            }
          />
        ))}
      </FilterSection>

      {/* Color */}
      <FilterSection title="Color">
        {colorOptions.map((option) => (
          <FilterCheckbox
            key={option}
            label={option}
            selected={selectedColors}
            onToggle={(value) =>
              toggleFilter(
                value,
                selectedColors,
                setSelectedColors
              )
            }
          />
        ))}
      </FilterSection>

      {/* Bun Size */}
      <FilterSection title="Bun Size">
        {bunOptions.map((option) => (
          <FilterCheckbox
            key={option}
            label={option}
            selected={selectedBuns}
            onToggle={(value) =>
              toggleFilter(
                value,
                selectedBuns,
                setSelectedBuns
              )
            }
          />
        ))}
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price">
        {priceOptions.map((option) => (
          <FilterCheckbox
            key={option.label}
            label={option.label}
            selected={selectedPrices}
            onToggle={(value) =>
              toggleFilter(
                value,
                selectedPrices,
                setSelectedPrices
              )
            }
          />
        ))}
      </FilterSection>

      {/* Ready to Ship Notice */}
      <div className="mt-6 bg-[#fff0f7] p-4">
        <div className="flex items-center gap-2 text-[#ff0a8a]">
          <PackageCheck size={19} />

          <span className="text-xs font-black uppercase tracking-wider">
            Ready to Ship
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-gray-600">
          All products in this collection are in stock and ship
          within 2 business days.
        </p>
      </div>
    </aside>
  );

  /* =========================================
     LOADING STATE
  ========================================= */

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <PackageCheck
            size={36}
            className="mx-auto mb-4 text-[#ff0a8a]"
          />

          <p className="text-sm font-semibold text-gray-500">
            Loading available ponytails...
          </p>
        </div>
      </main>
    );
  }

  /* =========================================
     ERROR STATE
  ========================================= */

  if (loadError || !inventoryData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-6">
        <div className="max-w-md text-center">
          <PackageCheck
            size={42}
            className="mx-auto mb-5 text-gray-300"
          />

          <h1 className="text-2xl font-black uppercase">
            Inventory Unavailable
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-gray-500">
            We're having trouble loading our available ponytails.
            Please refresh the page and try again.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#ff0a8a] px-8 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
          >
            Refresh Page
          </button>
        </div>
      </main>
    );
  }

  /* =========================================
     PAGE CONTENT
  ========================================= */

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-[#171717]">

      {/* =====================================
          HERO
      ===================================== */}

      <section className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#fff0f7] text-center md:min-h-[440px]">
        <Image
          src="/hero-cheer5.png"
          alt="LilyLocks ready-to-ship ponytail collection"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 px-5 py-16 md:px-12">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-white">
            The LilyLocks Ready-to-Ship Collection
          </p>

          <h1 className="heading-font text-4xl font-black uppercase leading-tight text-white md:text-6xl lg:text-7xl">
            Ready When

            <span className="block text-[#ff0a8a]">
              You Are.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white md:text-base">
            Shop our selection of handcrafted Elite™ and Varsity™
            ponytails. Already made, in stock, and ready to ship.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#E8FF00] px-5 py-3 text-xs font-black uppercase tracking-wider text-black">
            <PackageCheck size={18} />

            {`Ships Within ${inventoryData.shipping.shippingDays} Business Days`}
          </div>
        </div>
      </section>

      {/* =====================================
          PRODUCT COLLECTION
      ===================================== */}

      <section
        id="available-inventory"
        className="mx-auto max-w-[1500px] px-5 py-12 md:px-8 lg:py-16"
      >
        {/* COLLECTION HEADER */}

        <div className="mb-8 border-b border-gray-200 pb-7">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff0a8a]">
            Shop In-Stock Styles
          </p>

          <h2 className="heading-font mt-2 text-3xl font-black uppercase md:text-4xl">
            Ready to Ship Ponytails
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">
            Find your perfect ponytail. Browse available lengths,
            colors, and styles. No custom production wait.
          </p>
        </div>

        {/* =================================
            MOBILE FILTER BUTTON
        ================================= */}

        <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
          <button
            onClick={() =>
              setMobileFiltersOpen(!mobileFiltersOpen)
            }
            className="flex items-center gap-2 border border-gray-300 px-5 py-3 text-xs font-bold uppercase tracking-wider"
          >
            <SlidersHorizontal size={17} />

            Filters ({activeFilterCount})
          </button>

          <span className="text-xs text-gray-500">
            {filteredPonytails.length} products
          </span>
        </div>

        {/* =================================
            MOBILE FILTER PANEL
        ================================= */}

        {mobileFiltersOpen && (
          <div className="mb-8 border border-gray-200 p-5 lg:hidden">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-wider">
                Filter Products
              </h3>

              <button
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <FilterSidebar />

            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full bg-[#ff0a8a] py-4 text-xs font-black uppercase tracking-widest text-white"
            >
              Show {filteredPonytails.length} Products
            </button>
          </div>
        )}

        {/* =================================
            MAIN SHOPPING LAYOUT
        ================================= */}

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">

          {/* LEFT FILTER SIDEBAR */}

          <div className="hidden lg:block">
            <FilterSidebar />
          </div>

          {/* RIGHT PRODUCT AREA */}

          <div className="min-w-0 flex-1">

            {/* PRODUCT TOOLBAR */}

            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Showing {filteredPonytails.length} of{" "}
                  {availablePonytails.filter(
                    (item) => item.quantity > 0
                  ).length}{" "}
                  products
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {totalAvailable} units available
                </p>
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-products"
                  className="whitespace-nowrap text-xs font-semibold text-gray-500"
                >
                  Sort by:
                </label>

                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full border border-gray-200 bg-white px-3 py-3 text-xs font-semibold text-gray-700 outline-none focus:border-[#ff0a8a] sm:w-auto"
                >
                  <option value="featured">Featured</option>

                  <option value="price-low">
                    Price: Low to High
                  </option>

                  <option value="price-high">
                    Price: High to Low
                  </option>

                  <option value="name">
                    Alphabetically
                  </option>
                </select>
              </div>
            </div>

            {/* ACTIVE FILTER TAGS */}

            {activeFilterCount > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {[
                  ...selectedCollections,
                  ...selectedLengths,
                  ...selectedColors,
                  ...selectedBuns,
                  ...selectedPrices,
                ].map((filter) => (
                  <span
                    key={filter}
                    className="inline-flex items-center gap-2 bg-[#fff0f7] px-3 py-2 text-xs font-semibold text-[#171717]"
                  >
                    {filter}
                  </span>
                ))}

                <button
                  onClick={clearFilters}
                  className="text-xs font-bold text-[#ff0a8a] underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* =================================
                PRODUCT GRID
            ================================= */}

            {filteredPonytails.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {filteredPonytails.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col"
                  >
                    {/* PRODUCT IMAGE WITH HOVER IMAGE */}

                    <Link
                      href={item.productUrl}
                      className="group/image relative block aspect-[4/5] overflow-hidden bg-[#f7f7f7]"
                    >
                      {/* Main product image */}

                      <Image
                        src={item.image}
                        alt={`LilyLocks ${item.productName} in ${item.color}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-opacity duration-500 group-hover/image:opacity-0"
                      />

                      {/* Color detail image */}

                      <Image
                        src={item.hoverImage}
                        alt={`${item.color} ponytail color detail`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover opacity-0 transition-opacity duration-500 group-hover/image:opacity-100"
                      />

                      {/* Ready to Ship Badge */}

                      <span className="absolute left-3 top-3 bg-[#E8FF00] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-black">
                        Ready to Ship
                      </span>

                      {/* Inventory Badge */}

                      <span className="absolute bottom-3 right-3 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-black">
                        {item.quantity} Available
                      </span>
                    </Link>

                    {/* PRODUCT DETAILS */}

                    <div className="flex flex-1 flex-col pt-4">

                      {/* Collection */}

                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff0a8a]">
                        {item.collection} Collection
                      </p>

                      {/* Product Name */}

                      <Link href={item.productUrl}>
                        <h3 className="mt-2 text-base font-bold text-[#171717] transition hover:text-[#ff0a8a]">
                          {item.productName}
                        </h3>
                      </Link>

                      {/* Color and Bun */}

                      <p className="mt-2 text-sm text-gray-500">
                        {item.color} · {item.bun}
                      </p>

                      {/* Price */}

                      <p className="mt-3 text-lg font-black text-[#171717]">
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Stock Status */}

                      <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-green-700">
                        <CheckCircle2 size={15} />

                        In Stock
                      </div>

                      {/* Shipping */}

                      <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                        <Clock3 size={14} />

                        {shippingTime}
                      </p>

                      {/* INDIVIDUAL PRODUCT BUTTON */}

                      <Link
                        href={item.productUrl}
                        className="mt-5 flex w-full items-center justify-center rounded-full bg-[#ff0a8a] px-4 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
                      >
                        Shop Now
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* =================================
                 EMPTY FILTER RESULTS
              ================================= */

              <div className="flex min-h-[350px] flex-col items-center justify-center bg-gray-50 px-6 text-center">
                <PackageCheck
                  size={42}
                  className="mb-5 text-gray-300"
                />

                <h3 className="text-xl font-black uppercase">
                  No Products Found
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-500">
                  We couldn't find any ponytails matching your
                  selected filters. Try adjusting your selections.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-6 bg-[#ff0a8a] px-7 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================
          SHIPPING PROMISE
      ===================================== */}

      <section className="bg-[#fff0f7] px-6 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 text-center sm:grid-cols-3">

          {/* Already Made */}

          <div>
            <PackageCheck
              size={30}
              className="mx-auto mb-3 text-[#ff0a8a]"
            />

            <h3 className="text-sm font-black uppercase tracking-wider">
              Already Made
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Shop ponytails that are already in stock.
            </p>
          </div>

          {/* Fast Fulfillment */}

          <div>
            <Clock3
              size={30}
              className="mx-auto mb-3 text-[#ff0a8a]"
            />

            <h3 className="text-sm font-black uppercase tracking-wider">
              Fast Fulfillment
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Orders {shippingTime.toLowerCase()}.
            </p>
          </div>

          {/* Competition Ready */}

          <div>
            <CheckCircle2
              size={30}
              className="mx-auto mb-3 text-[#ff0a8a]"
            />

            <h3 className="text-sm font-black uppercase tracking-wider">
              Competition Ready
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Get your look ready for the big stage.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="bg-white px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff0a8a]">
            Made For The Spotlight
          </p>

          <h2 className="heading-font mt-4 text-4xl font-black uppercase md:text-6xl">
            Big Hair.

            <span className="block text-[#ff0a8a]">
              Big Energy.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-gray-600 md:text-base">
            Find your perfect ponytail and get competition-ready.
            Your next look is closer than you think.
          </p>

          <Link
            href={readyToShipUrl}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#E8FF00] px-8 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:bg-[#ff0a8a] hover:text-white"
          >
            Shop Ready-to-Ship

            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
