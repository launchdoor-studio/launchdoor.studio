import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { products } from "@/data/products";

const platforms = ["iOS", "Android", "macOS", "Web"];
const shipped = products.filter((p) => p.status !== "Coming soon").length;

export function Hero() {
  return (
    // An inset dark panel, the same shape as the closing call to action, so
    // the two bookend the page on the light surface.
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative isolate overflow-hidden rounded-[24px] sm:rounded-[32px] bg-ink text-white">
        {/* A painting of a doorway on a misty summit (assets/hero/doorway.webp),
          dithered into the brand palette by scripts/halftone.mjs. Its left
          half is in deep shadow, which is where the text sits. Pixelated so
          the dither stays crisp when scaled. */}
        <Image
          src="/hero/doorway.webp"
          alt=""
          fill
          priority
          unoptimized
          className="-z-10 object-cover object-[30%_center] [image-rendering:pixelated]"
        />
        {/* Extra shade behind the text, in case a crop brings light under it. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent max-sm:via-ink/55"
        />

        <Container>
          <div className="py-20 sm:py-28 xl:py-36">
            <div className="max-w-[760px]">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] sm:text-[12.5px] text-white/85 ring-1 ring-white/25 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Taking on new projects
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="mt-6 sm:mt-7 text-display-xl text-balance text-white">
                  A modern software studio building{" "}
                  <span className="font-display italic font-semibold">
                    products
                  </span>
                  ,{" "}
                  <span className="font-display italic font-semibold">
                    apps
                  </span>
                  , and{" "}
                  <span className="font-display italic font-semibold">
                    AI systems
                  </span>{" "}
                  for businesses that want to move fast.
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 sm:mt-6 max-w-[560px] text-[15px] sm:text-[16.5px] leading-relaxed text-white/80 text-pretty">
                  We help founders and growing businesses turn ideas into
                  polished software, with the same team that ships and runs our
                  own products.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[13.5px] sm:text-[14px] font-medium text-ink transition-colors hover:bg-brand-50"
                  >
                    Start a project
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight size={15} strokeWidth={2} />
                    </span>
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-[11px] text-[13.5px] sm:text-[14px] font-medium text-white ring-1 ring-white/40 transition-colors hover:bg-white/10"
                  >
                    See our products
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <dl className="mt-12 sm:mt-16 grid max-w-[520px] grid-cols-3 divide-x divide-white/25 border-t border-white/25">
                  <Stat value={String(shipped)} label="Products shipped" />
                  <Stat
                    value={String(platforms.length)}
                    label={platforms.join(" · ")}
                  />
                  <Stat value="1" label="Team, idea to launch" />
                </dl>
              </Reveal>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-4 pt-4 first:pl-0">
      <dt className="sr-only">{label}</dt>
      <dd className="font-sans text-[28px] sm:text-[34px] font-semibold leading-none tracking-[-0.04em] text-white">
        {value}
      </dd>
      <dd className="mt-2 text-[12px] sm:text-[12.5px] leading-snug text-white/70">
        {label}
      </dd>
    </div>
  );
}
