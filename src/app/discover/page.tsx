import { SwipeDeckV2 } from "@/components/swipe-deck-v2";
import { WardrobeSwipeDeckV2 } from "@/components/wardrobe-swipe-deck-v2";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DiscoverPage() {
  return (
    <section className="w-full bg-neutral-950 pb-6">
      <div className="mx-auto w-full max-w-[1500px] px-4 pb-4 pt-7 sm:px-8 md:px-12">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/70">
          Swipe Discovery
        </p>
        <h1 className="mt-2 max-w-3xl text-4xl leading-[0.92] text-white sm:text-5xl md:text-6xl">
          Your Daily Style Queue
        </h1>
      </div>

      <Tabs defaultValue="products" className="gap-0">
        <TabsList className="mx-4 mb-4 max-w-max overflow-x-auto border border-white/35 bg-black/40 p-1 text-white backdrop-blur-sm sm:mx-8 md:mx-12">
          <TabsTrigger
            value="products"
            className="text-white/75 data-[state=active]:bg-white data-[state=active]:text-black"
          >
            Product Swipe
          </TabsTrigger>
          <TabsTrigger
            value="clothes"
            className="text-white/75 data-[state=active]:bg-white data-[state=active]:text-black"
          >
            Clothes Swipe
          </TabsTrigger>
        </TabsList>
        <TabsContent value="products" className="mt-0">
          <SwipeDeckV2 />
        </TabsContent>
        <TabsContent value="clothes" className="mt-0 px-4 sm:px-8 md:px-12">
          <WardrobeSwipeDeckV2 />
        </TabsContent>
      </Tabs>
    </section>
  );
}
