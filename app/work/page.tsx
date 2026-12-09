import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { featuredProducts, moreProducts } from "@/data/products";
import { FeaturedGrid, MoreGrid } from "@/components/sections/product-tiles";
import { ContactCTA } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Studio Products",
  description:
    "Apps and tools built and run by Launchdoor: Tumble, Splashy, Cambium, Botttle, Cairnly, Rezumate, and more.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="pt-12 sm:pt-16 md:pt-24 pb-10 md:pb-14">
        <Container>
          <span className="eyebrow">Studio products</span>
          <h1 className="mt-5 max-w-3xl text-display-lg text-balance">
            Made at{" "}
            <span className="font-display italic font-semibold text-brand">
              Launchdoor
            </span>
            .
          </h1>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <FeaturedGrid products={featuredProducts} />
        </Container>
      </section>

      <section className="pb-16 md:pb-28">
        <Container>
          <div className="flex items-baseline justify-between gap-4 mb-7 md:mb-10">
            <h2 className="text-display-md">More from the studio</h2>
            <span className="text-[14px] text-ink-subtle">
              {moreProducts.length} products
            </span>
          </div>
          <MoreGrid products={moreProducts} />
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
