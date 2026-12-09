import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import {
  ProductMark,
  ProductVisual,
} from "@/components/sections/product-visual";
import { cn } from "@/lib/utils";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Column spans on large screens, alternating wide and narrow tiles. */
const featuredSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function FeaturedGrid({
  products,
  compact,
}: {
  products: Product[];
  /** Equal, shorter tiles, for "more products" rows. */
  compact?: boolean;
}) {
  return (
    <RevealGroup
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4"
      stagger={0.08}
    >
      {products.map((product, i) => (
        <RevealItem
          key={product.slug}
          className={
            compact ? "lg:col-span-4" : featuredSpans[i % featuredSpans.length]
          }
        >
          <FeaturedTile
            product={product}
            className={
              compact ? "h-[400px] sm:h-[420px] lg:h-[440px]" : undefined
            }
            priority={!compact && i < 2}
          />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function FeaturedTile({
  product,
  className,
  priority,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/work/${product.slug}`}
      className={cn(
        "group relative isolate block h-[440px] sm:h-[500px] lg:h-[540px] overflow-hidden rounded-[28px] ring-1 ring-black/[0.04]",
        className,
      )}
      style={{ backgroundColor: product.tint }}
    >
      <div className="absolute inset-x-0 bottom-0 top-[26%]">
        <ProductVisual product={product} priority={priority} />
      </div>
      <div
        className={cn(
          "relative z-10 flex items-start justify-between gap-4 p-6 sm:p-8",
          product.onDark ? "text-white" : "text-ink",
        )}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <ProductMark product={product} size={48} className="shadow-sm" />
          <div className="min-w-0">
            <h3 className="font-sans text-[20px] sm:text-[22px] font-semibold tracking-tight leading-tight">
              {product.name}
            </h3>
            <p
              className={cn(
                "mt-0.5 text-[13.5px] sm:text-[14px] leading-snug",
                product.onDark ? "text-white/70" : "text-ink-muted",
              )}
            >
              {product.tagline}
            </p>
          </div>
        </div>
        <ArrowBadge />
      </div>
    </Link>
  );
}

export function MoreGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-7 sm:gap-x-4 sm:gap-y-9">
      {products.map((product) => (
        <MoreTile key={product.slug} product={product} />
      ))}
    </div>
  );
}

/**
 * Every secondary product gets the same treatment: its app icon, large, on
 * its own colour, with a line saying what it does. Real screenshots are
 * reserved for the featured products, which all have them.
 */
function MoreTile({ product }: { product: Product }) {
  const live = product.siteLive !== false;
  const inner = (
    <>
      <div
        className="relative isolate flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[22px] sm:rounded-[26px] ring-1 ring-black/[0.04]"
        style={{ backgroundColor: product.tint }}
      >
        <ProductMark
          product={product}
          size={112}
          fluid
          className={cn(
            "h-[38%] w-auto aspect-square shadow-[0_24px_48px_-20px_rgba(15,23,42,0.45)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04]",
            // A full app icon carries its own shape; no white card behind it.
            product.logo && !product.logoPadded && "bg-transparent",
            // Keep a dark icon visible on a dark tile.
            isDark(product.tint) && "ring-white/15",
          )}
        />
        {product.status ? (
          <span className="absolute left-3 top-3 sm:left-4 sm:top-4 z-10 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-medium text-ink shadow-sm">
            {product.status}
          </span>
        ) : null}
        {live ? (
          <span className="absolute right-3 top-3 sm:right-4 sm:top-4 z-10 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <ArrowBadge />
          </span>
        ) : null}
      </div>
      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <span className="text-[15px] sm:text-[16px] font-medium tracking-tight text-ink truncate transition-colors group-hover:text-brand">
          {product.name}
        </span>
        <span className="hidden sm:inline shrink-0 text-[12px] text-ink-subtle">
          {product.platforms.join(" · ")}
        </span>
      </div>
      <p className="mt-1 text-[13px] sm:text-[13.5px] leading-snug text-ink-muted">
        {product.tagline}
      </p>
    </>
  );

  // Not linked until the product's site is up, so nobody hits a dead page.
  if (!live) return <div>{inner}</div>;
  return (
    <a
      href={product.link}
      target="_blank"
      rel="noreferrer noopener"
      className="group block"
    >
      {inner}
    </a>
  );
}

function ArrowBadge() {
  return (
    <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-black/5 transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
      <ArrowUpRight
        size={16}
        strokeWidth={2}
        className="transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px"
      />
    </span>
  );
}

/** Whether a hex colour is dark enough to need light edges on top of it. */
function isDark(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 90;
}
