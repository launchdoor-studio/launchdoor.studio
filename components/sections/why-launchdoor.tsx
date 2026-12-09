import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { whyLaunchdoor } from "@/data/capabilities";

export function WhyLaunchdoor() {
  return (
    <section className="py-14 md:py-28">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-5">
            <Reveal className="md:sticky md:top-28">
              <SectionHeader
                eyebrow="Why Launchdoor"
                title={
                  <>
                    Engineering partners who{" "}
                    <span className="font-display italic font-semibold">
                      actually ship
                    </span>
                    .
                  </>
                }
                description="We run our own products, so we build yours the way we'd want ours built."
              />
            </Reveal>
          </div>

          <RevealGroup
            className="md:col-span-7 border-t border-surface-border"
            stagger={0.05}
          >
            {whyLaunchdoor.map((item, i) => (
              <RevealItem key={item}>
                <div className="group flex items-baseline gap-5 sm:gap-7 border-b border-surface-border py-5 sm:py-6">
                  <span className="font-mono text-[12px] text-ink-subtle transition-colors group-hover:text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[18px] sm:text-[22px] font-medium tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1.5">
                    {item}
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
