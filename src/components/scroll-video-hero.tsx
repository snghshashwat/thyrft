"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const VIDEO_SOURCES = [
  "https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4",
];
const FALLBACK_HERO_IMAGE =
  "/remote-cache/eb1baf3bc551.jpg";
const FALLBACK_DURATION = 8;

export function ScrollVideoHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    let frame = 0;

    const updateVideoTime = () => {
      const section = sectionRef.current;
      const video = videoRef.current;
      if (!section || !video) return;

      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const scrollRange = Math.max(
        1,
        section.offsetHeight - window.innerHeight,
      );
      const scrollProgress = Math.min(
        1,
        Math.max(0, (window.scrollY - sectionTop) / scrollRange),
      );
      const playableDuration =
        Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : FALLBACK_DURATION;
      const targetTime = scrollProgress * playableDuration;

      if (
        video.readyState >= 1 &&
        Math.abs(video.currentTime - targetTime) > 0.033
      ) {
        video.currentTime = targetTime;
      }
    };

    const onScrollOrResize = () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      frame = requestAnimationFrame(updateVideoTime);
    };

    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    videoElement?.addEventListener("loadedmetadata", onScrollOrResize);
    videoElement?.addEventListener("canplay", onScrollOrResize);

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      videoElement?.removeEventListener("loadedmetadata", onScrollOrResize);
      videoElement?.removeEventListener("canplay", onScrollOrResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-nav-overlay="true"
      className="relative h-[240svh] w-full"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {videoUnavailable ? (
          <Image
            src={FALLBACK_HERO_IMAGE}
            alt="Runway fallback"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : null}

        <video
          ref={videoRef}
          key={VIDEO_SOURCES[sourceIndex]}
          src={VIDEO_SOURCES[sourceIndex]}
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          onLoadedData={() => {
            setVideoUnavailable(false);
          }}
          onCanPlay={() => {
            setVideoUnavailable(false);
          }}
          onError={() => {
            setSourceIndex((current) => {
              const next = current + 1;
              if (next >= VIDEO_SOURCES.length) {
                setVideoUnavailable(true);
                return current;
              }
              return next;
            });
          }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.24)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.62)_100%)]" />

        <div className="absolute inset-x-0 bottom-10 z-10 mx-auto w-full max-w-[1600px] px-5 text-white sm:px-8 md:px-12">
          <p className="text-[11px] uppercase tracking-[0.34em] text-white/75">
            Film 01 / Runway Walk
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[0.9] sm:text-6xl md:text-8xl">
            SHOP NOW
            <br />
            DISCOVER OUR
            <br />
            CURATED EDIT.
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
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
          </div>
        </div>
      </div>
    </section>
  );
}
