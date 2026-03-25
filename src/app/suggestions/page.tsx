"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppState } from "@/hooks/use-app-state";
import { CATALOG, OCCASION_OPTIONS } from "@/lib/mock-data";
import {
  getBuySuggestionsByOccasion,
  getOutfitCombinations,
  getWearSuggestionsByOccasion,
} from "@/lib/recommendations";
import { Occasion } from "@/lib/types";

export default function SuggestionsPage() {
  const { preferences, wardrobe } = useAppState();
  const [occasion, setOccasion] = useState<Occasion>(
    preferences.occasions[0] ?? "Casual",
  );

  const availableOccasions = useMemo(
    () =>
      preferences.occasions.length > 0
        ? preferences.occasions
        : OCCASION_OPTIONS,
    [preferences.occasions],
  );
  const wear = getWearSuggestionsByOccasion(wardrobe, preferences, occasion);
  const buy = getBuySuggestionsByOccasion(
    CATALOG,
    preferences,
    wardrobe,
    occasion,
  );
  const combos = getOutfitCombinations(
    wardrobe,
    CATALOG,
    preferences,
    occasion,
  );

  return (
    <div className="space-y-14">
      <div className="space-y-4 border-b border-black/10 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Smart Suggestions
        </p>
        <h1 className="text-5xl leading-[0.92] sm:text-6xl">
          Your Personalized Styling Brief
        </h1>
        <Tabs
          value={occasion}
          onValueChange={(value) => setOccasion(value as Occasion)}
        >
          <TabsList className="max-w-full overflow-x-auto border border-black/10 bg-white p-1">
            {availableOccasions.map((item) => (
              <TabsTrigger key={item} value={item}>
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex flex-wrap gap-2">
          {preferences.occasions.map((occasion) => (
            <Badge key={occasion} variant="secondary">
              {occasion}
            </Badge>
          ))}
          {preferences.styles.map((style) => (
            <Badge key={style}>{style}</Badge>
          ))}
        </div>
      </div>

      <section className="space-y-5 border-b border-black/10 pb-12">
        <h2 className="text-3xl sm:text-4xl">
          Outfits With Your Closet + New Pieces
        </h2>
        {combos.length === 0 ? (
          <EmptyState
            title="No combinations yet"
            description="Add more wardrobe pieces and we will generate complete outfits with products to buy."
            ctaLabel="Add Wardrobe"
            ctaHref="/wardrobe"
          />
        ) : (
          <div className="grid gap-4 lg:grid-cols-3">
            {combos.map((combo) => (
              <div
                key={combo.id}
                className="border border-black/10 bg-white p-4"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                  {combo.occasion} Outfit
                </p>
                <div className="mt-3 space-y-3">
                  <p className="text-sm font-medium">From your wardrobe</p>
                  <div className="grid grid-cols-2 gap-2">
                    {combo.fromWardrobe.map((item) => (
                      <div key={item.id} className="space-y-1">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={500}
                          height={700}
                          className="h-28 w-full rounded-xl object-cover"
                        />
                        <p className="truncate text-xs text-neutral-600">
                          {item.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="pt-1 text-sm font-medium">Complete with</p>
                  <div className="grid grid-cols-2 gap-2">
                    {combo.toBuy.map((item) => (
                      <div key={item.id} className="space-y-1">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={500}
                          height={700}
                          className="h-28 w-full rounded-xl object-cover"
                        />
                        <p className="truncate text-xs text-neutral-600">
                          {item.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-5 border-b border-black/10 pb-12">
        <h2 className="text-3xl sm:text-4xl">What To Wear ({occasion})</h2>
        {wear.length === 0 ? (
          <EmptyState
            title="No outfit suggestions yet"
            description="Add wardrobe pieces and refine your onboarding preferences to generate looks."
            ctaLabel="Add Wardrobe"
            ctaHref="/wardrobe"
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {wear.map((item) => (
              <div
                key={item.id}
                className="border border-black/10 bg-white p-3"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={900}
                  height={1200}
                  className="h-60 w-full rounded-2xl object-cover"
                />
                <h3 className="mt-3 font-medium text-neutral-900">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-neutral-500">
                  {item.tags.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl sm:text-4xl">What To Buy ({occasion})</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {buy.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
