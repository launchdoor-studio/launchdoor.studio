import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { featuredProducts, products } from "@/data/products";
import { FeaturedGrid } from "@/components/sections/product-tiles";
import { Reveal } from "@/components/motion/reveal";

export function FeaturedWork() {
  return (
    <section className="py-14 md:py-28">
      <Container>
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8">
          <SectionHeader
            eyebrow="Built inside the studio"
            title={
              <>
                Products we{" "}
                <span className="font-display italic font-semibold">ship</span>{" "}
                and run.
              </>
            }
          />
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink hover:text-brand transition-colors"
          >
            All {products.length} products
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </Reveal>

        <div className="mt-10 md:mt-14">
          <FeaturedGrid products={featuredProducts} />
        </div>
      </Container>
    </section>
  );
}
