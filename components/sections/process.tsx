"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { process } from "@/data/capabilities";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function Heading() {
  return (
    <>
      <span className="eyebrow">How we work</span>
      <h2 className="mt-5 text-display-md text-balance">
        One team, every layer.{" "}
        <span className="font-display italic font-semibold">
          Assembled step by step.
        </span>
      </h2>
    </>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(process.length - 1, Math.floor(p * process.length)));
  });

  return (
    <section className="bg-surface-sunken/60">
      {/* Large screens: the section pins while scrolling assembles the stack. */}
      <div ref={ref} className="relative hidden lg:block h-[280vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <Container className="grid grid-cols-12 items-center gap-10">
            <div className="col-span-5">
              <Heading />

              <div className="mt-8 grid grid-cols-4 gap-1.5">
                {process.map((s, i) => (
                  <span
                    key={s.step}
                    className="h-[2px] overflow-hidden rounded-full bg-ink/10"
                  >
                    <motion.span
                      className="block h-full bg-brand"
                      initial={false}
                      animate={{ width: i <= active ? "100%" : "0%" }}
                      transition={{ duration: 0.5, ease }}
                    />
                  </span>
                ))}
              </div>

              <div className="relative mt-8 h-[150px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease }}
                    className="flex gap-5"
                  >
                    <span className="font-display italic font-semibold text-[72px] leading-[0.8] text-brand">
                      {process[active].step}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-sans text-[22px] font-medium tracking-tight text-ink">
                        {process[active].title}
                      </h3>
                      <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-ink-muted">
                        {process[active].description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <ol className="mt-4 border-t border-surface-border">
                {process.map((s, i) => (
                  <li
                    key={s.step}
                    className={cn(
                      "flex items-center gap-4 border-b border-surface-border py-3 text-[14px] transition-colors duration-300",
                      i === active ? "text-ink" : "text-ink-subtle",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11.5px]",
                        i === active && "text-brand",
                      )}
                    >
                      {s.step}
                    </span>
                    {s.title}
                  </li>
                ))}
              </ol>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                Scroll to assemble
              </p>
            </div>

            <div className="col-span-7 flex justify-center">
              <Stack progress={scrollYProgress} active={active} />
            </div>
          </Container>
        </div>
      </div>

      {/* Small screens: the steps as a plain sequence. */}
      <div className="lg:hidden py-14 md:py-20">
        <Container>
          <Reveal>
            <Heading />
          </Reveal>
          <ol className="mt-10 border-t border-surface-border">
            {process.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.05}>
                <li className="flex gap-5 border-b border-surface-border py-6">
                  <span className="font-display italic font-semibold text-[44px] leading-[0.85] text-brand">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-sans text-[18px] font-medium tracking-tight text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                      {s.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Stack */

function Stack({
  progress,
  active,
}: {
  progress: MotionValue<number>;
  active: number;
}) {
  return (
    <div className="relative h-[520px] w-[520px]" style={{ perspective: 1800 }}>
      <div
        className="absolute left-1/2 top-[62%] h-[260px] w-[360px]"
        style={{
          transform: "translate(-50%, -50%) rotateX(56deg) rotateZ(-42deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {process.map((s, i) => (
          <Layer
            key={s.step}
            index={i}
            progress={progress}
            active={i === active}
            done={i < active}
            count={process.length}
          />
        ))}
      </div>
    </div>
  );
}

const LAYER_GAP = 34;

function Layer({
  index,
  progress,
  active,
  done,
  count,
}: {
  index: number;
  progress: MotionValue<number>;
  active: boolean;
  done: boolean;
  count: number;
}) {
  // Each step drops its layer onto the stack just before it becomes active,
  // so the current step is always the one on top. Step 1 is the foundation.
  const t = useTransform(progress, (p) =>
    Math.min(1, Math.max(0, (p * count - (index - 0.6)) / 0.6)),
  );
  const transform = useTransform(
    t,
    (v) => `translateZ(${index * LAYER_GAP + (1 - v) * 220}px)`,
  );
  return (
    <>
      {/* Where the layer will land */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-[18px] border border-dashed border-ink/15"
        style={{ transform: `translateZ(${index * LAYER_GAP}px)` }}
      />
      <motion.div
        className={cn(
          "absolute inset-0 rounded-[18px] border bg-white p-5 transition-[border-color,box-shadow] duration-500",
          active
            ? "border-brand shadow-[0_0_0_4px_rgba(20,93,253,0.12),0_30px_60px_-20px_rgba(20,93,253,0.35)]"
            : "border-ink/15 shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)]",
        )}
        style={{
          transform,
          opacity: t,
          backgroundImage:
            "linear-gradient(to right, rgba(17,24,39,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,39,0.05) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <LayerArt index={index} lit={active || done} />
      </motion.div>
    </>
  );
}

function LayerArt({ index, lit }: { index: number; lit: boolean }) {
  const accent = lit ? "bg-brand" : "bg-ink/20";
  const line = "rounded-full bg-ink/15";
  switch (index) {
    case 0: // Understand: notes and a checklist
      return (
        <div className="flex h-full gap-4">
          <div className="flex w-1/2 flex-col gap-2 rounded-lg bg-amber-100/80 p-3">
            <span className={cn("h-1.5 w-3/4", line)} />
            <span className={cn("h-1.5 w-full", line)} />
            <span className={cn("h-1.5 w-2/3", line)} />
          </div>
          <div className="flex flex-1 flex-col gap-2.5 pt-1">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-3 w-3 rounded-[4px] border",
                    k < 2 && lit ? "border-brand bg-brand" : "border-ink/25",
                  )}
                />
                <span className={cn("h-1.5 flex-1", line)} />
              </div>
            ))}
          </div>
        </div>
      );
    case 1: // Plan: a timeline
      return (
        <div className="flex h-full flex-col justify-center gap-3">
          {[
            [0, 35],
            [20, 45],
            [45, 30],
            [62, 38],
          ].map(([left, width], k) => (
            <div key={k} className="relative h-3.5 rounded-full bg-ink/[0.05]">
              <span
                className={cn(
                  "absolute inset-y-0 rounded-full",
                  k === 0 ? accent : "bg-ink/20",
                )}
                style={{ left: `${left}%`, width: `${width}%` }}
              />
            </div>
          ))}
        </div>
      );
    case 2: // Build: an interface taking shape
      return (
        <div className="flex h-full gap-3">
          <div className="flex w-1/4 flex-col gap-2 rounded-lg bg-ink/[0.05] p-2.5">
            {[0, 1, 2, 3].map((k) => (
              <span
                key={k}
                className={cn(
                  "h-1.5",
                  k === 0 ? accent : "bg-ink/15",
                  "rounded-full",
                )}
              />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <span
              className={cn(
                "h-16 rounded-lg",
                lit ? "bg-brand/15" : "bg-ink/[0.06]",
              )}
            />
            <div className="grid flex-1 grid-cols-3 gap-2">
              {[0, 1, 2].map((k) => (
                <span key={k} className="rounded-lg bg-ink/[0.06]" />
              ))}
            </div>
          </div>
        </div>
      );
    default: // Launch: growth
      return (
        <div className="flex h-full items-end gap-2.5 px-2">
          {[22, 34, 30, 48, 58, 72, 92].map((h, k) => (
            <span
              key={k}
              className={cn(
                "flex-1 rounded-t-md",
                k === 6 ? accent : "bg-ink/15",
              )}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      );
  }
}
