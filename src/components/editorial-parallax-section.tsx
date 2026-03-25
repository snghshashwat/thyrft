"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

type EditorialParallaxSectionProps = {
  image: string;
  alt: string;
  label: string;
  title: ReactNode;
  overlayClassName?: string;
};

export function EditorialParallaxSection({
  image,
  alt,
  label,
  title,
  overlayClassName = "bg-[linear-gradient(180deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.52)_100%)]",
}: EditorialParallaxSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section
      ref={ref}
      data-nav-overlay="true"
      style={{ position: "relative" }}
      className="relative mt-3 min-h-[100svh] w-full overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className={`absolute inset-0 ${overlayClassName}`} />
      <div className="absolute bottom-12 left-6 right-6 text-white sm:left-12 sm:right-12">
        <p className="text-[11px] uppercase tracking-[0.34em] text-white/80">
          {label}
        </p>
        <h2 className="mt-4 max-w-3xl text-5xl leading-[0.9] sm:text-6xl md:text-8xl">
          {title}
        </h2>
      </div>
    </section>
  );
}
