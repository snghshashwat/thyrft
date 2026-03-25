import { MockUser, Occasion, Product, Style, WardrobeItem } from "@/lib/types";

export const OCCASION_OPTIONS: Occasion[] = [
  "Casual",
  "Party",
  "Formal",
  "Gym",
  "Travel",
];

export const STYLE_OPTIONS: Style[] = [
  "Minimal",
  "Streetwear",
  "Luxury",
  "Vintage",
];

export const CATALOG: Product[] = [
  {
    id: "p-1",
    name: "Double-Breasted Wool Blazer",
    brand: "Maison Noir",
    price: 420,
    condition: "Thrifted",
    category: "Outerwear",
    image:
      "/remote-cache/a0e3decb2ff7.jpg",
    gallery: [
      "/remote-cache/a0e3decb2ff7.jpg",
      "/remote-cache/928bd23b8cdc.jpg",
      "/remote-cache/bf46450535f4.jpg",
    ],
    description:
      "Sharp tailoring with subtle shoulder structure for elevated daily wear.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "p-2",
    name: "Leather Penny Loafers",
    brand: "Atelier Row",
    price: 285,
    condition: "New",
    category: "Shoes",
    image:
      "/remote-cache/1d6be5f2c559.jpg",
    gallery: [
      "/remote-cache/1d6be5f2c559.jpg",
      "/remote-cache/785092c6a819.jpg",
      "/remote-cache/b0a787e172d8.jpg",
    ],
    description:
      "Clean profile loafer in full-grain leather with cushioned insole.",
    sizes: ["39", "40", "41", "42", "43"],
  },
  {
    id: "p-3",
    name: "Silk Slip Dress",
    brand: "Lune Archive",
    price: 360,
    condition: "Thrifted",
    category: "Dresses",
    image:
      "/remote-cache/9f6168f1c201.jpg",
    gallery: [
      "/remote-cache/9f6168f1c201.jpg",
      "/remote-cache/8b5af5d87be1.jpg",
      "/remote-cache/206e934bbf01.jpg",
    ],
    description:
      "Bias-cut silk with fluid drape for evening and occasion styling.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "p-4",
    name: "Pleated Wide-Leg Trousers",
    brand: "Studio Vero",
    price: 190,
    condition: "New",
    category: "Bottoms",
    image:
      "/remote-cache/a90b5af1ac34.jpg",
    gallery: [
      "/remote-cache/a90b5af1ac34.jpg",
      "/remote-cache/361d7a008bb8.jpg",
      "/remote-cache/f65dbce16727.jpg",
    ],
    description: "Soft drape trouser with high rise and elongated silhouette.",
    sizes: ["26", "28", "30", "32"],
  },
  {
    id: "p-5",
    name: "Minimal Crewneck Tee",
    brand: "Aster Basics",
    price: 68,
    condition: "New",
    category: "Tops",
    image:
      "/remote-cache/928bd23b8cdc.jpg",
    gallery: [
      "/remote-cache/928bd23b8cdc.jpg",
      "/remote-cache/af4e682969cf.jpg",
      "/remote-cache/d80cac2059ea.jpg",
    ],
    description:
      "Dense cotton jersey tee with premium handfeel and relaxed cut.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "p-6",
    name: "Vintage Denim Jacket",
    brand: "Archive Foundry",
    price: 225,
    condition: "Thrifted",
    category: "Outerwear",
    image:
      "/remote-cache/4997edf75412.jpg",
    gallery: [
      "/remote-cache/4997edf75412.jpg",
      "/remote-cache/20cd27fa3b4d.jpg",
      "/remote-cache/185be5f54946.jpg",
    ],
    description:
      "Faded indigo vintage denim with natural patina and oversized fit.",
    sizes: ["S", "M", "L"],
  },
  {
    id: "p-7",
    name: "Structured Tote Bag",
    brand: "Rive Atelier",
    price: 312,
    condition: "New",
    category: "Accessories",
    image:
      "/remote-cache/a87237477d44.jpg",
    gallery: [
      "/remote-cache/a87237477d44.jpg",
      "/remote-cache/797b92ca94ed.jpg",
      "/remote-cache/36dc2258035a.jpg",
    ],
    description:
      "Clean-lined leather tote with padded base and magnetic closure.",
    sizes: ["One Size"],
  },
  {
    id: "p-8",
    name: "Knit Polo Top",
    brand: "Nouve Studio",
    price: 142,
    condition: "Thrifted",
    category: "Tops",
    image:
      "/remote-cache/a920e3e5782b.jpg",
    gallery: [
      "/remote-cache/a920e3e5782b.jpg",
      "/remote-cache/a920e3e5782b.jpg",
      "/remote-cache/af3137500865.jpg",
    ],
    description:
      "Breathable knit polo with subtle rib texture and cropped length.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "p-9",
    name: "Merino Zip Cardigan",
    brand: "Northline Atelier",
    price: 248,
    condition: "New",
    category: "Knitwear",
    image:
      "/remote-cache/ba8ea8d78c8a.jpg",
    gallery: [
      "/remote-cache/ba8ea8d78c8a.jpg",
      "/remote-cache/185be5f54946.jpg",
      "/remote-cache/57322a959b09.jpg",
    ],
    description: "Fine merino knit with two-way zip and relaxed shoulder line.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "p-10",
    name: "Patent Slingback Heels",
    brand: "Velour Maison",
    price: 390,
    condition: "Thrifted",
    category: "Shoes",
    image:
      "/remote-cache/8e9596687cec.jpg",
    gallery: [
      "/remote-cache/8e9596687cec.jpg",
      "/remote-cache/1d6be5f2c559.jpg",
      "/remote-cache/b0a787e172d8.jpg",
    ],
    description:
      "Pointed slingback in glossy patent leather with sculpted heel.",
    sizes: ["36", "37", "38", "39", "40"],
  },
  {
    id: "p-11",
    name: "Cropped Utility Jacket",
    brand: "Division Eight",
    price: 176,
    condition: "New",
    category: "Outerwear",
    image:
      "/remote-cache/35535ab306fb.jpg",
    gallery: [
      "/remote-cache/35535ab306fb.jpg",
      "/remote-cache/20cd27fa3b4d.jpg",
      "/remote-cache/4997edf75412.jpg",
    ],
    description: "Structured cropped jacket with oversized chest pockets.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "p-12",
    name: "Wide-Leg Vintage Jeans",
    brand: "Indigo Relic",
    price: 138,
    condition: "Thrifted",
    category: "Bottoms",
    image:
      "/remote-cache/f65dbce16727.jpg",
    gallery: [
      "/remote-cache/f65dbce16727.jpg",
      "/remote-cache/a90b5af1ac34.jpg",
      "/remote-cache/eec894fc6c0b.jpg",
    ],
    description: "Authentic faded denim with full-length wide-leg cut.",
    sizes: ["26", "27", "28", "29", "30"],
  },
  {
    id: "p-13",
    name: "Satin Evening Shirt",
    brand: "Atelier Row",
    price: 204,
    condition: "New",
    category: "Tops",
    image:
      "/remote-cache/d644dc277f1a.jpg",
    gallery: [
      "/remote-cache/d644dc277f1a.jpg",
      "/remote-cache/928bd23b8cdc.jpg",
      "/remote-cache/a920e3e5782b.jpg",
    ],
    description: "Fluid satin shirt with deep cuffs and minimal placket.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "p-14",
    name: "Wool Blend Overcoat",
    brand: "Lune Archive",
    price: 510,
    condition: "Thrifted",
    category: "Outerwear",
    image:
      "/remote-cache/c17972073df1.jpg",
    gallery: [
      "/remote-cache/c17972073df1.jpg",
      "/remote-cache/a0e3decb2ff7.jpg",
      "/remote-cache/2a9480d06945.jpg",
    ],
    description: "Longline wool overcoat with clean lapel and hidden buttons.",
    sizes: ["S", "M", "L"],
  },
  {
    id: "p-15",
    name: "Technical Track Pants",
    brand: "Urban Metric",
    price: 118,
    condition: "New",
    category: "Bottoms",
    image:
      "/remote-cache/4d567033c17b.jpg",
    gallery: [
      "/remote-cache/4d567033c17b.jpg",
      "/remote-cache/f65dbce16727.jpg",
      "/remote-cache/a90b5af1ac34.jpg",
    ],
    description: "Lightweight technical pants for gym and travel styling.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "p-16",
    name: "Minimal Leather Belt",
    brand: "Studio Vero",
    price: 72,
    condition: "New",
    category: "Accessories",
    image:
      "/remote-cache/36dc2258035a.jpg",
    gallery: [
      "/remote-cache/36dc2258035a.jpg",
      "/remote-cache/a87237477d44.jpg",
      "/remote-cache/797b92ca94ed.jpg",
    ],
    description: "Refined full-grain leather belt with matte hardware buckle.",
    sizes: ["75", "80", "85", "90"],
  },
];

export const WARDROBE_MOCK: WardrobeItem[] = [
  {
    id: "w-1",
    name: "White Oxford Shirt",
    image:
      "/remote-cache/454cf807900c.jpg",
    tags: ["shirt", "formal", "minimal"],
  },
  {
    id: "w-2",
    name: "Black Sneakers",
    image:
      "/remote-cache/373053399b12.jpg",
    tags: ["sneakers", "casual", "travel"],
  },
  {
    id: "w-3",
    name: "Camel Trench",
    image:
      "/remote-cache/2a9480d06945.jpg",
    tags: ["jacket", "luxury", "formal"],
  },
  {
    id: "w-4",
    name: "Navy Pleated Pants",
    image:
      "/remote-cache/a90b5af1ac34.jpg",
    tags: ["bottoms", "formal", "minimal"],
  },
  {
    id: "w-5",
    name: "Grey Hoodie",
    image:
      "/remote-cache/39c7b050728d.jpg",
    tags: ["tops", "casual", "streetwear"],
  },
  {
    id: "w-6",
    name: "Vintage Black Boots",
    image:
      "/remote-cache/dff3f00a75d5.jpg",
    tags: ["shoes", "party", "vintage"],
  },
];

export const MOCK_USER: MockUser = {
  name: "Avery Monroe",
  email: "avery@example.com",
  avatar:
    "/remote-cache/0c04cb9ea234.jpg",
};
