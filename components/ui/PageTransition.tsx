"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import Link, { LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type TransitionContextValue = {
    navigate: (href: string, customLabel?: string) => void;
    isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionContextValue>({
    navigate: () => {},
    isTransitioning: false,
});

export const usePageTransition = () => useContext(TransitionContext);

/** Formats any pathname (e.g. "/works" -> "Index", "/" -> "Home", "/about" -> "About") */
function getRouteLabel(pathname: string): string {
    if (!pathname || pathname === "/") return "Home";
    if (pathname === "/works") return "Index";
    const seg = pathname.split("/").filter(Boolean).pop() ?? "";
    return seg
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Global reusable PageTransition wrapper.
 * - Automatically intercepts internal route links across all pages, OR can be triggered
 *   explicitly via `<TransitionLink>` / `usePageTransition().navigate()`.
 * - Sweeps a curved editorial dark curtain up to cover the old page, navigates,
 *   resets Lenis + ScrollTrigger cleanly, and lifts the curtain to reveal the new page.
 */
export default function PageTransition({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const lenis = useLenis();

    const overlayRef = useRef<HTMLDivElement>(null);
    const labelWrapRef = useRef<HTMLDivElement>(null);
    const topCurveRef = useRef<SVGPathElement>(null);
    const bottomCurveRef = useRef<SVGPathElement>(null);
    const pageWrapRef = useRef<HTMLDivElement>(null);

    const [label, setLabel] = useState<string>(() => getRouteLabel(pathname));
    const [isTransitioning, setIsTransitioning] = useState(false);

    const phaseRef = useRef<"idle" | "covering" | "covered" | "revealing">("idle");
    const prevPathRef = useRef<string>(pathname);
    const pendingHashRef = useRef<string>("");
    const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const playReveal = useCallback(() => {
        const overlay = overlayRef.current;
        const labelWrap = labelWrapRef.current;
        const bottomCurve = bottomCurveRef.current;
        const pageWrap = pageWrapRef.current;
        if (!overlay) return;

        if (safetyTimerRef.current) {
            clearTimeout(safetyTimerRef.current);
            safetyTimerRef.current = null;
        }

        phaseRef.current = "revealing";

        // Reset scroll position (or jump to target hash) behind the closed curtain
        const targetHash = pendingHashRef.current || window.location.hash;
        pendingHashRef.current = "";

        const applyScrollPosition = () => {
            lenis?.resize();
            if (targetHash) {
                const el = document.querySelector<HTMLElement>(targetHash);
                if (el) {
                    if (lenis) {
                        lenis.scrollTo(el, { immediate: true, force: true });
                    } else {
                        el.scrollIntoView();
                    }
                }
            } else {
                window.scrollTo(0, 0);
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
                lenis?.scrollTo(0, { immediate: true, force: true });
            }
            ScrollTrigger.refresh();
        };

        applyScrollPosition();
        requestAnimationFrame(applyScrollPosition);

        // Ensure body background starts clean white on non-home routes
        if (window.location.pathname !== "/") {
            document.body.style.backgroundColor = "#ffffff";
        }

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) {
            gsap.set(overlay, { yPercent: -100, autoAlpha: 0 });
            phaseRef.current = "idle";
            setIsTransitioning(false);
            lenis?.start();
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(overlay, { autoAlpha: 0, yPercent: 100 });
                if (pageWrap) gsap.set(pageWrap, { clearProps: "transform" });
                phaseRef.current = "idle";
                setIsTransitioning(false);
                lenis?.start();
                ScrollTrigger.refresh();
            },
        });

        // Subtle upward settle on the incoming page
        if (pageWrap) {
            gsap.set(pageWrap, { y: 36 });
            tl.to(
                pageWrap,
                {
                    y: 0,
                    duration: 0.85,
                    ease: "expo.out",
                },
                0.12
            );
        }

        // Fade & lift label out
        if (labelWrap) {
            tl.to(
                labelWrap,
                {
                    y: -24,
                    autoAlpha: 0,
                    duration: 0.32,
                    ease: "power2.in",
                },
                0.06
            );
        }

        // Lift curtain through the top with liquid trailing curve
        if (bottomCurve) {
            gsap.set(bottomCurve, { attr: { d: "M 0 0 Q 50 100 100 0 Z" } });
            tl.to(
                bottomCurve,
                {
                    attr: { d: "M 0 0 Q 50 0 100 0 Z" },
                    duration: 0.72,
                    ease: "expo.inOut",
                },
                0.14
            );
        }

        tl.to(
            overlay,
            {
                yPercent: -100,
                duration: 0.75,
                ease: "expo.inOut",
            },
            0.12
        );
    }, [lenis]);

    const navigate = useCallback(
        (href: string, customLabel?: string) => {
            if (phaseRef.current !== "idle") return;

            const url = new URL(href, window.location.origin);
            // Same pathname -> allow normal hash/scroll behavior
            if (url.pathname === window.location.pathname) {
                if (url.hash) {
                    const el = document.querySelector<HTMLElement>(url.hash);
                    if (el) {
                        if (lenis) lenis.scrollTo(el);
                        else el.scrollIntoView({ behavior: "smooth" });
                    }
                }
                return;
            }

            const nextLabel = customLabel || getRouteLabel(url.pathname);
            setLabel(nextLabel);
            setIsTransitioning(true);
            phaseRef.current = "covering";
            pendingHashRef.current = url.hash;

            router.prefetch(url.pathname);
            lenis?.stop();

            const overlay = overlayRef.current;
            const labelWrap = labelWrapRef.current;
            const topCurve = topCurveRef.current;

            // Ensure body background starts clean white on non-home routes
        if (window.location.pathname !== "/") {
            document.body.style.backgroundColor = "#ffffff";
        }

        const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (!overlay || reduceMotion) {
                phaseRef.current = "covered";
                router.push(href, { scroll: false });
                return;
            }

            // Safety fallback in case navigation stalls
            safetyTimerRef.current = setTimeout(() => {
                if (phaseRef.current !== "idle") {
                    playReveal();
                }
            }, 2500);

            gsap.set(overlay, { autoAlpha: 1, yPercent: 100 });
            if (labelWrap) gsap.set(labelWrap, { autoAlpha: 0, y: 24 });
            if (topCurve) {
                gsap.set(topCurve, {
                    attr: { d: "M 0 100 Q 50 0 100 100 Z" },
                });
            }

            const tl = gsap.timeline({
                onComplete: () => {
                    phaseRef.current = "covered";
                    router.push(href, { scroll: false });
                },
            });

            tl.to(
                overlay,
                {
                    yPercent: 0,
                    duration: 0.68,
                    ease: "expo.inOut",
                },
                0
            );

            if (topCurve) {
                tl.to(
                    topCurve,
                    {
                        attr: { d: "M 0 100 Q 50 100 100 100 Z" },
                        duration: 0.68,
                        ease: "expo.inOut",
                    },
                    0
                );
            }

            if (labelWrap) {
                tl.to(
                    labelWrap,
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.36,
                        ease: "power3.out",
                    },
                    0.26
                );
            }
        },
        [lenis, playReveal, router]
    );

    // Trigger reveal whenever pathname finishes changing
    useEffect(() => {
        if (pathname === prevPathRef.current) return;
        prevPathRef.current = pathname;

        if (phaseRef.current === "covered" || phaseRef.current === "covering") {
            playReveal();
        } else {
            // Browser back/forward navigation: quick clean curtain reveal
            const overlay = overlayRef.current;
            const labelWrap = labelWrapRef.current;
            if (overlay) {
                setLabel(getRouteLabel(pathname));
                gsap.set(overlay, { autoAlpha: 1, yPercent: 0 });
                if (labelWrap) gsap.set(labelWrap, { autoAlpha: 1, y: 0 });
                playReveal();
            }
        }
    }, [pathname, playReveal]);

    // Global click interceptor so ANY internal <Link> or <a> gets smooth page transitions automatically
    useEffect(() => {
        const handleDocumentClick = (e: MouseEvent) => {
            if (
                e.defaultPrevented ||
                e.button !== 0 ||
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                e.altKey
            ) {
                return;
            }

            const anchor = (e.target as HTMLElement | null)?.closest("a");
            if (!anchor) return;

            const rawHref = anchor.getAttribute("href");
            if (
                !rawHref ||
                rawHref.startsWith("mailto:") ||
                rawHref.startsWith("tel:") ||
                anchor.target === "_blank" ||
                anchor.hasAttribute("download") ||
                anchor.dataset.noTransition === "true"
            ) {
                return;
            }

            // Smooth scroll for in-page #hash anchors via Lenis
            if (rawHref.startsWith("#")) {
                if (rawHref === "#") {
                    e.preventDefault();
                    if (lenis) lenis.scrollTo(0);
                    else window.scrollTo({ top: 0, behavior: "smooth" });
                    return;
                }
                const targetEl = document.querySelector<HTMLElement>(rawHref);
                if (targetEl) {
                    e.preventDefault();
                    if (lenis) lenis.scrollTo(targetEl);
                    else targetEl.scrollIntoView({ behavior: "smooth" });
                }
                return;
            }

            let url: URL;
            try {
                url = new URL(rawHref, window.location.origin);
            } catch {
                return;
            }

            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname) {
                if (url.hash) {
                    const targetEl = document.querySelector<HTMLElement>(url.hash);
                    if (targetEl) {
                        e.preventDefault();
                        if (lenis) lenis.scrollTo(targetEl);
                        else targetEl.scrollIntoView({ behavior: "smooth" });
                    }
                }
                return;
            }

            e.preventDefault();
            navigate(rawHref, anchor.dataset.transitionLabel);
        };

        document.addEventListener("click", handleDocumentClick, true);
        return () => document.removeEventListener("click", handleDocumentClick, true);
    }, [lenis, navigate]);

    return (
        <TransitionContext.Provider value={{ navigate, isTransitioning }}>
            {/* Transition Curtain Overlay */}
            <div
                ref={overlayRef}
                aria-hidden="true"
                className="pointer-events-none invisible fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950 text-white will-change-transform"
            >
                {/* Leading Top Curve */}
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -top-20 left-0 h-20 w-full fill-zinc-950 sm:-top-28 sm:h-28"
                >
                    <path
                        ref={topCurveRef}
                        d="M 0 100 Q 50 100 100 100 L 100 100 L 0 100 Z"
                    />
                </svg>

                {/* Centered Route Label */}
                <div
                    ref={labelWrapRef}
                    className="flex items-center gap-3 select-none"
                >
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="font-sans text-2xl font-medium tracking-tight text-white sm:text-4xl">
                        {label}
                    </span>
                </div>

                {/* Trailing Bottom Curve */}
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-20 left-0 h-20 w-full fill-zinc-950 sm:-bottom-28 sm:h-28"
                >
                    <path
                        ref={bottomCurveRef}
                        d="M 0 0 Q 50 0 100 0 L 100 0 L 0 0 Z"
                    />
                </svg>
            </div>

            {/* Page Content Wrapper */}
            <div ref={pageWrapRef}>{children}</div>
        </TransitionContext.Provider>
    );
}

type TransitionLinkProps = LinkProps &
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
        transitionLabel?: string;
    };

/**
 * Optional drop-in Link component when you want to specify a custom curtain label,
 * e.g. `<TransitionLink href="/works" transitionLabel="Works & Products">`
 */
export function TransitionLink({
    transitionLabel,
    children,
    ...props
}: TransitionLinkProps) {
    return (
        <Link data-transition-label={transitionLabel} {...props}>
            {children}
        </Link>
    );
}
