"use client";

import React, { useRef, useState, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const text =
    "I learned design the hard way through curiosity that wouldn't rest, mistakes that wouldn't be ignored, and iteration that wouldn't stop. What pulled me in was never just the surface, but the machinery beneath it. The patterns, the systems, the logic that makes everything else possible.";

const words = text.split(" ");

const headingClass =
    "text-[6.1vw] md:text-[3.5vw] font-medium leading-[1.1] tracking-tight select-none text-left";

const About = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const textContainerRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const [isTouch, setIsTouch] = useState(false);

    // Detect devices without real hover (phones / tablets)
    useEffect(() => {
        const mq = window.matchMedia("(hover: none), (pointer: coarse)");
        const update = () => setIsTouch(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    // Desktop: spotlight follows the mouse
    useEffect(() => {
        if (isTouch) return;
        const handleMouseMove = (e: MouseEvent) => {
            if (textContainerRef.current) {
                const rect = textContainerRef.current.getBoundingClientRect();
                setMousePos({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                });
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [isTouch]);

    // Touch: section is pinned (sticky) and words light up one by one on scroll
    useGSAP(
        () => {
            if (!isTouch || !sectionRef.current) return;
            const wordEls = gsap.utils.toArray<HTMLElement>("[data-word]");

            gsap.fromTo(
                wordEls,
                { color: "#222222" },
                {
                    color: "#ffffff",
                    ease: "none",
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 0.5,
                    },
                }
            );

            // Section height changed (sticky mode) → recalc other ScrollTriggers
            ScrollTrigger.refresh();
        },
        { scope: sectionRef, dependencies: [isTouch], revertOnUpdate: true }
    );

    const mask = `radial-gradient(circle 15vw at ${mousePos.x}px ${mousePos.y}px, black 0%, rgba(0,0,0,0.5) 40%, transparent 80%)`;

    return (
        <section
            ref={sectionRef}
            id="about"
            className={`relative w-full bg-black overflow-clip z-10 ${isTouch ? "h-[300svh]" : "min-h-screen"}`}
            onMouseEnter={() => !isTouch && setIsHovered(true)}
            onMouseLeave={() => !isTouch && setIsHovered(false)}
        >
            <div
                className={`flex w-full flex-col py-[20vw] md:py-[5.5vw] ${
                    isTouch ? "sticky top-0 h-[100svh]" : "min-h-screen"
                }`}
            >
                {/* Header Meta Info */}
                <div className="flex justify-between items-start w-full text-[2.5vw] md:text-[0.8vw] text-zinc-500 font-mono mb-[30vw] md:mb-[8.8vw] z-10">
                    <div className="flex flex-col">
                        <span>(About)</span>
                        <span className="opacity-70">16°03'35" N</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span>(Philosophy)</span>
                    </div>
                    <div className="flex flex-col items-center text-zinc-400">
                        <span>Da Nang, Vietnam</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span>(Works)</span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span>(Contact)</span>
                        <span className="opacity-70">108°14'33" E</span>
                    </div>
                </div>

                <div
                    ref={textContainerRef}
                    className="relative w-full max-w-[95vw] mt-auto mb-[25vw] md:mb-[8.8vw] ml-[4vw] md:ml-[5.5vw]"
                >
                    {isTouch ? (
                        /* Touch: word-by-word reveal driven by scroll */
                        <h2 className={`${headingClass} text-[#222]`} style={{ textIndent: "25%" }}>
                            {words.map((word, i) => (
                                <span key={i} data-word>
                                    {word}
                                    {i < words.length - 1 ? " " : ""}
                                </span>
                            ))}
                        </h2>
                    ) : (
                        <>
                            {/* Base Text (Dim) */}
                            <h2 className={`${headingClass} text-[#222]`} style={{ textIndent: "25%" }}>
                                {text}
                            </h2>

                            {/* Highlighted Text (Masked) */}
                            <div
                                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                                style={{
                                    WebkitMaskImage: mask,
                                    maskImage: mask,
                                    opacity: isHovered ? 1 : 0,
                                }}
                            >
                                <h2 className={`${headingClass} text-white`} style={{ textIndent: "25%" }}>
                                    {text}
                                </h2>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default About;
