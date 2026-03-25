"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, RotateCcw, X } from "lucide-react";
import { useState, useMemo } from "react";

import { Button } from "@/components/ui/button";
import { useAppState } from "@/hooks/use-app-state";
import { WardrobeItem } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

function WardrobeSkeleton() {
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

export function WardrobeSwipeDeckV2() {
  const { wardrobe } = useAppState();
  const [stack, setStack] = useState<WardrobeItem[]>(wardrobe);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const remaining = useMemo(() => stack.length, [stack.length]);
  const current = stack[0];

  const handleSwipe = (swipeDir: "left" | "right") => {
    if (!current) return;
    setDirection(swipeDir);

    // Wait for animation to complete, then update stack
    setTimeout(() => {
      setStack((prev) => prev.slice(1));
      setDirection(null);
    }, 300);
  };

  if (!current) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-neutral-300 bg-white px-8 py-14 text-center">
        <h3 className="font-serif text-3xl">Wardrobe deck complete</h3>
        <p className="mt-2 text-sm text-neutral-600">
          You reviewed all wardrobe pieces. Reset deck to revisit them.
        </p>
        <Button className="mt-6" onClick={() => setStack(wardrobe)}>
          <RotateCcw className="mr-2 h-4 w-4" /> Reset Wardrobe Deck
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      <p className="mb-4 text-center text-xs uppercase tracking-[0.24em] text-neutral-500">
        {remaining} Clothes Left
      </p>

      <div className="mx-auto max-w-md">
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
            className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
          >
            {/* Image with overlay gradient */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
              />

              {/* Gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Action Buttons - Positioned on Image */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-4 pb-6">
                <motion.button
                  onClick={() => handleSwipe("left")}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white/90 bg-white/20 backdrop-blur-md text-white shadow-lg hover:bg-white/30 transition-all"
                  aria-label="Skip"
                >
                  <X className="h-6 w-6" />
                </motion.button>

                <motion.button
                  onClick={() => handleSwipe("right")}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-400 hover:bg-emerald-600 transition-all"
                  aria-label="Like"
                >
                  <Heart className="h-6 w-6 fill-current" />
                </motion.button>
              </div>
            </div>

            {/* Wardrobe Item Info */}
            <div className="space-y-2 p-5">
              <h3 className="font-serif text-3xl leading-tight text-neutral-900">
                {current.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
                {current.tags.join(" • ")}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
