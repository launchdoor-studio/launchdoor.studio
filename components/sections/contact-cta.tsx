import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/site";

/** Closing call to action: a plain dark panel that bookends the hero. */
export function ContactCTA() {
  return (
    <section className="py-14 md:py-24">
      <Container>
        <Reveal>
          <div className="rounded-[24px] sm:rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10 sm:py-16 md:px-14 md:py-20">
            <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-white">
              Tell us what <span className="italic">you’re building.</span>
            </h2>

            <div className="mt-10 flex flex-col gap-8 border-t border-white/10 pt-8 md:mt-14 md:flex-row md:items-center md:justify-between">
              <p className="max-w-md text-[15px] sm:text-[16px] leading-relaxed text-white/60">
                An idea, a product, or a problem worth solving. We’ll tell you
                honestly whether we’re the right team.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[14px] font-medium text-ink transition-colors hover:bg-brand-50"
                >
                  Start a project
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={15} strokeWidth={2} />
                  </span>
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[14px] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                >
                  or email {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
