import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  featuredProducts,
  productsBySlug,
  type Product,
} from "@/data/products";
import { ContactCTA } from "@/components/sections/contact-cta";
import {
  ProductMark,
  ProductVisual,
} from "@/components/sections/product-visual";
import { FeaturedGrid } from "@/components/sections/product-tiles";
import { cn } from "@/lib/utils";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProducts.map((p) => ({ slug: p.slug }));
}

function getProduct(slug: string) {
  const product = productsBySlug[slug];
  return product?.detail
    ? (product as Product & { detail: NonNullable<Product["detail"]> })
    : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.tagline}`,
    description: product.detail.overview,
    alternates: { canonical: `/work/${product.slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const { detail } = product;
  const host = new URL(product.link).host.replace(/^www\./, "");

  return (
    <>
      <section className="pt-10 sm:pt-12 md:pt-16">
        <Container>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[13.5px] text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={2} />
            Studio products
          </Link>

          <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5 min-w-0">
              <ProductMark product={product} size={72} className="shadow-sm" />
              <div className="min-w-0">
                <h1 className="text-display-lg leading-[1.02] break-words">
                  {product.name}
                </h1>
                <p className="mt-1.5 font-display italic font-semibold text-[19px] sm:text-[22px] text-ink-muted leading-snug">
                  {product.tagline}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {product.platforms.map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-surface-raised ring-1 ring-surface-border px-3 py-1.5 text-[12.5px] text-ink-muted"
                >
                  {p}
                </span>
              ))}
              <a
                href={product.link}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-ink-soft transition-colors"
              >
                {host}
                <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="pt-8 md:pt-12">
        <Container>
          <div
            className={cn(
              "group relative isolate sm:h-[560px] lg:h-[640px] overflow-hidden rounded-[24px] sm:rounded-[32px] ring-1 ring-black/[0.04]",
              product.visual.kind === "phones" ? "h-[440px]" : "h-[300px]",
            )}
            style={{ backgroundColor: product.tint }}
          >
            <div
              className={cn(
                "absolute inset-x-0 bottom-0 top-[8%] mx-auto",
                product.visual.kind === "phones"
                  ? "max-w-[760px]"
                  : "max-w-[1100px]",
              )}
            >
              <ProductVisual
                product={product}
                sizes="(min-width: 1280px) 1100px, 100vw"
                priority
              />
            </div>
          </div>
          <p className="mt-8 md:mt-10 max-w-3xl text-[17px] sm:text-[19px] leading-relaxed text-ink text-pretty">
            {detail.overview}
          </p>
        </Container>
      </section>

      {detail.gallery.length > 1 ? <Gallery product={product} /> : null}

      <section className="py-14 md:py-20">
        <Container>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {detail.features.map((f, i) => (
              <li
                key={f.title}
                className="rounded-2xl bg-surface-raised ring-1 ring-surface-border p-5 sm:p-6"
              >
                <span className="font-mono text-[11.5px] text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[16px] font-medium tracking-tight text-ink">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                  {f.description}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-10 md:mt-14 flex flex-wrap gap-x-10 gap-y-5">
            {detail.stack.map((group) => (
              <div key={group.label} className="flex flex-col gap-2">
                <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-subtle">
                  {group.label}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-surface-raised ring-1 ring-surface-border px-2.5 py-1 text-[12.5px] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <OtherProducts currentSlug={product.slug} />
      <ContactCTA />
    </>
  );
}

function Gallery({
  product,
}: {
  product: Product & { detail: NonNullable<Product["detail"]> };
}) {
  return (
    <section className="pt-12 md:pt-16">
      <Container>
        <div className="-mx-5 px-5 scroll-px-5 sm:-mx-6 sm:px-6 sm:scroll-px-6 lg:mx-0 lg:px-0 lg:scroll-px-0 flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:thin]">
          {product.detail.gallery.map((shot) => {
            const portrait = shot.height > shot.width;
            return (
              <div
                key={shot.src}
                className={cn(
                  "relative shrink-0 snap-start overflow-hidden rounded-[22px] ring-1 ring-black/[0.06]",
                  portrait
                    ? "h-[440px] sm:h-[560px]"
                    : "h-[240px] sm:h-[420px] lg:h-[560px]",
                )}
                style={{
                  aspectRatio: `${shot.width} / ${shot.height}`,
                  backgroundColor: product.tint,
                }}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes={
                    portrait ? "280px" : "(min-width: 1024px) 1060px, 90vw"
                  }
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function OtherProducts({ currentSlug }: { currentSlug: string }) {
  const i = featuredProducts.findIndex((p) => p.slug === currentSlug);
  const others = [1, 2, 3].map(
    (n) => featuredProducts[(i + n) % featuredProducts.length],
  );
  return (
    <section className="py-12 md:py-20 border-t border-surface-border">
      <Container>
        <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
          <h2 className="text-display-md">More from Launchdoor</h2>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[13.5px] text-ink-muted hover:text-brand transition-colors"
          >
            All products
            <ArrowUpRight size={14} strokeWidth={2} />
          </Link>
        </div>
        <FeaturedGrid products={others} compact />
      </Container>
    </section>
  );
}
