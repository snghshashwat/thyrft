"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      data-nav-overlay="true"
      className="relative min-h-[100svh] w-full overflow-hidden"
    >
      <Image
        src="/remote-cache/cfe5da06571a.jpg"
        alt="Luxury editorial fashion"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.34)_44%,rgba(0,0,0,0.62)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col justify-between px-5 pb-8 pt-32 sm:px-8 md:px-12 md:pt-36">
        <div className="flex items-start justify-between text-white/90">
          <p className="text-4xl italic leading-none sm:text-5xl">01</p>
          <p className="text-xl italic sm:text-2xl">Scroll</p>
        </div>

        <div className="max-w-2xl text-white">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] uppercase tracking-[0.34em] text-white/75"
          >
            New Season Curation
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.65,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 text-5xl leading-[0.9] sm:text-6xl md:text-8xl"
          >
            SHOP NOW
            <br />
            DISCOVER OUR
            <br />
            CURATED EDIT.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/products"
              className="inline-flex h-11 items-center justify-center border border-white/60 bg-white/10 px-6 text-[11px] uppercase tracking-[0.24em] text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Shop Collection
            </Link>
            <Link
              href="/discover"
              className="inline-flex h-11 items-center justify-center border border-white/60 px-6 text-[11px] uppercase tracking-[0.24em] text-white transition hover:bg-white/10"
            >
              Start Swiping
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
