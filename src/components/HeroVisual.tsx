"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HeroVisual() {
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = elRef.current;
    if (!el) return;

    const isDesktop = window.innerWidth >= 768;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: isDesktop ? "top center" : "top 80%",
        end: "bottom top",
        scrub: true,
      },
    });

    // subtle cinematic movement: enter from right, gentle scale and slight rotate
    tl.fromTo(
      el,
      { x: isDesktop ? 120 : 0, y: isDesktop ? 0 : 20, opacity: 0, scale: isDesktop ? 0.98 : 0.99, rotationY: isDesktop ? -6 : 0 },
      { x: 0, y: 0, opacity: 1, scale: 1, rotationY: 0, ease: "power2.out", duration: 1 }
    );

    return () => {
      try {
        const st = tl.scrollTrigger as ( { kill?: () => void } | undefined );
        if (st && typeof st.kill === 'function') st.kill();
        tl.kill();
      } catch {}
    };
  }, []);

  return (
    <div ref={elRef} className="w-full md:w-[520px] md:h-[360px] rounded-2xl overflow-hidden relative shadow-2xl">
      <Image src="/images/hero/tech-repair-hero.png" alt="Tech repair" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
      <div className="absolute bottom-4 right-4 text-xs text-white/80 bg-black/40 px-3 py-1 rounded">Premium visual</div>
    </div>
  );
}
