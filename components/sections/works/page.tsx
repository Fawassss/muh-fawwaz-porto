"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const projects = [
    {
        title: "Ozil Noblas",
        category: "Interior Design",
        year: "2024",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
        link: "https://ozil-noblas.trivox.id/", // Temporary URL — ganti dengan link asli
    },
    {
        title: "Trivox",
        category: "Web Experience",
        year: "2023",
        image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=1200",
        link: "https://trivox.id", // Temporary URL — ganti dengan link asli
    },
    {
        title: "Slime Clash",
        category: "Identity",
        year: "2024",
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
        link: "https://play.google.com/store/apps/details?id=com.paperplay.slimeclash&hl=en_US", // Temporary URL — ganti dengan link asli
    },
    {
        title: "Paperplay",
        category: "Architecture",
        year: "2022",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
        link: "https://www.paperplay.id/",
    },
];

type WorkItemProps = {
    project: (typeof projects)[0];
    isActive: boolean;
};

const WorkItem = ({ project, isActive }: WorkItemProps) => {
    return (
        <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block cursor-pointer overflow-hidden border-b border-white/10"
        >
            {/* Default State */}
            <div className="flex flex-col gap-1.5 px-5 py-4 sm:gap-2 sm:px-8 sm:py-5 md:flex-row md:items-center md:justify-between md:gap-0 md:px-[6vw] md:py-6 lg:py-8">
                {/* Mobile top meta strip (Category + Timeline) */}
                <div className="flex w-full items-center justify-between text-[11px] text-zinc-400 sm:text-xs md:hidden">
                    <span className="font-sans">{project.category}</span>
                    <span className="font-sans">({project.year})-(Present)</span>
                </div>

                {/* Tablet & Desktop Left: Category */}
                <div className="hidden w-1/4 text-left md:block">
                    <span className="font-sans text-xs text-zinc-400 lg:text-sm">
                        {project.category}
                    </span>
                </div>

                {/* Title */}
                <div className="w-full text-center md:w-2/4">
                    <h3 className="text-[10.5vw] font-normal leading-none tracking-tighter text-white sm:text-[9vw] md:text-[7.5vw] lg:text-[9vw]">
                        {project.title}
                    </h3>
                </div>

                {/* Tablet & Desktop Right: Timeline */}
                <div className="hidden w-1/4 text-right md:block">
                    <span className="font-sans text-xs text-zinc-400 lg:text-sm">
                        ({project.year})-(Present)
                    </span>
                </div>
            </div>

            {/* White Curtain + Marquee
                - Desktop (hover + lg+): opens on group-hover
                - Mobile & Tablet (sticky mode): steps through each item via scroll progress */}
            <div
                className={`pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden bg-white transition-[clip-path] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    isActive
                        ? "[clip-path:inset(0%_0_0%_0)]"
                        : "[clip-path:inset(50%_0_50%_0)]"
                } [@media(hover:hover)_and_(min-width:1024px)]:group-hover:[clip-path:inset(0%_0_0%_0)]`}
            >
                <div className="flex w-max animate-marquee items-center">
                    {[...Array(4)].map((_, i) => (
                        <div
                            key={i}
                            className="mr-10 flex items-center gap-6 sm:mr-14 sm:gap-10 md:mr-20 md:gap-16 lg:mr-24 lg:gap-24"
                        >
                            {/* Logo + Lowercase Title */}
                            <div className="flex items-center gap-3 sm:gap-4">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-5 w-5 shrink-0 text-black sm:h-7 sm:w-7 lg:h-8 lg:w-8"
                                >
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                                <span className="whitespace-nowrap text-[10.5vw] font-normal leading-none tracking-tighter text-black sm:text-[9vw] md:text-[7.5vw] lg:text-[9vw]">
                                    {project.title.toLowerCase()}
                                </span>
                            </div>

                            {/* Pill Image */}
                            <div className="relative aspect-[2.5/1] w-28 shrink-0 overflow-hidden rounded-full sm:w-40 md:w-52 lg:w-80">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 208px, 320px"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </a>
    );
};

const Works = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const boxRef = useRef<HTMLDivElement>(null);
    const [isStickyMode, setIsStickyMode] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    // Enable sticky sequential reveal on mobile/tablet & touch devices
    useEffect(() => {
        const mq = window.matchMedia("(hover: none), (pointer: coarse), (max-width: 1023px)");
        const update = () => {
            setIsStickyMode(mq.matches);
            if (!mq.matches) setActiveIndex(null);
        };
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    useGSAP(
        () => {
            if (!isStickyMode || !sectionRef.current) return;

            const count = projects.length;

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                    const p = self.progress;
                    // Small beat on entry (0..0.05) and exit (0.95..1) so the user sees
                    // the list settle before stepping cleanly through items 0..count-1
                    if (p < 0.05 || p > 0.96) {
                        setActiveIndex(null);
                        return;
                    }
                    const normalized = (p - 0.05) / 0.91;
                    const idx = Math.min(count - 1, Math.floor(normalized * count));
                    setActiveIndex(idx);
                },
                onLeave: () => setActiveIndex(null),
                onLeaveBack: () => setActiveIndex(null),
            });

            ScrollTrigger.refresh();
        },
        { scope: sectionRef, dependencies: [isStickyMode], revertOnUpdate: true }
    );

    // Shrink Works into a rounded floating box as the user scrolls into Footer
    useGSAP(
        () => {
            if (!sectionRef.current || !boxRef.current) return;

            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (reduceMotion) return;

            gsap.fromTo(
                boxRef.current,
                {
                    scale: 1,
                    borderRadius: "0px",
                },
                {
                    scale: () => (window.innerWidth < 640 ? 0.93 : 0.95),
                    borderRadius: () => (window.innerWidth < 640 ? "28px" : "40px"),
                    transformOrigin: "bottom center",
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "bottom bottom",
                        end: "bottom 25%",
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                }
            );
        },
        { scope: sectionRef, dependencies: [isStickyMode] }
    );

    return (
        <section
            ref={sectionRef}
            id="works"
            className="relative z-20 w-full bg-white"
        >
            <div
                ref={boxRef}
                className={`w-full overflow-clip bg-black origin-bottom will-change-transform ${
                    isStickyMode ? "h-[320svh]" : "pt-[15vh] pb-24"
                }`}
            >
            <div
                className={
                    isStickyMode
                        ? "sticky top-0 flex h-[100svh] w-full flex-col justify-center py-6 sm:py-8"
                        : "w-full"
                }
            >
                {/* Header Row */}
                <div className="border-b border-white/20 px-5 pb-4 sm:px-8 sm:pb-6 md:px-[6vw] md:py-6 lg:py-8">
                    {/* Mobile Header */}
                    <div className="flex flex-col gap-3 sm:gap-4 md:hidden">
                        <p className="mx-auto max-w-md text-center font-sans text-sm leading-snug text-zinc-400 sm:text-base">
                            Every decision, every detail is a lever, each one working to make the whole run better than before
                        </p>
                        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] tracking-wider text-zinc-500 sm:text-xs">
                            <span>Industry</span>
                            <span>Timeline</span>
                        </div>
                    </div>

                    {/* Tablet & Desktop Header */}
                    <div className="hidden items-center justify-between md:flex">
                        <div className="w-1/4 text-left">
                            <span className="text-sm tracking-wider text-zinc-500">Industry</span>
                        </div>
                        <div className="w-2/4 text-center">
                            <p className="mx-auto max-w-md font-sans text-base leading-relaxed text-zinc-400 lg:text-xl">
                                Every decision, every detail is a lever, each one working to make the whole run better than before
                            </p>
                        </div>
                        <div className="w-1/4 text-right">
                            <span className="text-sm tracking-wider text-zinc-500">Timeline</span>
                        </div>
                    </div>
                </div>

                {/* Works List — flush right below Header Row */}
                <div className="flex w-full flex-col">
                    {projects.map((project, i) => (
                        <WorkItem
                            key={project.title}
                            project={project}
                            isActive={activeIndex === i}
                        />
                    ))}
                </div>

                {/* View All Button */}
                <div
                    className={`flex justify-center px-5 md:px-[6vw] ${
                        isStickyMode ? "mt-8 sm:mt-10" : "mt-24"
                    }`}
                >
                    <Link
                        href="/works"
                        className="group relative inline-block overflow-hidden rounded-full border border-white/20 px-6 py-3 transition-all duration-500 hover:border-white active:scale-95 sm:px-7 sm:py-3.5 lg:px-8 lg:py-4"
                    >
                        <div className="absolute inset-0 translate-y-[100%] bg-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
                        <span className="relative z-10 text-xs font-medium tracking-wide text-white transition-colors duration-500 group-hover:text-black sm:text-sm lg:text-base">
                            View All Projects
                        </span>
                    </Link>
                </div>
            </div>
            </div>
        </section>
    );
};

export default Works;
