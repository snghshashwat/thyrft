"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Trash2, Upload } from "lucide-react";

import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppState } from "@/hooks/use-app-state";

export default function WardrobePage() {
  const { wardrobe, addWardrobeItem, removeWardrobeItem } = useAppState();
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) return;

    addWardrobeItem({
      id: crypto.randomUUID(),
      name,
      image:
        image.trim() ||
        "/remote-cache/185be5f54946.jpg",
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });

    setName("");
    setImage("");
    setTags("");
  };

  return (
    <div className="space-y-12">
      <div className="space-y-3 border-b border-black/10 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Wardrobe Input
        </p>
        <h1 className="text-5xl leading-[0.92] sm:text-6xl">
          Your Closet, Digitized
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-black/10 bg-white/70 p-6 md:p-8"
      >
        <div className="grid gap-3 md:grid-cols-3">
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Item name (e.g. Pleated skirt)"
            className="bg-white"
          />
          <Input
            value={image}
            onChange={(event) => setImage(event.target.value)}
            placeholder="Image URL (optional)"
            className="bg-white"
          />
          <Input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            placeholder="Tags: shirt, casual, vintage"
            className="bg-white"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
          <Button type="submit" className="rounded-full">
            <Upload className="mr-2 h-4 w-4" /> Add Item
          </Button>
          <label className="cursor-pointer rounded-full border border-neutral-300 px-4 py-2">
            Mock Upload
            <input type="file" className="hidden" />
          </label>
        </div>
      </form>

      {wardrobe.length === 0 ? (
        <EmptyState
          title="Your wardrobe is empty"
          description="Upload your staples to unlock stronger outfit and purchase recommendations."
          ctaLabel="Start Swiping"
          ctaHref="/discover"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wardrobe.map((item) => (
            <div
              key={item.id}
              className="space-y-3 border border-black/10 bg-white p-3 shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={900}
                height={1200}
                className="h-64 w-full rounded-2xl object-cover"
              />
              <h3 className="font-medium text-neutral-900">{item.name}</h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <Button
                variant="ghost"
                className="w-full justify-start text-rose-600"
                onClick={() => removeWardrobeItem(item.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Remove
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
