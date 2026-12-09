import Image from "next/image";
import type { Product, Shot } from "@/data/products";
import { ProductMockup } from "@/components/product-ui";
import { cn } from "@/lib/utils";

/**
 * Pictures a product inside a tile. The parent sets the size, the tint and
 * `group` (for hover); this fills it.
 */
export function ProductVisual({
  product,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: {
  product: Product;
  sizes?: string;
  priority?: boolean;
}) {
  const v = product.visual;
  switch (v.kind) {
    case "phones":
      return <Phones shots={v.shots} priority={priority} />;
    case "window":
      return (
        <Window
          shot={v.shot}
          dark={v.dark}
          native={v.native}
          sizes={sizes}
          priority={priority}
        />
      );
    case "mockup":
      return <MockupWindow product={product} />;
    case "cover":
      return (
        <>
          <Image
            src={v.shot.src}
            alt={v.shot.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {v.overlay ? (
            <div className="absolute left-1/2 top-[22%] w-[34%] max-w-[200px] -translate-x-1/2 transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <Image
                src={v.overlay.src}
                alt={v.overlay.alt}
                width={v.overlay.width}
                height={v.overlay.height}
                sizes="200px"
                className="h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
              />
            </div>
          ) : null}
        </>
      );
    case "art":
      return (
        <div className="absolute inset-0 flex items-center justify-center p-[11%]">
          <Image
            src={v.shot.src}
            alt={v.shot.alt}
            width={v.shot.width}
            height={v.shot.height}
            sizes="320px"
            className="h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-2"
          />
        </div>
      );
    case "wordmark":
      return <Wordmark name={product.name} />;
  }
}

function Phones({ shots, priority }: { shots: Shot[]; priority?: boolean }) {
  const [left, center, right] = shots;
  const phone =
    "absolute overflow-hidden rounded-[18px] sm:rounded-[22px] ring-1 ring-black/10 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.45)] transition-transform duration-500 ease-out";
  return (
    <div className="absolute inset-0">
      {left ? (
        <div
          className={cn(
            phone,
            "left-[8%] top-[22%] w-[30%] -rotate-[7deg] group-hover:-translate-y-2 group-hover:-rotate-[9deg]",
          )}
        >
          <Image
            src={left.src}
            alt={left.alt}
            width={left.width}
            height={left.height}
            sizes="(min-width: 1024px) 220px, 30vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}
      {right ? (
        <div
          className={cn(
            phone,
            "right-[8%] top-[22%] w-[30%] rotate-[7deg] group-hover:-translate-y-2 group-hover:rotate-[9deg]",
          )}
        >
          <Image
            src={right.src}
            alt={right.alt}
            width={right.width}
            height={right.height}
            sizes="(min-width: 1024px) 220px, 30vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}
      {center ? (
        <div
          className={cn(
            phone,
            "left-1/2 top-[6%] w-[36%] -translate-x-1/2 group-hover:-translate-y-2",
          )}
        >
          <Image
            src={center.src}
            alt={center.alt}
            width={center.width}
            height={center.height}
            sizes="(min-width: 1024px) 260px, 36vw"
            priority={priority}
            className="h-auto w-full"
          />
        </div>
      ) : null}
    </div>
  );
}

function Window({
  shot,
  dark,
  native,
  sizes,
  priority,
}: {
  shot: Shot;
  dark?: boolean;
  native?: boolean;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "absolute transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-translate-y-2",
        native
          ? // The capture carries its own transparent shadow margin.
            "left-[6%] top-[11%] w-[114%]"
          : "left-[8%] top-[14%] w-[112%] overflow-hidden rounded-xl ring-1 shadow-[0_40px_80px_-30px_rgba(15,23,42,0.5)]",
        !native && (dark ? "ring-white/10" : "ring-black/10"),
      )}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}

function MockupWindow({ product }: { product: Product }) {
  return (
    <div className="absolute left-[8%] top-[14%] w-[112%] aspect-[16/10] overflow-hidden rounded-xl bg-white ring-1 ring-black/10 shadow-[0_40px_80px_-30px_rgba(15,23,42,0.5)] transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-translate-y-2 flex flex-col">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-surface-border bg-surface">
        <span className="h-2.5 w-2.5 rounded-full bg-surface-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-surface-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-surface-border" />
        <span className="ml-3 font-mono text-[10.5px] text-ink-subtle truncate">
          {new URL(product.link).host.replace(/^www\./, "")}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <ProductMockup slug={product.slug} />
      </div>
    </div>
  );
}

function Wordmark({ name }: { name: string }) {
  const [word, tld] = name.split(".");
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(20,93,253,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="relative flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2.5 w-9 rounded-full bg-brand/25 transition-all duration-500 group-hover:bg-brand/60"
              style={{ transitionDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
        <span className="font-display italic font-semibold text-[34px] sm:text-[40px] leading-none tracking-tight text-ink">
          {word}
          <span className="text-brand">.{tld}</span>
        </span>
      </div>
    </div>
  );
}

export function ProductMark({
  product,
  size = 44,
  fluid,
  className,
}: {
  product: Product;
  /** Pixel size; with `fluid`, only used for image resolution and lettering. */
  size?: number;
  /** Let `className` set the size, so the mark can scale with its container. */
  fluid?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "shrink-0 rounded-[22%] bg-surface-raised ring-1 ring-black/10 overflow-hidden flex items-center justify-center",
        className,
      )}
      style={fluid ? undefined : { width: size, height: size }}
      aria-hidden
    >
      {product.logo ? (
        <Image
          src={product.logo}
          alt=""
          width={size * 2}
          height={size * 2}
          className={
            product.logoPadded
              ? "h-[72%] w-[72%] object-contain"
              : "h-full w-full object-cover"
          }
        />
      ) : (
        <span
          className="font-display italic font-semibold text-brand"
          style={{ fontSize: size * 0.55 }}
        >
          {product.name[0]}
        </span>
      )}
    </div>
  );
}
