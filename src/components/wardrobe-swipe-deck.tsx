"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import { Heart, RotateCcw, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { useAppState } from "@/hooks/use-app-state";
import { WardrobeItem } from "@/lib/types";

const SWIPE_THRESHOLD = 140;

export function WardrobeSwipeDeck() {
  const { wardrobe } = useAppState();
  const [stack, setStack] = useState<WardrobeItem[]>(wardrobe);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right">(
    "right",
  );

  const current = stack[0];
  const next = stack[1];
  const remaining = useMemo(() => stack.length, [stack.length]);

  const x = useMotionValue(0);

  const swipe = (direction: "left" | "right") => {
    x.set(0); // Reset drag position immediately
    setSwipeDirection(direction);
    // Delay stack update to let exit animation complete (200ms matches transition duration)
    setTimeout(() => {
      setStack((prev) => prev.slice(1));
    }, 200);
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

      <div className="relative min-h-[520px] sm:min-h-[620px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            drag="x"
            dragElastic={0.2}
            exit={
              swipeDirection === "right"
                ? { x: 240, opacity: 0, rotate: 10 }
                : { x: -240, opacity: 0, rotate: -10 }
            }
            onDragEnd={(_, info) => {
              if (info.offset.x > SWIPE_THRESHOLD) {
                swipe("right");
              } else if (info.offset.x < -SWIPE_THRESHOLD) {
                swipe("left");
              }
            }}
            className="absolute inset-0 z-10 cursor-grab [touch-action:pan-y]"
          >
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_10px_60px_rgba(0,0,0,0.08)]">
              <div className="relative aspect-[3/4]">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2 p-5">
                <h3 className="font-serif text-3xl leading-tight text-neutral-900">
                  {current.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
                  {current.tags.join(" • ")}
                </p>
              </div>
            </div>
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
