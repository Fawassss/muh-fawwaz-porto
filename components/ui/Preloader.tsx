"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type PreloaderPhase = "greetings" | "revealing" | "done";

type PreloaderContextValue = {
    phase: PreloaderPhase;
};

const PreloaderContext = createContext<PreloaderContextValue>({
    phase: "done",
});

export const usePreloader = () => useContext(PreloaderContext);

const GREETINGS = [
    "Halo",
    "Hello",
    "Bonjour",
    "Ciao",
    "こんにちは",
    "안녕하세요",
    "Hola",
    "مرحبا",
    "Selamat Datang",
];

// 24 tiles: 4x6 on mobile portrait, 6x4 on tablet/desktop (SSR-safe, square-ish proportions)
const TILE_COUNT = 24;

export default function Preloader({
    children,
}: {
    children: React.ReactNode;
}) {
    const lenis = useLenis();
    const [phase, setPhase] = useState<PreloaderPhase>("greetings");
    const [wordIndex, setWordIndex] = useState(0);

    const rootRef = useRef<HTMLDivElement>(null);
    const solidBackdropRef = useRef<HTMLDivElement>(null);
    const greetingWrapRef = useRef<HTMLDivElement>(null);
    const lenisRef = useRef(lenis);

    useEffect(() => {
        lenisRef.current = lenis;
    }, [lenis]);

    // Keep scroll locked while preloader is active
    useEffect(() => {
        if (phase !== "done") {
            lenis?.stop();
        } else {
            lenis?.start();
        }
    }, [lenis, phase]);

    useEffect(() => {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) {
            const quickTimer = setTimeout(() => {
                setPhase("done");
                lenisRef.current?.start();
            }, 450);
            return () => clearTimeout(quickTimer);
        }

        let cancelled = false;
        const timers: ReturnType<typeof setTimeout>[] = [];

        // Entrance fade-in for the first word
        if (greetingWrapRef.current) {
            gsap.fromTo(
                greetingWrapRef.current,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
            );
        }

        // Step through greetings: hold first & last slightly longer, middle words snappy
        let elapsed = 280;
        for (let i = 1; i < GREETINGS.length; i++) {
            const idx = i;
            timers.push(
                setTimeout(() => {
                    if (!cancelled) setWordIndex(idx);
                }, elapsed)
            );
            elapsed += i === GREETINGS.length - 1 ? 300 : 135;
        }

        // Transition from Act 1 (greetings) -> Act 2 (puzzle grid reveal)
        timers.push(
            setTimeout(() => {
                if (cancelled) return;
                const root = rootRef.current;
                if (!root) {
                    setPhase("done");
                    return;
                }

                const tiles = gsap.utils.toArray<HTMLElement>(
                    "[data-puzzle-tile]",
                    root
                );

                const tl = gsap.timeline({
                    onComplete: () => {
                        if (cancelled) return;
                        setPhase("done");
                        lenisRef.current?.start();
                        ScrollTrigger.refresh();
                    },
                });

                // 1. Fade out the greeting text
                if (greetingWrapRef.current) {
                    tl.to(greetingWrapRef.current, {
                        opacity: 0,
                        y: -16,
                        scale: 0.96,
                        duration: 0.24,
                        ease: "power2.in",
                    });
                }

                // 2. Hand off from solid black sheet to the 24 puzzle tiles + trigger Hero assembly
                tl.call(() => {
                    if (solidBackdropRef.current) {
                        solidBackdropRef.current.style.display = "none";
                    }
                    setPhase("revealing");
                });

                // 3. Stagger-open the 24 puzzle tiles like interlocking modular blocks
                const cols = window.innerWidth >= 768 ? 6 : 4;
                const rows = window.innerWidth >= 768 ? 4 : 6;

                tl.fromTo(
                    tiles,
                    {
                        clipPath: "inset(0% 0% 0% 0% round 0px)",
                    },
                    {
                        clipPath: "inset(50% 50% 50% 50% round 16px)",
                        duration: 0.62,
                        ease: "expo.inOut",
                        stagger: {
                            amount: 0.46,
                            grid: [rows, cols],
                            from: "random",
                        },
                    }
                );
            }, elapsed)
        );

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
        };
    }, []);

    return (
        <PreloaderContext.Provider value={{ phase }}>
            {phase !== "done" && (
                <div
                    ref={rootRef}
                    aria-hidden="true"
                    className="fixed inset-0 z-[10000] pointer-events-auto select-none overflow-hidden"
                >
                    {/* Solid black layer during Act 1 so zero subpixel seams appear */}
                    <div
                        ref={solidBackdropRef}
                        className="absolute inset-0 bg-zinc-950"
                    />

                    {/* 24 Modular Puzzle Tiles (4x6 mobile, 6x4 desktop) */}
                    <div className="grid h-full w-full grid-cols-4 grid-rows-6 md:grid-cols-6 md:grid-rows-4">
                        {Array.from({ length: TILE_COUNT }).map((_, i) => (
                            <div
                                key={i}
                                data-puzzle-tile
                                className="-m-[0.5px] border border-white/[0.05] bg-zinc-950 will-change-[clip-path]"
                            />
                        ))}
                    </div>

                    {/* Centered Multilingual Greeting */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
                        <div
                            ref={greetingWrapRef}
                            className="flex items-center gap-3 sm:gap-3.5"
                        >
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" />
                            <span className="font-sans text-3xl font-medium tracking-tight text-white sm:text-5xl">
                                {GREETINGS[wordIndex]}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {children}
        </PreloaderContext.Provider>
    );
}
