"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/** A "Start a project" pill that appears once the reader is past the hero. */
export function FloatingCTA() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >
        document.documentElement.scrollHeight - 700;
      setShown(window.scrollY > 700 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;

  return (
    <AnimatePresence>
      {shown ? (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-[13.5px] font-medium text-white shadow-[0_16px_40px_-12px_rgba(15,23,42,0.55)] ring-1 ring-white/10 hover:bg-ink-soft transition-colors"
          >
            Start a project
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </span>
          </Link>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
