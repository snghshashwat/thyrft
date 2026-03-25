"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { CATALOG } from "@/lib/mock-data";

export function MovingProductRow() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const featured = useMemo(() => CATALOG.slice(0, 8), []);
  const looped = useMemo(() => [...featured, ...featured], [featured]);
  const isPaused = hoveredCard !== null;

  return (
    <section className="space-y-4">
      <div className="px-4 sm:px-8 md:px-12">
        <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-500">
          Live Discover Feed
        </p>
      </div>

      <div className="overflow-hidden bg-[#efefef] py-0">
        <div
          className="flex w-max gap-3 px-0"
          style={{
            animation: "thryft-marquee 34s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {looped.map((product, index) => (
            <Link
              key={`${product.id}-${index}`}
              href={`/products/${product.id}`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative h-[280px] w-[230px] shrink-0 overflow-hidden sm:h-[420px] sm:w-[340px] md:h-[520px] md:w-[430px]"
            >
              <div className="relative h-full w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 230px, (max-width: 768px) 340px, 430px"
                  className="object-cover transition-opacity duration-300"
                />
                <Image
                  src={product.gallery?.[1] || product.image}
                  alt={`${product.name} alternate view`}
                  fill
                  sizes="(max-width: 640px) 230px, (max-width: 768px) 340px, 430px"
                  className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_35%,rgba(0,0,0,0.38)_100%)]" />

                <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                  <p className="line-clamp-1 text-[10px] uppercase tracking-[0.18em] text-white/80">
                    {product.category}
                  </p>
                  <p className="line-clamp-1 font-serif text-xl leading-tight sm:text-2xl">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm text-white/90 sm:text-base">
                    ${product.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
