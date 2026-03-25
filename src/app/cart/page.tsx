"use client";

import Link from "next/link";
import Image from "next/image";

import { EmptyState } from "@/components/empty-state";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAppState } from "@/hooks/use-app-state";

export default function CartPage() {
  const { cart, removeFromCart } = useAppState();
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="space-y-10">
      <div className="space-y-3 border-b border-black/10 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Cart
        </p>
        <h1 className="text-5xl leading-[0.92] sm:text-6xl">Your Selection</h1>
      </div>

      {cart.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="When you find something worth owning, add it here from discovery or product pages."
          ctaLabel="Browse Products"
          ctaHref="/products"
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border border-black/10 bg-white p-3"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={300}
                  height={360}
                  className="h-24 w-20 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                    {item.brand}
                  </p>
                  <h3 className="truncate text-lg text-neutral-900">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-600">${item.price}</p>
                </div>
                <Button variant="ghost" onClick={() => removeFromCart(item.id)}>
                  Remove
                </Button>
              </div>
            ))}
          </div>

          <aside className="h-fit border border-black/10 bg-white p-6">
            <h3 className="text-3xl">Summary</h3>
            <div className="mt-5 space-y-2 text-sm">
              <div className="flex items-center justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Shipping</span>
                <span>$15</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-3 text-base font-medium text-neutral-900">
                <span>Total</span>
                <span>${subtotal + 15}</span>
              </div>
            </div>

            <Button className="mt-6 w-full rounded-full">
              Checkout (Mock)
            </Button>
            <Link
              href="/discover"
              className={buttonVariants({
                variant: "outline",
                className: "mt-2 inline-flex w-full rounded-full",
              })}
            >
              Continue Discovering
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
