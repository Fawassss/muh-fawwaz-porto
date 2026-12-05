"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/sections/footer/page";

export type CatalogItem = {
    id: string;
    title: string;
    category: "Web" | "Game" | "Mobile";
    year: string;
    image: string;
    link: string; // Temporary URL — ganti dengan link asli produk/project Anda
    containBg?: string;
};

export const catalogItems: CatalogItem[] = [
    {
        id: "trivox-studio",
        title: "Trivox Studio",
        category: "Web",
        year: "2025",
        image: "/images/works/1789749614865.webp",
        link: "https://trivox.id/",
    },
    {
        id: "ozil-noblas",
        title: "Ozil Noblas",
        category: "Web",
        year: "2024",
        image: "/images/works/ozil noblas.webp",
        link: "https://ozil-noblas.trivox.id/",
    },
    {
        id: "nafqa",
        title: "Nafqa",
        category: "Web",
        year: "2024",
        image: "/images/works/nafqa.webp",
        link: "https://nafqa.com",
    },
    {
        id: "slime-clash",
        title: "Slime Clash",
        category: "Game",
        year: "2024",
        image: "/images/works/slime clash.webp",
        link: "https://play.google.com/store/apps/details?id=com.paperplay.slimeclash&hl=en_US",
    },
    {
        id: "angkasa-cargo",
        title: "Angkasa Cargo",
        category: "Web",
        year: "2024",
        image: "/images/works/angkasa cargo.webp",
        link: "https://angkasa-cargo.trivox.id/",
    },
    {
        id: "dashgo-express",
        title: "Dashgo Express",
        category: "Web",
        year: "2024",
        image: "/images/works/dashgo express.webp",
        link: "https://dashgo.trivox.id/",
    },
    {
        id: "kelaskita",
        title: "KelasKita",
        category: "Web",
        year: "2024",
        image: "/images/works/kelaskita.webp",
        link: "https://kelaskita.paperplay.id/",
    },
    {
        id: "wedvite",
        title: "Wedvite",
        category: "Web",
        year: "2024",
        image: "/images/works/wedvit.webp",
        link: "https://wedvite.trivox.id/",
    },
    {
        id: "paperplay",
        title: "Paperplay",
        category: "Web",
        year: "2024",
        image: "/images/works/paperplay.webp",
        link: "https://paperplay.id",
    },
    {
        id: "drs-hape",
        title: "Drs Hape",
        category: "Web",
        year: "2024",
        image: "/images/works/drs hp.webp",
        link: "https://drs-hape.trivox.id/",
    },
    {
        id: "warung-bang-said",
        title: "Warung Bang Said",
        category: "Web",
        year: "2024",
        image: "/images/works/wr bg said.webp",
        link: "https://warung-bang-said.trivox.id/",
    },
    {
        id: "sis-manajemen",
        title: "SIS Manajemen",
        category: "Web",
        year: "2025",
        image: "/images/works/sis.webp",
        link: "https://sis.paperplay.id/",
    },
    {
        id: "sis-absensi",
        title: "SIS Absensi",
        category: "Mobile",
        year: "2025",
        image: "/images/works/sis absensi.webp",
        link: "https://play.google.com/store/apps/details?id=id.paperplay.sisabsensi&hl=en_US",
        containBg: "#d8e6f6",
    },
];

const categories = ["All", "Web", "Game", "Mobile"] as const;

export default function WorksCatalog() {
    const containerRef = useRef<HTMLElement>(null);
    const lenis = useLenis();
    const [activeCategory, setActiveCategory] =
        useState<(typeof categories)[number]>("All");

    // Ensure catalog always opens at the very top
    useEffect(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        lenis?.scrollTo(0, { immediate: true, force: true });
    }, [lenis]);

    const filteredItems =
        activeCategory === "All"
            ? catalogItems
            : catalogItems.filter((item) => item.category === activeCategory);

    // Entrance & filter choreography
    useGSAP(
        () => {
            if (!containerRef.current) return;
            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            if (reduceMotion) return;

            gsap.fromTo(
                "[data-catalog-card]",
                { y: 36, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.75,
                    stagger: 0.06,
                    ease: "power3.out",
                    clearProps: "transform",
                }
            );
        },
        { scope: containerRef, dependencies: [activeCategory] }
    );

    return (
        <main ref={containerRef} className="min-h-screen w-full bg-white text-zinc-950">
            {/* Minimal Top Bar */}
            <header className="flex w-full items-center justify-between px-4 py-6 text-xs font-bold uppercase tracking-tight text-zinc-950 sm:px-6 lg:px-[2vw]">
                <Link
                    href="/#works"
                    className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-50"
                >
                    <span>&larr;</span>
                    <span>Back</span>
                </Link>

                <span className="font-medium text-zinc-400">Muh Fawwaz</span>

                <a href="#contact" className="transition-opacity hover:opacity-50">
                    Contact +
                </a>
            </header>

            {/* Minimal Heading & Filter Row */}
            <section className="px-4 pt-10 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-[2vw]">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <h1 className="text-4xl font-medium leading-none tracking-tight text-zinc-950 sm:text-5xl lg:text-[4.2vw]">
                        Index{" "}
                        <span className="align-top text-sm font-normal text-zinc-400 sm:text-base">
                            ({filteredItems.length})
                        </span>
                    </h1>

                    {/* Clean Minimal Text Filter */}
                    <div className="flex flex-wrap items-center gap-5 text-sm">
                        {categories.map((cat) => {
                            const isSelected = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`cursor-pointer transition-colors duration-200 ${
                                        isSelected
                                            ? "font-medium text-zinc-950 underline underline-offset-4"
                                            : "text-zinc-400 hover:text-zinc-950"
                                    }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 2-Column Editorial Gallery */}
            <section className="px-4 pb-24 sm:px-6 sm:pb-32 lg:px-[2vw]">
                <div className="grid grid-cols-1 gap-x-3.5 gap-y-10 md:grid-cols-2 lg:gap-x-4 lg:gap-y-14">
                    {filteredItems.map((item) => (
                        <a
                            key={item.id}
                            data-catalog-card
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block will-change-transform"
                        >
                            {/* Artwork Frame (16:9 to fit widescreen web UI previews cleanly) */}
                            <div
                                style={
                                    item.containBg
                                        ? { backgroundColor: item.containBg }
                                        : undefined
                                }
                                className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100"
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 95vw, 48vw"
                                    className={`${
                                        item.containBg
                                            ? "object-contain p-3"
                                            : "object-cover object-top"
                                    } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                                />
                            </div>

                            {/* Clean 1-Line Caption: Title left, Year right */}
                            <div className="mt-2.5 flex items-baseline justify-between">
                                <h2 className="text-base font-normal tracking-tight text-zinc-950 transition-opacity duration-200 group-hover:opacity-60 sm:text-[17px]">
                                    {item.title}
                                </h2>
                                <span className="text-xs tabular-nums text-zinc-500 sm:text-sm">
                                    {item.year}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </main>
    );
}
