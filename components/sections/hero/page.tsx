"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { usePreloader } from "@/components/ui/Preloader";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { phase } = usePreloader();
  const armedForPuzzleRef = useRef(false);

  useGSAP(
    () => {
      if (!container.current || !contentRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // 1. Core text transition (Moves up as you scroll)
      tl.to(contentRef.current, {
        y: "-120vh",
        opacity: 0,
        ease: "power2.inOut",
        duration: 10,
      });

      // 2. Seamless background switch to black for the next section
      tl.to(document.body, { backgroundColor: "#000000", duration: 0.1 }, "-=0.2");
      tl.to(document.body, { backgroundColor: "#ffffff", duration: 0.1 }, 0);

      return () => {
        gsap.to(document.body, { backgroundColor: "#ffffff", duration: 0 });
      };
    },
    { scope: container }
  );

  // Puzzle assembly synced with Preloader's tile reveal
  useGSAP(
    () => {
      if (!container.current) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) return;

      const headerPieces = gsap.utils.toArray<HTMLElement>("[data-puzzle-header]");
      const leftMark = container.current.querySelector<HTMLElement>("[data-puzzle-left]");
      const rightMark = container.current.querySelector<HTMLElement>("[data-puzzle-right]");
      const navPieces = gsap.utils.toArray<HTMLElement>("[data-puzzle-nav]");
      const taglinePiece = container.current.querySelector<HTMLElement>("[data-puzzle-tagline]");

      if (phase === "greetings") {
        armedForPuzzleRef.current = true;
        gsap.set(headerPieces, { y: -32, opacity: 0 });
        if (leftMark) gsap.set(leftMark, { xPercent: -45, opacity: 0 });
        if (rightMark) gsap.set(rightMark, { xPercent: 45, opacity: 0 });
        gsap.set(navPieces, { y: 32, opacity: 0 });
        if (taglinePiece) gsap.set(taglinePiece, { y: 44, opacity: 0 });
        return;
      }

      if (phase === "revealing" && armedForPuzzleRef.current) {
        armedForPuzzleRef.current = false;
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          onComplete: () => {
            gsap.set(
              [...headerPieces, leftMark, rightMark, ...navPieces, taglinePiece].filter(Boolean),
              { clearProps: "transform,opacity" }
            );
          },
        });

        // Giant F/ and /WZ lock in from opposite sides
        if (leftMark) {
          tl.to(leftMark, { xPercent: 0, opacity: 1, duration: 1.0 }, 0.08);
        }
        if (rightMark) {
          tl.to(rightMark, { xPercent: 0, opacity: 1, duration: 1.0 }, 0.08);
        }

        // Top header blocks snap down into place
        tl.to(
          headerPieces,
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.06 },
          0.16
        );

        // Navbar (01)-(04) slots lock into their columns
        tl.to(
          navPieces,
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.06 },
          0.24
        );

        // Bottom tagline rises into its corner slot
        if (taglinePiece) {
          tl.to(taglinePiece, { y: 0, opacity: 1, duration: 0.9 }, 0.3);
        }
      }
    },
    { scope: container, dependencies: [phase] }
  );

  return (
    <section
      ref={container}
      id="intro"
      className="relative w-full bg-white z-20"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden px-5 py-6 sm:px-8 sm:py-8 lg:px-[3vw] lg:py-[5vh]">

        {/* Scrollable Content Container */}
        <div ref={contentRef} className="flex h-full w-full flex-col relative z-20">
          {/* Header */}
          <header className="grid w-full grid-cols-2 items-start gap-4 text-[11px] font-bold uppercase leading-tight tracking-tight text-zinc-950 sm:grid-cols-3 sm:text-xs md:text-sm lg:text-[max(0.8vw,0.75rem)]">
            <h1 data-puzzle-header className="flex flex-col will-change-transform">
              <span>Muh Fawwaz</span>
              <span className="font-medium text-zinc-400">Digital Designer</span>
            </h1>
            <div data-puzzle-header className="hidden flex-col text-center will-change-transform sm:flex">
              <span>Designing at</span>
              <span className="font-medium text-zinc-400">Visions Design</span>
            </div>
            <div data-puzzle-header className="flex flex-col text-right will-change-transform">
              <a href="#contact" className="cursor-pointer hover:underline">
                Contact +
              </a>
            </div>
          </header>

          {/*
            Mobile: giant typography + navbar share one 2-column grid
            (display: contents), so "About" & "Contact" align under "/WZ".
            sm+: each block falls back to its own flex row.
          */}
          <div className="mt-8 grid w-full grid-cols-[1fr_auto] gap-x-6 gap-y-3 sm:mt-0 sm:block">
            {/* Giant Typography */}
            <div
              aria-hidden="true"
              className="contents text-[17vw] font-normal leading-none tracking-tighter text-zinc-900 sm:mt-[4vh] sm:flex sm:w-full sm:justify-between sm:text-[15vw]"
            >
              <span data-puzzle-left className="inline-block will-change-transform">F/</span>
              <span data-puzzle-right className="inline-block will-change-transform">/WZ</span>
            </div>

            {/* Navbar */}
            <nav className="contents font-medium text-zinc-800 sm:mt-[10vh] sm:flex sm:w-full sm:justify-between lg:mt-[20vh]">
              {[
                { num: "01", label: "Intro", href: "#intro" },
                { num: "02", label: "About", href: "#about" },
                { num: "03", label: "Work", href: "#works" },
                { num: "04", label: "Contact", href: "#contact" },
              ].map((item, i) => (
                <a
                  key={item.num}
                  data-puzzle-nav
                  href={item.href}
                  className={`flex items-start gap-1.5 will-change-transform lg:gap-[0.5vw] ${i < 2 ? "max-sm:mt-7" : ""}`}
                >
                  <span className="text-[10px] font-normal text-red-500 sm:text-xs lg:text-[max(0.7vw,0.7rem)]">({item.num})</span>
                  <span className="cursor-pointer text-lg font-normal leading-none transition-opacity hover:opacity-50 sm:text-xl md:text-2xl lg:text-[max(1.5vw,1.5rem)]">{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Footer Content */}
          <div className="mt-auto flex w-full items-end justify-between pt-8">
            <div data-puzzle-tagline className="max-w-full will-change-transform sm:max-w-[70vw] md:max-w-[55vw] lg:max-w-[38vw]">
              <p className="text-xl font-normal leading-[1.15] tracking-tight text-zinc-950 sm:text-2xl md:text-3xl lg:text-[max(1.8vw,1.75rem)] lg:leading-[1.1]">
                I design impactful digital experiences through UI/UX, branding, interactions, and motion graphics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
