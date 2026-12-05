"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
    { label: "Intro", href: "/#intro" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Works", href: "/#works" },
];

const socials = [
    {
        name: "X",
        handle: "@muhfawwazs",
        href: "https://x.com/muhfawwazs?s=11",
        icon: (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-zinc-900" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        handle: "@muhfawwazs",
        href: "https://www.instagram.com/muhfawwazs/",
        icon: (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" className="fill-[#E1306C]" />
                <circle cx="12" cy="12" r="4.2" stroke="white" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1.1" fill="white" />
            </svg>
        ),
    },
    {
        name: "LinkedIn",
        handle: "@muhfawwaz",
        href: "https://www.linkedin.com/in/muh-fawwaz/",
        icon: (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
                <path
                    d="M8.2 10.2v6.6M8.2 7.4v.1M11.6 16.8v-3.7c0-1.5 1-2.3 2.1-2.3 1.1 0 1.9.7 1.9 2.3v3.7M11.6 10.2v6.6"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        name: "Tiktok",
        handle: "@muhfawwaz",
        href: "https://tiktok.com",
        icon: (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#000000" />
                <path
                    d="M14.4 6h2c.15 1.35 1.05 2.45 2.4 2.7v1.95a4.4 4.4 0 0 1-2.35-.7v4.4a4.15 4.15 0 1 1-3.55-4.1v2.05a2.15 2.15 0 1 0 1.5 2.05V6z"
                    fill="white"
                />
            </svg>
        ),
    },
    {
        name: "Figma",
        handle: "@muhfawwaz",
        href: "https://figma.com",
        icon: (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#F24E1E" />
                <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" fill="#FF7262" />
                <path d="M12 9h3.5a3.5 3.5 0 1 1 0 7H12V9z" fill="#1ABCFE" />
                <path d="M8.5 9H12v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#A259FF" />
                <path d="M8.5 16H12v3.5a3.5 3.5 0 1 1-3.5-3.5z" fill="#0ACF83" />
            </svg>
        ),
    },
];

export default function Footer() {
    const [timeStr, setTimeStr] = useState<string>("");

    useEffect(() => {
        const updateClock = () => {
            const formatted = new Intl.DateTimeFormat("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
                timeZone: "Asia/Jakarta",
            }).format(new Date());
            setTimeStr(formatted);
        };

        updateClock();
        const id = setInterval(updateClock, 30000);
        return () => clearInterval(id);
    }, []);

    return (
        <footer
            id="contact"
            className="relative z-20 flex w-full flex-col justify-between overflow-hidden bg-white pt-12 pb-6 text-zinc-950 sm:pt-16 sm:pb-8 lg:pt-20"
        >
            {/* Top Content Grid */}
            <div className="grid w-full grid-cols-1 gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-[3vw]">
                {/* Column 1: Bio Statement */}
                <div className="lg:col-span-4">
                    <p className="max-w-[18rem] text-lg font-medium leading-[1.3] tracking-tight text-zinc-900 sm:text-xl">
                        Muh Fawwaz is an independent digital designer and creative developer.
                    </p>
                </div>

                {/* Column 2: Explore */}
                <div className="lg:col-span-2">
                    <h3 className="text-xs font-medium text-zinc-900 sm:text-sm">Explore</h3>
                    <ul className="mt-3 flex flex-col gap-2 text-xs text-zinc-500 sm:text-sm">
                        {navLinks.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    className="transition-colors duration-200 hover:text-zinc-950"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3: Follow Me Pills */}
                <div className="lg:col-span-3">
                    <h3 className="text-xs font-medium text-zinc-900 sm:text-sm">Follow me</h3>
                    <div className="mt-3 grid max-w-xs grid-cols-2 gap-2">
                        {socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-100/80 px-3 py-1.5 text-[11px] font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-200/70 hover:text-zinc-950 sm:text-xs"
                            >
                                <span className="shrink-0">{social.icon}</span>
                                <span className="truncate">{social.handle}</span>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Column 4: Primary & Secondary CTA */}
                <div className="flex flex-col lg:col-span-3">
                    <a
                        href="https://wa.me/qr/YIWHAKK3HHBTE1?s=p"
                        className="group flex items-center justify-between border-b border-zinc-200 pb-4"
                    >
                        <div>
                            <div className="text-lg font-medium tracking-tight text-[#eb4a27] sm:text-xl">
                                Contact Fawwaz
                            </div>
                            <div className="mt-0.5 text-xs text-zinc-400">
                                Let&apos;s work together
                            </div>
                        </div>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eb4a27] text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-3.5 w-3.5"
                            >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="7 7 17 7 17 17" />
                            </svg>
                        </span>
                    </a>

                    <Link
                        href="/works"
                        className="group flex items-center justify-between pt-4"
                    >
                        <div>
                            <div className="text-lg font-medium tracking-tight text-zinc-950 sm:text-xl">
                                Selected Works
                            </div>
                            <div className="mt-0.5 text-xs text-zinc-400">
                                Featured projects &amp; archive
                            </div>
                        </div>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-3.5 w-3.5"
                            >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="7 7 17 7 17 17" />
                            </svg>
                        </span>
                    </Link>
                </div>
            </div>

            {/* Giant Running "muhfawwaz" Wordmark */}
            <div
                aria-label="muhfawwaz"
                className="mt-10 w-full overflow-hidden pt-4 sm:mt-16 lg:mt-20"
            >
                <div className="flex w-max animate-[marquee_24s_linear_infinite] select-none items-baseline">
                    {[...Array(4)].map((_, i) => (
                        <span
                            key={i}
                            aria-hidden="true"
                            className="mr-[6vw] inline-block whitespace-nowrap font-sans text-[24vw] font-bold lowercase leading-[0.82] tracking-[-0.05em] text-[#0c0c0c] sm:text-[21vw] lg:text-[19.5vw]"
                        >
                            muhfawwaz
                        </span>
                    ))}
                </div>
            </div>

            {/* Bottom Utility Bar */}
            <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-zinc-200/80 px-5 pt-5 text-[11px] text-zinc-400 sm:mt-8 sm:flex-row sm:px-8 sm:text-xs lg:px-[3vw]">
                <div className="flex items-center gap-3">
                    <span>Muh Fawwaz &copy;{new Date().getFullYear()}</span>
                    <span>&middot;</span>
                    <span>All Rights Reserved</span>
                </div>
                <div className="flex items-center gap-3">
                    <span>Indonesia</span>
                    {timeStr && (
                        <>
                            <span>&middot;</span>
                            <span className="tabular-nums">{timeStr}</span>
                        </>
                    )}
                </div>
            </div>
        </footer>
    );
}
