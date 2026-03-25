import Link from "next/link";
import Image from "next/image";

import { EditorialParallaxSection } from "@/components/editorial-parallax-section";
import { MovingProductRow } from "@/components/moving-product-row";
import { ScrollVideoHero } from "@/components/scroll-video-hero";
import { ProductCard } from "@/components/product-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CATALOG } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div className="relative space-y-0 pb-12 sm:pb-14">
      <ScrollVideoHero />

      <div className="mt-14 w-full sm:mt-20">
        <ScrollReveal>
          <MovingProductRow />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <section
          data-nav-overlay="true"
          className="mt-14 grid min-h-[88vh] grid-cols-1 gap-3 px-3 sm:mt-20 md:grid-cols-[1.1fr_0.55fr_0.55fr]"
        >
          <div className="relative overflow-hidden">
            <Image
              src="/remote-cache/74e168efd610.jpg"
              alt="Collection feature"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.45)_70%,rgba(0,0,0,0.65)_100%)]" />
            <div className="absolute bottom-10 left-6 right-6 flex items-end justify-between text-white">
              <p className="text-xl font-semibold uppercase tracking-[0.12em] sm:text-2xl">
                Collection 01 & 02
              </p>
              <Link
                href="/products"
                className="text-xl uppercase tracking-[0.16em] underline-offset-4 hover:underline"
              >
                ( Shop Now )
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <Image
              src="/remote-cache/b6053fdda25b.jpg"
              alt="Collection scene"
              fill
              sizes="(max-width: 768px) 100vw, 20vw"
              className="object-cover"
            />
          </div>

          <div className="relative overflow-hidden">
            <Image
              src="/remote-cache/797b92ca94ed.jpg"
              alt="Collection detail"
              fill
              sizes="(max-width: 768px) 100vw, 20vw"
              className="object-cover"
            />
          </div>
        </section>
      </ScrollReveal>

      <EditorialParallaxSection
        image="/remote-cache/05d621fcc405.jpg"
        alt="Full image editorial look"
        label="Editorial Drop"
        title={
          <>
            Modern Tailoring.
            <br />
            Uncompromised Presence.
          </>
        }
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.45)_100%)]"
      />

      <EditorialParallaxSection
        image="/remote-cache/33676b50fd19.jpg"
        alt="Full image luxury model"
        label="New Arrivals"
        title={
          <>
            Street-Luxury,
            <br />
            Precisely Curated.
          </>
        }
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.5)_100%)]"
      />

      <div className="mx-auto mt-14 w-full max-w-[1400px] space-y-14 px-4 sm:mt-20 sm:space-y-20 md:px-10">
        <ScrollReveal>
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  Curated Edit
                </p>
                <h2 className="text-3xl sm:text-4xl">New In Discovery</h2>
              </div>
              <Link
                href="/products"
                className="inline-flex h-10 items-center justify-center rounded-full border border-neutral-300 bg-white px-4 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100 whitespace-nowrap active:scale-95"
              >
                Explore All Products
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CATALOG.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <section className="rounded-[2rem] border border-black/10 bg-white/70 p-6 text-center sm:p-8 md:p-14">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Personal Styling
            </p>
            <h3 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">
              Tell us your wardrobe, get your fit plan.
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-neutral-600 md:text-base">
              Add your existing pieces and your upcoming occasions. Thryft
              suggests complete outfits and complementary purchases tailored to
              your style profile.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/wardrobe"
                className="inline-flex h-10 items-center justify-center rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 whitespace-nowrap active:scale-95"
              >
                Add Wardrobe
              </Link>
              <Link
                href="/suggestions"
                className="inline-flex h-10 items-center justify-center rounded-full border border-neutral-300 bg-white px-6 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100 whitespace-nowrap active:scale-95"
              >
                Get Smart Suggestions
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
