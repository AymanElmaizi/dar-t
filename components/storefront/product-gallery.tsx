"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Product } from "@/types/database";
import { cn } from "@/lib/utils";

export function ProductGallery({ product, locale }: { product: Product; locale: Locale }) {
  const images = product.product_images ?? [];
  const [active, setActive] = useState(images[0]);
  const title = locale === "ar" ? product.title_ar : product.title_fr;

  if (!active) {
    return <div className="aspect-[4/5] bg-[color:var(--surface-muted)] moroccan-corners" />;
  }

  return (
    <div className="grid gap-3">
      <div className="stitched-frame relative aspect-[4/5] overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.995 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={active.url}
              alt={(locale === "ar" ? active.alt_ar : active.alt_fr) ?? title}
              fill
              sizes="(max-width: 768px) 100vw, 46vw"
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {images.length > 1 ? (
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {images.map((image) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActive(image)}
              className={cn(
                "relative h-20 w-16 shrink-0 overflow-hidden border bg-[color:var(--surface-muted)] moroccan-corners-sm transition",
                active.id === image.id ? "border-[color:var(--gold)]" : "border-[color:var(--line)]"
              )}
              aria-label="Select image"
            >
              <Image src={image.url} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
