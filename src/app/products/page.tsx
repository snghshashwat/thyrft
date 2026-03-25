"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { useAppState } from "@/hooks/use-app-state";
import { CATALOG } from "@/lib/mock-data";
import { Product, ProductCondition } from "@/lib/types";

type SortOption = "relevance" | "price-low" | "price-high" | "newest";
type SegmentOption = "All" | "Men" | "Women";

const segmentByProductId: Record<string, Exclude<SegmentOption, "All">> = {
  "p-1": "Men",
  "p-2": "Men",
  "p-3": "Women",
  "p-4": "Men",
  "p-5": "Men",
  "p-6": "Men",
  "p-7": "Women",
  "p-8": "Women",
  "p-9": "Men",
  "p-10": "Women",
  "p-11": "Men",
  "p-12": "Men",
  "p-13": "Women",
  "p-14": "Women",
  "p-15": "Men",
  "p-16": "Women",
};

function productSegment(product: Product): Exclude<SegmentOption, "All"> {
  return segmentByProductId[product.id] || "Men";
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const { search } = useAppState();
  const [brandFilter, setBrandFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [segmentFilter, setSegmentFilter] = useState<SegmentOption>("All");
  const [conditionFilter, setConditionFilter] = useState<
    "All" | ProductCondition
  >("All");
  const [sortBy, setSortBy] = useState<SortOption>("relevance");
  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState("9999");

  const brands = useMemo(
    () => [
      "All",
      ...Array.from(new Set(CATALOG.map((product) => product.brand))).sort(),
    ],
    [],
  );
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(CATALOG.map((product) => product.category))).sort(),
    ],
    [],
  );

  useEffect(() => {
    const segmentParam = searchParams.get("segment");
    const categoryParam = searchParams.get("category");

    if (segmentParam === "men") {
      setSegmentFilter("Men");
    } else if (segmentParam === "women") {
      setSegmentFilter("Women");
    } else {
      setSegmentFilter("All");
    }

    if (categoryParam && categories.includes(categoryParam)) {
      setCategoryFilter(categoryParam);
    } else if (!categoryParam) {
      setCategoryFilter("All");
    }
  }, [categories, searchParams]);

  const filtered = CATALOG.filter((product) => {
    const query = search.toLowerCase();
    const searchMatch =
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    const min = Number(minPrice || 0);
    const max = Number(maxPrice || 9999);

    const brandMatch = brandFilter === "All" || product.brand === brandFilter;
    const segmentMatch =
      segmentFilter === "All" || productSegment(product) === segmentFilter;
    const categoryMatch =
      categoryFilter === "All" || product.category === categoryFilter;
    const conditionMatch =
      conditionFilter === "All" || product.condition === conditionFilter;
    const priceMatch = product.price >= min && product.price <= max;

    return (
      searchMatch &&
      brandMatch &&
      segmentMatch &&
      categoryMatch &&
      conditionMatch &&
      priceMatch
    );
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "newest")
      return Number(b.id.split("-")[1]) - Number(a.id.split("-")[1]);
    return 0;
  });

  return (
    <div className="space-y-10">
      <div className="space-y-3 border-b border-black/10 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Catalog
        </p>
        <h1 className="text-5xl leading-[0.92] sm:text-6xl">All Products</h1>
        {search.trim() ? (
          <p className="mt-2 text-sm text-neutral-600">
            Showing results for "{search.trim()}"
          </p>
        ) : null}
      </div>

      <section className="space-y-4 border border-black/10 bg-white p-5">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Min Price
            </p>
            <Input
              type="number"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Max Price
            </p>
            <Input
              type="number"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Segment
            </p>
            <div className="relative">
              <select
                value={segmentFilter}
                onChange={(event) =>
                  setSegmentFilter(event.target.value as SegmentOption)
                }
                className="h-10 w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-3 pr-10 text-sm text-neutral-800 outline-none transition focus:border-neutral-500 focus:bg-white"
              >
                <option value="All">All</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>
          <div className="space-y-1 md:col-span-2">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Sort
            </p>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                className="h-10 w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-3 pr-10 text-sm text-neutral-800 outline-none transition focus:border-neutral-500 focus:bg-white"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price Low</option>
                <option value="price-high">Price High</option>
                <option value="newest">Newest</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Brand
            </p>
            <div className="relative">
              <select
                value={brandFilter}
                onChange={(event) => setBrandFilter(event.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-3 pr-10 text-sm text-neutral-800 outline-none transition focus:border-neutral-500 focus:bg-white"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Category
            </p>
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-3 pr-10 text-sm text-neutral-800 outline-none transition focus:border-neutral-500 focus:bg-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Condition
            </p>
            <div className="relative">
              <select
                value={conditionFilter}
                onChange={(event) =>
                  setConditionFilter(
                    event.target.value as "All" | ProductCondition,
                  )
                }
                className="h-10 w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-3 pr-10 text-sm text-neutral-800 outline-none transition focus:border-neutral-500 focus:bg-white"
              >
                <option value="All">All</option>
                <option value="New">New</option>
                <option value="Thrifted">Thrifted</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            </div>
          </div>
        </div>
      </section>

      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-neutral-300 bg-white px-6 py-10 text-center">
          <p className="text-lg text-neutral-800">
            No products match your search.
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            Try a different keyword or loosen the filters.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-10 text-sm text-neutral-500">
          Loading products...
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
