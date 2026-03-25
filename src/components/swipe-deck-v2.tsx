"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";
import { useEffect, useState } from "react";

import { useAppState } from "@/hooks/use-app-state";
import { CATALOG } from "@/lib/mock-data";
import { Product } from "@/lib/types";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

function DiscoverySkeleton() {
  return (
    <div className="mx-auto max-w-md space-y-4">
      <Skeleton className="aspect-[3/4] w-full rounded-3xl" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-10 flex-1 rounded-full" />
        <Skeleton className="h-10 flex-1 rounded-full" />
      </div>
    </div>
  );
}

export function SwipeDeckV2() {
  const { setLoadingDiscovery, loadingDiscovery, toggleLike } = useAppState();
  const [stack, setStack] = useState<Product[]>(CATALOG);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setLoadingDiscovery(false), 700);
    return () => clearTimeout(timeout);
  }, [setLoadingDiscovery]);

  const current = stack[0];
  const remaining = stack.length;
  const gallery = current ? [current.image] : [];

  const handleSwipe = (swipeDir: "left" | "right") => {
    if (!current) return;
    setDirection(swipeDir);

    if (swipeDir === "right") {
      toggleLike(current.id);
    }

    // Wait for animation to complete, then update stack
    setTimeout(() => {
      setStack((prev) => prev.slice(1));
      setDirection(null);
    }, 300);
  };

  if (loadingDiscovery) {
    return <DiscoverySkeleton />;
  }

  if (!current) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-neutral-300 bg-white px-8 py-14 text-center">
        <h3 className="font-serif text-3xl">Deck complete</h3>
        <p className="mt-2 text-sm text-neutral-600">
          Your curation queue is empty for now. Visit wishlist to review your
          picks.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link href="/wishlist" className={buttonVariants()}>
            Open Wishlist
          </Link>
          <Button variant="outline" onClick={() => setStack(CATALOG)}>
            Reset Deck
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={
              direction === "right"
                ? { opacity: 0, x: 300, rotate: 20 }
                : { opacity: 0, x: -300, rotate: -20 }
            }
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden"
          >
            <div className="relative h-[86svh] min-h-[720px] w-full overflow-hidden">
              <div className="absolute inset-0">
                {gallery.slice(0, 1).map((src, index) => (
                  <motion.div
                    key={`${current.id}-primary-${index}`}
                    className="absolute inset-0 bg-neutral-900"
                    initial={{ scale: 1.08, opacity: 0.88 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Image
                      src={src}
                      alt={`${current.name} hero view`}
                      fill
                      sizes="100vw"
                      className="object-contain"
                    />
                  </motion.div>
                ))}
              </div>

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.18)_36%,rgba(0,0,0,0.7)_100%)]" />

              <div className="absolute left-5 top-6 flex flex-wrap gap-2 sm:left-8 sm:top-8">
                <div className="bg-white/90 px-3 py-1 rounded-md text-xs font-semibold text-black backdrop-blur-sm">
                  {current.brand}
                </div>
                <div className="bg-black text-white px-3 py-1 rounded-md text-xs font-semibold">
                  ${current.price}
                </div>
                <div className="bg-stone-100 text-neutral-700 px-3 py-1 rounded-md text-xs font-semibold">
                  {current.condition}
                </div>
                <div className="bg-black/45 text-white px-3 py-1 rounded-md text-xs font-semibold backdrop-blur-sm">
                  {remaining} looks left
                </div>
              </div>

              <div className="absolute bottom-28 left-0 right-0 px-5 text-white sm:px-8 md:px-12">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/75">
                  {current.category}
                </p>
                <h3 className="mt-3 max-w-3xl font-serif text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
                  {current.name}
                </h3>
                <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
                  {current.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/products/${current.id}`}
                    className="inline-flex h-10 items-center justify-center border border-white/55 bg-black/25 px-5 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-sm transition hover:bg-black/40"
                  >
                    View Details
                  </Link>

                  <Link
                    href="/products"
                    className="inline-flex h-10 items-center justify-center border border-white/55 px-5 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
                  >
                    Shop Collection
                  </Link>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-end gap-3 px-5 pb-6 sm:px-8 md:px-12">
                <motion.button
                  onClick={() => handleSwipe("left")}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-black/35 backdrop-blur-md text-white shadow-lg transition-all hover:bg-black/55 sm:h-14 sm:w-14"
                  aria-label="Skip"
                >
                  <X className="h-6 w-6" />
                </motion.button>

                <motion.button
                  onClick={() => handleSwipe("right")}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-400 transition-all hover:bg-emerald-600 sm:h-14 sm:w-14"
                  aria-label="Like"
                >
                  <Heart className="h-6 w-6 fill-current" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
