"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Fresh reliable ScrollStory implementation
export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Respect reduced motion
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Register plugin (client only)
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const progressEl = progressRef.current;
    if (!section) return;

    const isMobile = window.innerWidth < 768;
    // sectionHeight kept for reference (CSS controls the size via classes)
    const sectionHeight = isMobile ? "280vh" : "350vh"; // eslint-disable-line @typescript-eslint/no-unused-vars

    // Create a timeline controlled by scroll
    const tl = gsap.timeline({
      default: { ease: "power1.out" },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    // Elements
    const device = section.querySelector<HTMLDivElement>(".device");
    const heroImage = section.querySelector<HTMLDivElement>(".hero-image");
    const scan = section.querySelector<HTMLDivElement>(".scan-line");
    const markers = section.querySelectorAll<HTMLDivElement>(".marker");
    const status = section.querySelector<HTMLDivElement>(".status");
    const scene = section.querySelector<HTMLDivElement>(".scene");

    const labelProblem = section.querySelector<HTMLDivElement>(".stage-problem");
    const labelDiag = section.querySelector<HTMLDivElement>(".stage-diagnostic");
    const labelFix = section.querySelector<HTMLDivElement>(".stage-fix");

    // Initial states (cinematic composition)
    if (scene) gsap.set(scene, { perspective: 1000 });
    if (device) gsap.set(device, { x: isMobile ? 0 : -260, y: 40, scale: isMobile ? 0.9 : 0.85, rotationY: 12, rotationX: 6, transformOrigin: "50% 50%" });
    if (heroImage) gsap.set(heroImage, { scale: 1 });
    if (scan) gsap.set(scan, { y: -120, opacity: 0 });
    markers.forEach((m) => gsap.set(m, { scale: 0.6, opacity: 0 }));
    if (status) gsap.set(status, { scale: 0.6, opacity: 0 });
    if (labelProblem) gsap.set(labelProblem, { x: -8, color: "#111827" });
    if (labelDiag) gsap.set(labelDiag, { x: -8, color: "#111827" });
    if (labelFix) gsap.set(labelFix, { x: -8, color: "#111827" });

    // MASTER TIMELINE (single continuous cinematic scene)
    // 0% -> device enters and settles center (PROBLÈME)
    tl.to(device, { x: 0, y: 0, rotationY: 6, rotationX: 3, scale: isMobile ? 0.98 : 1, duration: 1.2 }, 0);
    // subtle camera push
    if (scene) tl.to(scene, { scale: 1.02, duration: 1.2 }, 0);

    // PROBLÈME label emphasis (not a simple fade)
    tl.to(labelProblem, { x: 0, letterSpacing: '1px', duration: 0.6 }, 0.6);

    // DIAGNOSTIC phase: scan line sweeps, markers appear, slight zoom
    tl.to(device, { x: isMobile ? 0 : 60, y: -30, rotationY: -6, scale: isMobile ? 1 : 1.08, duration: 1.2 }, 1.6);
    if (scan) tl.to(scan, { y: 120, opacity: 1, duration: 0.9, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 1.8);
    tl.to(markers, { opacity: 1, scale: 1, stagger: 0.12, duration: 0.6 }, 1.9);
    tl.to(scene, { scale: 1.04, duration: 1.2 }, 1.6);
    // shift label emphasis to diagnostic
    tl.to(labelProblem, { x: -30, color: '#9ca3af', duration: 0.6 }, 1.6);
    tl.to(labelDiag, { x: 0, letterSpacing: '1px', duration: 0.6 }, 1.9);

    // Repair start: hide diagnostics overlays
    tl.to(markers, { opacity: 0, scale: 0.8, stagger: 0.08, duration: 0.4 }, 2.8);
    tl.to(scan, { opacity: 0, y: -120, duration: 0.6 }, 2.8);
    tl.to(device, { scale: 1.12, rotationY: 2, rotationX: 0, y: -8, duration: 0.9 }, 3.2);
    tl.to(status, { opacity: 1, scale: 1, duration: 0.6 }, 3.4);
    tl.to(labelDiag, { x: -30, color: '#9ca3af', duration: 0.6 }, 3.2);
    tl.to(labelFix, { x: 0, letterSpacing: '1px', duration: 0.6 }, 3.4);

    // Final: image cleans and moves away, camera zooms out
    tl.to(device, { x: 0, y: -120, scale: 0.9, rotationY: 0, rotationX: 0, opacity: 1, duration: 1.2 }, 4.1);
    tl.to(scene, { scale: 0.96, duration: 1.2 }, 4.1);

    // update progress
    const st = (tl.scrollTrigger as ScrollTrigger);
    if (st && progressEl) {
      st.vars.onUpdate = function () {
        const p = Math.round((st.progress || 0) * 100);
        progressEl.innerText = `SCROLL PROGRESS: ${p}%`;
      };
    }

    // Cleanup
    return () => {
      try {
        const stTrigger = tl.scrollTrigger;
        if (stTrigger) stTrigger.kill();
        tl.kill();
      } catch {
        // ignore
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full relative">
      <div className="scene h-[350vh] md:h-[350vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center bg-white">
          <div className="relative w-full max-w-5xl px-6">
            <div ref={progressRef} className="absolute top-6 right-6 bg-black text-white px-3 py-1 rounded">SCROLL PROGRESS: 0%</div>

            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Device placeholder */}
              <div className="device w-[320px] h-[220px] md:w-[420px] md:h-[300px] bg-zinc-900 text-white rounded-2xl shadow-2xl flex items-center justify-center" style={{transformStyle: 'preserve-3d'}}>
                <div className="device-screen relative w-[88%] h-[70%] bg-transparent rounded-md overflow-hidden">
                  {/* main hero image for the scene */}
                  <div className="hero-image absolute inset-0">
                    <Image src="/images/hero/tech-repair-hero.png" alt="Tech devices" fill className="object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                  </div>

                  {/* scan line overlay */}
                  <div className="scan-line absolute left-1/2 -translate-x-1/2 w-[85%] h-0.5 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0"></div>

                  {/* minimal markers over image */}
                  <div className="markers absolute inset-0 pointer-events-none">
                    <div className="marker absolute left-6 top-6 w-10 h-0.5 bg-white/20 rounded"></div>
                    <div className="marker absolute right-6 top-14 w-12 h-0.5 bg-white/20 rounded"></div>
                    <div className="marker absolute left-10 bottom-14 w-14 h-0.5 bg-white/20 rounded"></div>
                  </div>
                </div>

                {/* status indicator */}
                <div className="status absolute -bottom-4 right-4 bg-emerald-600 text-white w-9 h-9 rounded-full flex items-center justify-center opacity-0">
                  ✓
                </div>
              </div>

              {/* Text stages */}

              <div className="stages max-w-md">
                <div className="stage stage-01 mb-8">
                  <div className="text-sm text-zinc-500">01</div>
                  <div className="stage-problem text-2xl font-semibold">PROBLÈME</div>
                  <p className="mt-2 text-sm text-zinc-600">Votre appareil ne fonctionne plus comme avant.</p>
                </div>

                <div className="stage stage-02 mb-8">
                  <div className="text-sm text-zinc-500">02</div>
                  <div className="stage-diagnostic text-2xl font-semibold">DIAGNOSTIC</div>
                  <p className="mt-2 text-sm text-zinc-600">Nous trouvons la cause et vous expliquons clairement le problème.</p>
                </div>

                <div className="stage stage-03">
                  <div className="text-sm text-zinc-500">03</div>
                  <div className="stage-fix text-2xl font-semibold">RÉPARATION</div>
                  <p className="mt-2 text-sm text-zinc-600">Nous apportons une solution simple et professionnelle.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
