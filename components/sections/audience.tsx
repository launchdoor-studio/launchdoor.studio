import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { audience } from "@/data/capabilities";

export function Audience() {
  return (
    <section className="py-14 md:py-24 border-t border-surface-border">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Who we work with"
            title={
              <>
                From first line of code to{" "}
                <span className="font-display italic font-semibold">
                  long-term
                </span>{" "}
                partnerships.
              </>
            }
          />
        </Reveal>

        <RevealGroup className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:divide-x divide-surface-border">
          {audience.map((a, i) => (
            <RevealItem
              key={a.title}
              className="border-t border-surface-border py-7 sm:px-6 sm:first:pl-0 lg:border-t-0"
            >
              <span className="font-display italic font-semibold text-[56px] leading-none text-brand/90">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-sans text-[18px] font-medium tracking-tight text-ink">
                {a.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                {a.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
