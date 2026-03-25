"use client";

import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";
import { useAppState } from "@/hooks/use-app-state";

export default function WishlistPage() {
  const { wishlist } = useAppState();

  return (
    <div className="space-y-10">
      <div className="space-y-3 border-b border-black/10 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Saved Looks
        </p>
        <h1 className="text-5xl leading-[0.92] sm:text-6xl">Wishlist</h1>
      </div>

      {wishlist.length === 0 ? (
        <EmptyState
          title="No likes yet"
          description="Start swiping to build your wishlist and unlock your personal fashion edit."
          ctaLabel="Open Discovery"
          ctaHref="/discover"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
