import Link from "next/link";

const footerLinks = [
  { href: "/products", label: "Shop" },
  { href: "/discover", label: "Discover" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Cart" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/10 bg-[#f7f7f7]">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-4 py-8 sm:px-8 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">
            THRYFT
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            Curated luxury and thrift fashion discovery.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm uppercase tracking-[0.14em] text-neutral-700">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
