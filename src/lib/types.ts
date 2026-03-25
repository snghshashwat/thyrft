export type Occasion = "Casual" | "Party" | "Formal" | "Gym" | "Travel";

export type Style = "Minimal" | "Streetwear" | "Luxury" | "Vintage";

export type ProductCondition = "New" | "Thrifted";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  condition: ProductCondition;
  category: string;
  image: string;
  gallery?: string[];
  description: string;
  sizes: string[];
};

export type WardrobeItem = {
  id: string;
  name: string;
  image: string;
  tags: string[];
};

export type UserPreferences = {
  occasions: Occasion[];
  styles: Style[];
};

export type MockUser = {
  name: string;
  email: string;
  avatar: string;
};

export type AuthUser = {
  name: string;
  email: string;
  avatar: string;
};
