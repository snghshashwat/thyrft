import { Occasion, Product, UserPreferences, WardrobeItem } from "@/lib/types";

export type OutfitCombo = {
  id: string;
  occasion: Occasion;
  fromWardrobe: WardrobeItem[];
  toBuy: Product[];
};

export function getWearSuggestions(
  wardrobe: WardrobeItem[],
  preferences: UserPreferences,
): WardrobeItem[] {
  if (!wardrobe.length) return [];

  return wardrobe
    .filter((item) => {
      const tags = item.tags.map((tag) => tag.toLowerCase());

      return (
        preferences.occasions.some((occasion) =>
          tags.includes(occasion.toLowerCase()),
        ) ||
        preferences.styles.some((style) => tags.includes(style.toLowerCase()))
      );
    })
    .slice(0, 4);
}

export function getWearSuggestionsByOccasion(
  wardrobe: WardrobeItem[],
  preferences: UserPreferences,
  occasion: Occasion,
): WardrobeItem[] {
  const occasionTag = occasion.toLowerCase();

  const matched = wardrobe.filter((item) => {
    const tags = item.tags.map((tag) => tag.toLowerCase());
    return (
      tags.includes(occasionTag) ||
      preferences.styles.some((style) => tags.includes(style.toLowerCase()))
    );
  });

  if (matched.length >= 3) {
    return matched.slice(0, 4);
  }

  return [
    ...matched,
    ...wardrobe.filter((item) => !matched.includes(item)),
  ].slice(0, 4);
}

export function getBuySuggestions(
  products: Product[],
  preferences: UserPreferences,
  wardrobe: WardrobeItem[],
): Product[] {
  const wardrobeTags = new Set(
    wardrobe.flatMap((item) => item.tags.map((tag) => tag.toLowerCase())),
  );

  return products
    .filter((product) => {
      const category = product.category.toLowerCase();
      const brand = product.brand.toLowerCase();
      const matchesWardrobeGap = !wardrobeTags.has(category);
      const matchesStyle = preferences.styles.some(
        (style) =>
          brand.includes(style.toLowerCase()) ||
          category.includes(style.toLowerCase()),
      );
      return matchesWardrobeGap || matchesStyle;
    })
    .slice(0, 6);
}

export function getBuySuggestionsByOccasion(
  products: Product[],
  preferences: UserPreferences,
  wardrobe: WardrobeItem[],
  occasion: Occasion,
): Product[] {
  const occasionTag = occasion.toLowerCase();
  const wardrobeTags = new Set(
    wardrobe.flatMap((item) => item.tags.map((tag) => tag.toLowerCase())),
  );

  return products
    .filter((product) => {
      const category = product.category.toLowerCase();
      const brand = product.brand.toLowerCase();
      const occasionMatch =
        category.includes(occasionTag) ||
        brand.includes(occasionTag) ||
        (occasion === "Formal" &&
          ["outerwear", "shoes", "accessories"].includes(category)) ||
        (occasion === "Gym" &&
          ["tops", "bottoms", "shoes"].includes(category)) ||
        (occasion === "Party" &&
          ["dresses", "tops", "shoes", "accessories"].includes(category));

      const matchesStyle = preferences.styles.some((style) =>
        `${brand} ${category}`.includes(style.toLowerCase()),
      );

      const fillsGap = !wardrobeTags.has(category);

      return occasionMatch || matchesStyle || fillsGap;
    })
    .slice(0, 8);
}

export function getOutfitCombinations(
  wardrobe: WardrobeItem[],
  products: Product[],
  preferences: UserPreferences,
  occasion: Occasion,
): OutfitCombo[] {
  const wardrobePool = getWearSuggestionsByOccasion(
    wardrobe,
    preferences,
    occasion,
  );
  const buyPool = getBuySuggestionsByOccasion(
    products,
    preferences,
    wardrobe,
    occasion,
  );

  if (wardrobePool.length === 0 || buyPool.length === 0) return [];

  const combos: OutfitCombo[] = [];

  for (let i = 0; i < Math.min(3, buyPool.length); i += 1) {
    const baseA = wardrobePool[i % wardrobePool.length];
    const baseB = wardrobePool[(i + 1) % wardrobePool.length];
    const buyA = buyPool[i];
    const buyB = buyPool[(i + 2) % buyPool.length];

    combos.push({
      id: `${occasion}-${i + 1}`,
      occasion,
      fromWardrobe: [baseA, baseB],
      toBuy: [buyA, buyB],
    });
  }

  return combos;
}
