"use client";

import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Heart, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppState } from "@/hooks/use-app-state";
import { CATALOG } from "@/lib/mock-data";
import { Product } from "@/lib/types";

const SWIPE_THRESHOLD = 140;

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

function SwipeCard({
  product,
  likeOpacity,
  nopeOpacity,
}: {
  product: Product;
  likeOpacity: MotionValue<number>;
  nopeOpacity: MotionValue<number>;
}) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_10px_60px_rgba(0,0,0,0.08)]">
        <div className="relative aspect-[3/4]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge className="bg-white/80 text-neutral-900 backdrop-blur-sm">
              {product.brand}
            </Badge>
            <Badge className="bg-black text-white">${product.price}</Badge>
            <Badge
              variant="secondary"
              className="bg-stone-100 text-neutral-700"
            >
              {product.condition}
            </Badge>
          </div>

          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute left-4 top-20 rounded-md border border-emerald-600 bg-emerald-50 px-3 py-1 text-sm uppercase tracking-wider text-emerald-700"
          >
            Like
          </motion.div>
          <motion.div
            style={{ opacity: nopeOpacity }}
            className="absolute right-4 top-20 rounded-md border border-rose-600 bg-rose-50 px-3 py-1 text-sm uppercase tracking-wider text-rose-700"
          >
            Skip
          </motion.div>
        </div>

        <div className="space-y-2 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
            {product.category}
          </p>
          <h3 className="font-serif text-3xl leading-tight text-neutral-900">
            {product.name}
          </h3>
          <p className="text-sm text-neutral-600">{product.description}</p>
          <Link
            href={`/products/${product.id}`}
            className="inline-block pt-2 text-sm underline"
          >
            Open Product
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SwipeDeck() {
  const { setLoadingDiscovery, loadingDiscovery, toggleLike } = useAppState();
  const [stack, setStack] = useState<Product[]>(CATALOG);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right">(
    "right",
  );

  useEffect(() => {
    const timeout = setTimeout(() => setLoadingDiscovery(false), 700);
    return () => clearTimeout(timeout);
  }, [setLoadingDiscovery]);

  const current = stack[0];
  const next = stack[1];
  const remaining = useMemo(() => stack.length, [stack.length]);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-14, 14]);
  const likeOpacity = useTransform(x, [20, SWIPE_THRESHOLD], [0, 1]);
  const nopeOpacity = useTransform(x, [-SWIPE_THRESHOLD, -20], [1, 0]);

  const swipe = (direction: "left" | "right") => {
    if (!current) return;
    x.set(0); // Reset drag position immediately
    setSwipeDirection(direction);
    if (direction === "right") {
      toggleLike(current.id);
    }
    // Delay stack update to let exit animation complete (280ms matches transition duration)
    setTimeout(() => {
      setStack((prev) => prev.slice(1));
    }, 280);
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
    <div className="mx-auto max-w-md">
      <p className="mb-4 text-center text-xs uppercase tracking-[0.24em] text-neutral-500">
        {remaining} Looks Left
      </p>

      <div className="relative min-h-[520px] sm:min-h-[620px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            style={{ x, rotate }}
            initial={{ opacity: 1, scale: 1, y: 0 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              swipeDirection === "right"
                ? { x: 280, opacity: 0, rotate: 12 }
                : { x: -280, opacity: 0, rotate: -12 }
            }
            transition={{ duration: 0.28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x > SWIPE_THRESHOLD) {
                swipe("right");
              } else if (info.offset.x < -SWIPE_THRESHOLD) {
                swipe("left");
              }
            }}
            className="absolute inset-0 z-10 cursor-grab [touch-action:pan-y]"
          >
            <SwipeCard
              product={current}
              likeOpacity={likeOpacity}
              nopeOpacity={nopeOpacity}
            />
          </motion.div>
        </AnimatePresence>

        {/* Tinder-style Floating Action Buttons - Positioned at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-center pb-6">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-b-3xl pointer-events-none" />

          {/* Buttons container */}
          <div className="relative flex gap-6">
            <motion.button
              onClick={() => swipe("left")}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/90 bg-white/20 backdrop-blur-md text-white shadow-lg transition-all hover:bg-white/30"
              aria-label="Skip"
            >
              <X className="h-7 w-7" />
            </motion.button>

            <motion.button
              onClick={() => swipe("right")}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-300 transition-all hover:bg-emerald-600 backdrop-blur-sm"
              aria-label="Like"
            >
              <Heart className="h-7 w-7 fill-current" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
