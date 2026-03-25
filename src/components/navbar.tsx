"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { type FormEvent, useEffect, useMemo, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppState } from "@/hooks/use-app-state";
import { CATALOG } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const links = [
  { href: "/products", label: "Shop" },
  { href: "/discover", label: "Discover" },
  { href: "/suggestions", label: "Suggestions" },
  { href: "/wardrobe", label: "Wardrobe" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Cart" },
];

const shopMenu = {
  men: ["Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"],
  women: [
    "Dresses",
    "Tops",
    "Bottoms",
    "Outerwear",
    "Shoes",
    "Knitwear",
    "Accessories",
  ],
};

function categoryHref(segment: "men" | "women", category: string) {
  return `/products?segment=${segment}&category=${encodeURIComponent(category)}`;
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOverImageSection, setIsOverImageSection] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopOpenMobile, setShopOpenMobile] = useState(false);
  const { search, setSearch, cart, user, setAuthDialogOpen, signOutMock } =
    useAppState();
  const regularLinks = links.filter((link) => link.label !== "Shop");

  const categoryPreviews = useMemo(() => {
    const map: Record<string, string> = {};
    for (const product of CATALOG) {
      if (!map[product.category]) {
        map[product.category] = product.image;
      }
    }
    return map;
  }, []);

  useEffect(() => {
    const updateOverlayMode = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-nav-overlay="true"]'),
      );
      const navProbe = 96;
      const overImage = sections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= navProbe && rect.bottom >= navProbe * 0.6;
      });
      setIsOverImageSection(overImage);
    };

    updateOverlayMode();
    window.addEventListener("scroll", updateOverlayMode, { passive: true });
    window.addEventListener("resize", updateOverlayMode);

    return () => {
      window.removeEventListener("scroll", updateOverlayMode);
      window.removeEventListener("resize", updateOverlayMode);
    };
  }, [pathname]);

  const isOverMedia = isOverImageSection;

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/products");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        isOverMedia
          ? "pointer-events-none border-b border-transparent bg-transparent"
          : "border-b border-black/10 bg-white/95 backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-4 py-5 md:px-10">
        <div
          className={cn(
            "flex items-center justify-between gap-4",
            isOverMedia && "text-white",
          )}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={cn(
                "pointer-events-auto flex h-10 w-10 items-center justify-center border md:hidden",
                isOverMedia
                  ? "border-white/45 text-white"
                  : "border-black/15 text-neutral-900",
              )}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <Link
              href="/"
              className={cn(
                "pointer-events-auto font-serif text-xl font-bold uppercase tracking-[0.2em] sm:text-2xl",
                isOverMedia
                  ? "text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                  : "text-neutral-900",
              )}
            >
              THRYFT
            </Link>
          </div>

          <form
            onSubmit={submitSearch}
            className={cn(
              "hidden w-full max-w-lg items-center gap-2 px-4 py-2 md:flex",
              isOverMedia
                ? "pointer-events-none opacity-0"
                : "border border-black/15 bg-white",
            )}
          >
            <Search className="h-4 w-4 text-neutral-400" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              className="h-8 border-0 bg-transparent px-0 text-sm tracking-wide shadow-none focus-visible:ring-0"
            />
          </form>

          <div className="flex items-center gap-2">
            <Link
              href="/cart"
              className={cn(
                "pointer-events-auto relative p-2.5 transition",
                isOverMedia
                  ? "border border-white/45 text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] hover:bg-white/12"
                  : "border border-black/15 hover:bg-neutral-50",
              )}
            >
              <ShoppingBag className="h-4 w-4" />
              {cart.length > 0 ? (
                <span
                  className={cn(
                    "absolute -right-1 -top-1 rounded-full px-1.5 text-[10px]",
                    isOverMedia ? "bg-white text-black" : "bg-black text-white",
                  )}
                >
                  {cart.length}
                </span>
              ) : null}
            </Link>

            {user ? (
              <button
                type="button"
                onClick={signOutMock}
                className={cn(
                  "pointer-events-auto hidden items-center gap-2 px-2 py-1 sm:flex",
                  isOverMedia
                    ? "border border-white/35"
                    : "border border-black/15",
                )}
              >
                <Avatar className="h-7 w-7">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm text-neutral-700 sm:inline">
                  {user.name}
                </span>
              </button>
            ) : (
              <Button
                onClick={() => setAuthDialogOpen(true)}
                className={cn(
                  "pointer-events-auto hidden h-10 px-4 text-[12px] font-semibold uppercase tracking-[0.2em] sm:flex sm:px-5",
                  isOverMedia
                    ? "border border-white/45 bg-black/20 text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] hover:bg-black/30"
                    : "bg-neutral-900 text-white hover:bg-neutral-700",
                )}
              >
                Log In / Sign Up
              </Button>
            )}
          </div>
        </div>

        <form
          onSubmit={submitSearch}
          className={cn(
            "flex items-center gap-2 px-3 py-2 md:hidden",
            isOverMedia
              ? "pointer-events-none opacity-0"
              : "border border-black/15 bg-white",
          )}
        >
          <Search className="h-4 w-4 text-neutral-400" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            className="h-7 border-0 bg-transparent px-0 text-sm tracking-wide shadow-none focus-visible:ring-0"
          />
        </form>

        <nav
          className={cn(
            "relative hidden flex-wrap items-center gap-x-5 gap-y-2 pt-3 md:flex",
            isOverMedia
              ? "pointer-events-auto border-t border-white/30"
              : "border-t border-black/10",
          )}
        >
          <div className="group relative">
            <button
              type="button"
              onClick={() => setShopOpenMobile((open) => !open)}
              className={cn(
                "flex items-center gap-1 text-[13px] font-bold uppercase tracking-[0.18em] transition md:hidden",
                pathname === "/products" || pathname.startsWith("/products/")
                  ? isOverMedia
                    ? "text-white underline underline-offset-[8px] [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                    : "font-medium text-neutral-900 underline underline-offset-[8px]"
                  : isOverMedia
                    ? "text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                    : "text-neutral-500",
              )}
            >
              Shop
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  shopOpenMobile && "rotate-180",
                )}
              />
            </button>

            <Link
              href="/products"
              className={cn(
                "hidden text-[13px] font-bold uppercase tracking-[0.18em] transition md:inline-block",
                pathname === "/products" || pathname.startsWith("/products/")
                  ? isOverMedia
                    ? "text-white underline underline-offset-[8px] [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                    : "font-medium text-neutral-900 underline underline-offset-[8px]"
                  : isOverMedia
                    ? "text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] hover:text-white"
                    : "text-neutral-500 hover:text-neutral-800",
              )}
            >
              Shop
            </Link>

            <div className="pointer-events-none invisible absolute left-1/2 top-full z-[60] mt-4 w-[min(1120px,calc(100vw-2rem))] -translate-x-1/2 border border-black/10 bg-white/95 p-6 opacity-0 shadow-[0_18px_50px_rgba(0,0,0,0.15)] backdrop-blur-sm transition md:block group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-8 text-black">
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Men
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {shopMenu.men.map((category) => (
                      <Link
                        key={`men-${category}`}
                        href={categoryHref("men", category)}
                        className="flex items-center gap-2 p-1.5 transition hover:bg-neutral-100"
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-neutral-200">
                          <Image
                            src={categoryPreviews[category] || CATALOG[0].image}
                            alt={category}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <span className="text-sm uppercase tracking-[0.12em] text-neutral-700">
                          {category}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Women
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {shopMenu.women.map((category) => (
                      <Link
                        key={`women-${category}`}
                        href={categoryHref("women", category)}
                        className="flex items-center gap-2 p-1.5 transition hover:bg-neutral-100"
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-neutral-200">
                          <Image
                            src={categoryPreviews[category] || CATALOG[0].image}
                            alt={category}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <span className="text-sm uppercase tracking-[0.12em] text-neutral-700">
                          {category}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {regularLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[13px] font-bold uppercase tracking-[0.18em] transition",
                pathname === link.href
                  ? isOverMedia
                    ? "text-white underline underline-offset-[8px] [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                    : "font-medium text-neutral-900 underline underline-offset-[8px]"
                  : isOverMedia
                    ? "text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] hover:text-white"
                    : "text-neutral-500 hover:text-neutral-800",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {mobileMenuOpen ? (
          <div className="space-y-4 border-t border-black/10 pt-4 md:hidden">
            <button
              type="button"
              onClick={() => setShopOpenMobile((open) => !open)}
              className="flex w-full items-center justify-between text-[13px] font-bold uppercase tracking-[0.18em] text-neutral-800"
            >
              Shop
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  shopOpenMobile && "rotate-180",
                )}
              />
            </button>

            {shopOpenMobile ? (
              <div className="space-y-4 border border-black/10 bg-white p-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Men
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {shopMenu.men.map((category) => (
                      <Link
                        key={`mobile-drawer-men-${category}`}
                        href={categoryHref("men", category)}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-xs uppercase tracking-[0.14em] text-neutral-700"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Women
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {shopMenu.women.map((category) => (
                      <Link
                        key={`mobile-drawer-women-${category}`}
                        href={categoryHref("women", category)}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-xs uppercase tracking-[0.14em] text-neutral-700"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-3">
              {regularLinks.map((link) => (
                <Link
                  key={`mobile-drawer-${link.href}`}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
