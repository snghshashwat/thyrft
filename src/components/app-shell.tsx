"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { AuthModal } from "@/components/auth-modal";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { OnboardingModal } from "@/components/onboarding-modal";
import { PageTransition } from "@/components/page-transition";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isDiscover = pathname === "/discover";
  const isProductDetail =
    pathname.startsWith("/products/") && pathname !== "/products";

  return (
    <>
      <Navbar />
      <AuthModal />
      <OnboardingModal />
      <PageTransition>
        <main
          className={
            isHome || isDiscover || isProductDetail
              ? "w-full flex-1"
              : "mx-auto w-full max-w-[1400px] flex-1 px-4 py-10 md:px-10 md:py-12"
          }
        >
          {children}
        </main>
      </PageTransition>
      <Footer />
    </>
  );
}
