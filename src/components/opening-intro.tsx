"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ENTER_THRESHOLD = 340;
const INTRO_SEEN_KEY = "thryft_intro_seen_v1";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function OpeningIntro() {
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const lastTouchY = useRef<number | null>(null);
  const phase = progress / ENTER_THRESHOLD;

  const textFade = clamp(1 - phase * 1.2, 0, 1);
  const bodyFade = clamp(1 - phase * 1.55, 0, 1);
  const revolve = clamp(phase * 1.08, 0, 1);
  const preReveal = clamp((phase - 0.68) / 0.32, 0, 1);
  const titleRotate = revolve * 16;
  const titleY = -revolve * 58;
  const taglineRotate = -revolve * 13;
  const taglineY = -revolve * 72;
  const modelRotate = revolve * 26;
  const modelScale = 1 + revolve * 0.12;

  useEffect(() => {
    const seen = window.localStorage.getItem(INTRO_SEEN_KEY) === "1";
    if (!seen) {
      setIsActive(true);
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isActive) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isActive]);

  const triggerEnter = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.localStorage.setItem(INTRO_SEEN_KEY, "1");
    setTimeout(() => {
      setIsActive(false);
    }, 1500);
  };

  const onScrollIntent = (delta: number) => {
    if (!isActive || isExiting) return;
    if (delta <= 0) return;

    const next = Math.min(
      ENTER_THRESHOLD,
      progress + Math.max(1.8, delta * 0.09),
    );
    setProgress(next);

    if (next >= ENTER_THRESHOLD) {
      triggerEnter();
    }
  };

  if (!isActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={
          isExiting
            ? { opacity: 0, y: "-100%" }
            : { opacity: 1 - preReveal * 0.86, y: `${-preReveal * 16}%` }
        }
        exit={{ opacity: 0, y: "-100%" }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        onWheel={(event) => {
          event.preventDefault();
          onScrollIntent(event.deltaY);
        }}
        onTouchStart={(event) => {
          lastTouchY.current = event.touches[0]?.clientY ?? null;
        }}
        onTouchMove={(event) => {
          event.preventDefault();
          const touchY = event.touches[0]?.clientY;
          if (touchY == null || lastTouchY.current == null) return;
          const delta = lastTouchY.current - touchY;
          lastTouchY.current = touchY;
          onScrollIntent(delta);
        }}
        onTouchEnd={() => {
          lastTouchY.current = null;
        }}
        className="fixed inset-0 z-[120] overflow-hidden bg-[radial-gradient(circle_at_20%_15%,#ffffff,transparent_38%),radial-gradient(circle_at_85%_20%,#e9dfcf,transparent_35%),linear-gradient(180deg,#f7f3ed_0%,#efe7db_48%,#e9dfd1_100%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(0,0,0,0.035)_48%,transparent_100%)]" />

        <div className="relative mx-auto grid h-full w-full max-w-7xl place-items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 24 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[46vh] w-[74vw] max-w-[680px] -translate-x-1/2 -translate-y-[48%]"
            style={{
              opacity: textFade,
              rotate: modelRotate,
              scale: modelScale,
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
              <Image
                src="/remote-cache/51e8557bdb59.jpg"
                alt="Luxury fashion model"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.44)_65%,rgba(0,0,0,0.62)_100%)]" />
            </div>
          </motion.div>

          <div className="relative z-10 flex flex-col items-center justify-center">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{
                opacity: ready ? textFade : 0,
                y: ready ? titleY : 18,
                rotate: titleRotate,
              }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="text-xs uppercase tracking-[0.36em] text-neutral-200"
            >
              Welcome to THRYFT
            </motion.p>

            <motion.h1
              animate={{
                opacity: ready ? textFade : 0,
                y: ready ? taglineY : 24,
                rotate: taglineRotate,
                scale: 1 + revolve * 0.05,
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] text-white sm:text-7xl md:text-8xl"
            >
              Where Luxury Meets Thrift.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{
                opacity: ready ? bodyFade : 0,
                y: ready ? -revolve * 38 : 18,
              }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-sm text-neutral-100 sm:text-base"
            >
              Scroll to unlock curated fashion discovery, swipe-ready styling,
              and your next signature look.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: ready ? 1 - preReveal * 0.92 : 0,
                y: ready ? preReveal * 18 : 20,
              }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="mt-12 flex flex-col items-center gap-3"
            >
              <div className="h-14 w-8 rounded-full border border-white/70 p-1">
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="h-2.5 w-2.5 rounded-full bg-white"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-100">
                Scroll to Enter
              </p>
              <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/25">
                <motion.div
                  className="h-full rounded-full bg-white"
                  animate={{ width: `${(progress / ENTER_THRESHOLD) * 100}%` }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
