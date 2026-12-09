import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/reveal";
import { services } from "@/data/services";
import { productsBySlug, products, type Product } from "@/data/products";
import {
  ProductMark,
  ProductVisual,
} from "@/components/sections/product-visual";
import { cn } from "@/lib/utils";

/**
 * Each service is shown with real work of that kind, so the card is proof
 * rather than decoration. MVP launches shows everything shipped so far.
 */
const layout: Record<
  string,
  { product?: string; span: string; visual: string }
> = {
  "web-development": {
    product: "cairnly",
    span: "lg:col-span-7",
    visual: "h-[240px] sm:h-[280px]",
  },
  "mobile-apps": {
    product: "steepr",
    span: "lg:col-span-5",
    visual: "h-[240px] sm:h-[280px]",
  },
  "ai-systems": {
    product: "botttle",
    span: "lg:col-span-4",
    visual: "h-[200px] sm:h-[220px]",
  },
  "mvp-launches": {
    span: "lg:col-span-4",
    visual: "h-[200px] sm:h-[220px]",
  },
  "dedicated-build-partner": {
    product: "yard",
    span: "lg:col-span-4",
    visual: "h-[200px] sm:h-[220px]",
  },
};

const shipped = products.filter((p) => p.status !== "Coming soon" && p.logo);

export function ServicesGrid() {
  return (
    <section className="py-14 md:py-28">
      <Container>
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8">
          <SectionHeader
            eyebrow="What we do"
            title={
              <>
                The whole product,{" "}
                <span className="font-display italic font-semibold">
                  not a slice of it
                </span>
                .
              </>
            }
            description="Design, engineering, AI, and launch, in one team. Nothing gets lost in a handoff."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink hover:text-brand transition-colors"
          >
            All services
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </Reveal>

        <RevealGroup className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4">
          {services.map((service) => {
            const l = layout[service.slug];
            if (!l) return null;
            return (
              <RevealItem key={service.slug} className={l.span}>
                <Link
                  href={`/services/${service.slug}`}
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-[24px] bg-surface-raised p-6 sm:p-7 ring-1 ring-black/[0.06] transition-shadow hover:shadow-raised",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-sans text-[18px] sm:text-[19px] font-medium tracking-tight text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 max-w-[46ch] text-[13.5px] sm:text-[14px] leading-relaxed text-ink-muted">
                        {service.summary}
                      </p>
                    </div>
                    <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-ink ring-1 ring-black/5 transition-colors group-hover:bg-ink group-hover:text-white">
                      <ArrowUpRight size={15} strokeWidth={2} />
                    </span>
                  </div>
                  <div className="mt-6 sm:mt-8 flex flex-1 flex-col justify-end">
                    {l.product && productsBySlug[l.product] ? (
                      <Work
                        product={productsBySlug[l.product]}
                        className={l.visual}
                      />
                    ) : (
                      <Shipped className={l.visual} />
                    )}
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}

/** A real product in its own tinted frame, with a caption naming it. */
function Work({ product, className }: { product: Product; className: string }) {
  return (
    <figure>
      <div
        className={cn("relative overflow-hidden rounded-[16px]", className)}
        style={{ backgroundColor: product.tint }}
      >
        <ProductVisual
          product={product}
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
      </div>
      <figcaption className="mt-3 flex items-center gap-2 text-[12.5px] text-ink-muted">
        <ProductMark product={product} size={20} />
        <span className="font-medium text-ink">{product.name}</span>
        <span aria-hidden>·</span>
        <span>{product.platforms.join(", ")}</span>
      </figcaption>
    </figure>
  );
}

/** Every product the studio has shipped, as a grid of app icons. */
function Shipped({ className }: { className: string }) {
  return (
    <figure>
      <div
        className={cn(
          "flex items-center justify-center rounded-[16px] bg-surface-sunken/70 p-5",
          className,
        )}
      >
        <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
          {shipped.slice(0, 10).map((p) => (
            <ProductMark key={p.slug} product={p} size={40} />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-[12.5px] text-ink-muted">
        <span className="font-medium text-ink">{shipped.length} products</span>{" "}
        shipped by the studio
      </figcaption>
    </figure>
  );
}
