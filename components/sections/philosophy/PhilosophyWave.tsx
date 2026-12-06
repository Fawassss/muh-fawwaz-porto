"use client";

import React, { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

/**
 * "Telling Stories → Through Design" section
 * Re-implementation of the `mwg_effect009` effect used on danielbatedesign.com.
 *
 * - 400vh scroll distance, the stage is pinned (sticky) for the whole range.
 * - All sentences are stacked in the exact center of the stage.
 * - On scroll (scrubbed, smoothed by the global Lenis instance):
 *     current sentence  → y: -80vh, yPercent: -50   (power4.in)
 *     its letters       → y: -80vh, yPercent: -50   (power2.in, stagger -0.03)
 *     next sentence     ← from y: 50vh, yPercent: 50 (power4.out)
 *     its letters       ← from y: 50vh, yPercent: 50 (power2.out, stagger -0.03)
 *   The negative stagger makes the right-most letters lead, so each line
 *   bends into a diagonal "wave" while it travels.
 * - End state: only the last sentence remains, centered.
 */

type Props = {
    sentences?: string[];
};

const PhilosophyWave = ({ sentences = ["Telling Stories", "Through Design"] }: Props) => {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            if (!section) return;

            const sentenceEls = gsap.utils.toArray<HTMLElement>("[data-sentence]", section);
            if (sentenceEls.length < 2) return;

            sentenceEls.slice(1).forEach((el) => {
                const elLetters = el.querySelectorAll("[data-letter]");
                gsap.set(el, { yPercent: 50, y: "50vh" });
                gsap.set(elLetters, { yPercent: 50, y: "50vh" });
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true, // smoothing comes from Lenis, same as the reference
                },
            });

            sentenceEls.forEach((sentence, index) => {
                const next = sentenceEls[index + 1];
                if (!next) return;

                const letters = sentence.querySelectorAll("[data-letter]");
                const nextLetters = next.querySelectorAll("[data-letter]");

                // Current sentence leaves through the top
                tl.to(sentence, { yPercent: -50, y: "-80vh", ease: "power4.in" });
                tl.to(letters, { yPercent: -50, y: "-80vh", stagger: -0.03, ease: "power2.in" }, "<");

                // Next sentence arrives from the bottom into the center
                tl.to(next, { yPercent: 0, y: 0, ease: "power4.out" }, "<");
                tl.to(nextLetters, { yPercent: 0, y: 0, stagger: -0.03, ease: "power2.out" }, "<");
            });
        },
        { scope: sectionRef, dependencies: [sentences.join("|")], revertOnUpdate: true }
    );

    return (
        <section
            ref={sectionRef}
            id="philosophy"
            className="relative z-10 h-[400vh] w-full bg-black text-white"
        >
            <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden px-5 py-6 sm:px-8 sm:py-8 lg:px-[3vw] lg:py-[3vh]">
                {/* Top meta bar */}
                <header className="relative z-10 flex w-full items-start justify-between border-b border-white/20 pb-4 text-[10px] uppercase leading-tight tracking-tight sm:text-xs lg:text-[max(0.75vw,0.7rem)]">
                    <div className="flex flex-col">
                        <span className="font-semibold">(Philosophy)</span>
                        <span className="text-zinc-500">How I Work</span>
                    </div>
                    <div className="hidden flex-col sm:flex">
                        <span className="font-semibold">Curiosity · Friction</span>
                        <span className="text-zinc-500">Iteration</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="font-semibold">Muh Fawwaz</span>
                        <span className="text-zinc-500">Digital Designer</span>
                    </div>
                </header>

                {/* Stage: every sentence is stacked in the exact center */}
                <h2 className="absolute inset-0" aria-label={sentences.join(" ")}>
                    {sentences.map((sentence, s) => (
                        <div
                            key={s}
                            data-sentence
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-[family-name:var(--font-geist-sans)] text-[12vw] font-medium leading-[1.2] will-change-transform lg:text-[clamp(103px,10.42vw,200px)]"
                        >
                            {Array.from(sentence).map((char, i) =>
                                char === " " ? (
                                    <span key={i} className="inline-block w-[0.5em]" />
                                ) : (
                                    <span key={i} data-letter className="inline-block will-change-transform">
                                        {char}
                                    </span>
                                )
                            )}
                        </div>
                    ))}
                </h2>
            </div>
        </section>
    );
};

export default PhilosophyWave;
