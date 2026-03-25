"use client";

import { useMemo, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/hooks/use-app-state";
import { CATALOG } from "@/lib/mock-data";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { toggleLike, addToCart, likedIds } = useAppState();

  const product = useMemo(
    () => CATALOG.find((entry) => entry.id === params.id),
    [params.id],
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [cartFeedback, setCartFeedback] = useState(false);
  const [wishFeedback, setWishFeedback] = useState(false);

  if (!product) {
    notFound();
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const suggested = CATALOG.filter((entry) => entry.id !== product.id)
    .sort((a, b) => {
      if (a.category === product.category && b.category !== product.category) {
        return -1;
      }
      if (a.category !== product.category && b.category === product.category) {
        return 1;
      }
      return 0;
    })
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product.id);
    setCartFeedback(true);
    setTimeout(() => setCartFeedback(false), 700);
  };

  const handleSave = () => {
    toggleLike(product.id);
    setWishFeedback(true);
    setTimeout(() => setWishFeedback(false), 650);
  };

  return (
    <div className="space-y-0">
      <div className="grid min-h-[calc(100svh-6rem)] grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3 bg-[#ececec] p-3 md:p-4">
          {gallery.map((image, index) => (
            <div
              key={`${product.id}-gallery-${index}`}
              className="relative h-[72svh] min-h-[540px] w-full bg-[#e2e2e2]"
            >
              <Image
                src={image}
                alt={`${product.name} view ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain"
                priority={index === 0}
              />
            </div>
          ))}
        </div>

        <div className="border-l border-black/10 bg-[#f6f6f6] px-5 py-5 sm:px-8 md:px-10 lg:sticky lg:top-24 lg:h-[calc(100svh-6rem)] lg:overflow-y-auto">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-2xl font-bold uppercase leading-tight text-neutral-900 sm:text-3xl">
                  {product.name}
                </h1>
                <p className="shrink-0 text-2xl font-semibold text-neutral-900">
                  ${product.price}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Badge>{product.condition}</Badge>
                <Badge variant="secondary">{product.category}</Badge>
              </div>

              <p className="text-sm leading-relaxed text-neutral-600">
                {product.description}
              </p>
            </div>

            <div className="space-y-3 border-t border-black/10 pt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      selectedSize === size
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-300 bg-white text-neutral-700"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-black/10 pt-5">
              <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Garment Details
              </p>
              <p className="text-sm leading-relaxed text-neutral-600">
                {product.brand} piece finished for everyday wear with a refined,
                contemporary silhouette and durable construction.
              </p>
            </div>

            <div className="space-y-2 border-t border-black/10 pt-5">
              <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Care
              </p>
              <p className="text-sm leading-relaxed text-neutral-600">
                Follow label instructions. Cold wash recommended. Dry flat or
                hang dry to preserve shape and finish.
              </p>
            </div>

            <div className="grid gap-2 pt-3 sm:grid-cols-2">
              <Button
                className={`h-12 rounded-none border border-black bg-black text-white transition-transform hover:bg-neutral-800 active:scale-95 ${
                  cartFeedback ? "scale-[1.02]" : "scale-100"
                }`}
                onClick={handleAddToCart}
              >
                {cartFeedback ? "Added to Cart" : "Add to Cart"}
              </Button>
              <Button
                variant="outline"
                className={`h-12 rounded-none border-black transition-transform active:scale-95 ${
                  wishFeedback ? "scale-[1.02]" : "scale-100"
                }`}
                onClick={handleSave}
              >
                {likedIds.includes(product.id)
                  ? "Saved"
                  : wishFeedback
                    ? "Saved"
                    : "Save"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4 bg-[#efefef] px-3 py-8 md:px-4">
        <div className="mx-auto w-full max-w-[1600px]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-500">
            More To Explore
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Suggested Products</h2>
        </div>

        <div className="mx-auto flex w-full max-w-[1600px] snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:overflow-visible sm:pb-0 sm:grid-cols-2 xl:grid-cols-4">
          {suggested.map((item) => {
            const altImage = item.gallery?.[1] || item.image;

            return (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group relative h-[420px] w-[82vw] min-w-[82vw] snap-center overflow-hidden sm:h-[520px] sm:w-auto sm:min-w-0"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover"
                />
                <Image
                  src={altImage}
                  alt={`${item.name} alternate view`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06)_35%,rgba(0,0,0,0.72)_100%)]" />

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/75">
                    {item.category}
                  </p>
                  <p className="mt-1 line-clamp-1 font-serif text-2xl leading-tight">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-white/85 md:line-clamp-2 md:opacity-0 md:transition md:duration-300 md:group-hover:opacity-100">
                    {item.description}
                  </p>
                  <p className="mt-2 text-base font-semibold">${item.price}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
