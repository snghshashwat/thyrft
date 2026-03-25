"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useAppState } from "@/hooks/use-app-state";
import { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { likedIds, toggleLike, addToCart } = useAppState();
  const [cartFeedback, setCartFeedback] = useState(false);
  const [wishFeedback, setWishFeedback] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const isLiked = likedIds.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product.id);
    setCartFeedback(true);
    setTimeout(() => setCartFeedback(false), 650);
  };

  const handleWishlist = () => {
    toggleLike(product.id);
    setWishFeedback(true);
    setTimeout(() => setWishFeedback(false), 550);
  };

  return (
    <Card className="group overflow-hidden border-neutral-200 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-square overflow-hidden bg-neutral-100">
          <div
            className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onScroll={(event) => {
              const target = event.currentTarget;
              const index = Math.round(target.scrollLeft / target.clientWidth);
              if (index !== activeImage) {
                setActiveImage(index);
              }
            }}
          >
            {gallery.map((src, index) => (
              <div
                key={`${product.id}-${index}`}
                className="relative h-full min-w-full snap-center"
              >
                <Image
                  src={src}
                  alt={`${product.name} view ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-contain object-center transition duration-500"
                />
              </div>
            ))}
          </div>

          <div className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-2">
            <Badge
              variant="secondary"
              className="bg-white/80 text-neutral-900 backdrop-blur-sm"
            >
              {product.brand}
            </Badge>
            <Badge className="bg-neutral-900 text-white">
              {product.condition}
            </Badge>
          </div>

          {gallery.length > 1 ? (
            <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/20 px-2 py-1 backdrop-blur-sm">
              {gallery.map((_, index) => (
                <span
                  key={`${product.id}-dot-${index}`}
                  className={`h-1.5 w-1.5 rounded-full transition ${
                    activeImage === index ? "bg-white" : "bg-white/45"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </motion.div>

      <CardContent className="space-y-2 p-4 pb-5">
        <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
          {product.category}
        </p>
        <h3 className="font-serif text-xl leading-tight text-neutral-900 transition-colors group-hover:text-black">
          {product.name}
        </h3>
        <p className="text-sm text-neutral-500">${product.price}</p>
        <Link
          href={`/products/${product.id}`}
          className="inline-block pt-1 text-xs uppercase tracking-[0.16em] text-neutral-700 underline-offset-4 transition hover:text-neutral-900 hover:underline"
        >
          View Details
        </Link>
      </CardContent>

      <CardFooter className="mt-1 grid grid-cols-2 gap-2 border-t border-neutral-100 p-4 pt-3">
        <Button
          variant={isLiked ? "default" : "outline"}
          size="sm"
          className={`h-9 min-w-0 px-2 transition-transform active:scale-95 ${
            wishFeedback ? "scale-[1.03]" : "scale-100"
          }`}
          onClick={handleWishlist}
        >
          <Heart className="mr-1 h-4 w-4 shrink-0" />
          {isLiked ? "Saved" : wishFeedback ? "Saved" : "Save"}
        </Button>
        <Button
          size="sm"
          className={`h-9 min-w-0 px-2 transition-transform active:scale-95 ${
            cartFeedback ? "scale-[1.03]" : "scale-100"
          }`}
          onClick={handleAddToCart}
        >
          <ShoppingBag className="mr-1 h-4 w-4 shrink-0" />
          {cartFeedback ? "Added" : "Cart"}
        </Button>
      </CardFooter>
    </Card>
  );
}
