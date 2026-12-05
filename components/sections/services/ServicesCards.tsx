"use client";

import React, { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const services = [
    {
        title: "UX/UI Design",
        description:
            "Interfaces that feel right — grounded in product logic and technical constraints.",
        icon: (
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 sm:h-10 sm:w-10">
                <path
                    d="M14.4069 18.8962C14.8951 19.3838 15.6861 19.3836 16.1741 18.8957L18.285 16.7849C18.7732 16.2968 18.7733 15.5053 18.2851 15.0171L16.2616 12.9937C15.7707 12.5027 14.9738 12.5059 14.4869 13.0007L13.3707 14.1348L12.454 13.2181L13.587 12.1031C14.0822 11.6156 14.0849 10.8179 13.5929 10.3272L11.54 8.27938C11.0517 7.79227 10.2611 7.79276 9.77333 8.28048L7.66218 10.3916C7.17382 10.88 7.17405 11.6719 7.6627 12.1599L14.4069 18.8962ZM27.7965 32.3034C28.285 32.7924 29.0777 32.7922 29.5659 32.3028L31.6782 30.1853C32.1653 29.697 32.1648 28.9064 31.6771 28.4187L28.7299 25.4715L26.7299 27.5035L25.8132 26.5869L26.9331 25.467C27.4198 24.9803 27.4215 24.1918 26.9369 23.703L24.9725 21.7217C24.485 21.23 23.6906 21.2283 23.2009 21.718L21.094 23.8252C20.606 24.3131 20.6058 25.1042 21.0935 25.5924L27.7965 32.3034ZM11.6594 33.3335H6.66569V28.3398L13.4805 21.5249C13.9687 21.0368 13.9687 20.2453 13.4805 19.7572L4.99902 11.276L10.6144 5.60938L19.1793 14.1361C19.6678 14.6224 20.4577 14.6215 20.9451 14.1342L28.0249 7.05479C28.1679 6.91146 28.3174 6.81104 28.4732 6.75354C28.6293 6.69576 28.796 6.66688 28.9732 6.66688C29.1293 6.66688 29.2854 6.69576 29.4415 6.75354C29.5974 6.81104 29.7468 6.91146 29.8899 7.05479L32.9444 10.2052C33.0878 10.3485 33.1829 10.4981 33.2299 10.654C33.2768 10.8101 33.3003 10.966 33.3003 11.1219C33.3003 11.2994 33.2768 11.4608 33.2299 11.606C33.1829 11.7513 33.0878 11.8955 32.9444 12.0385L25.9278 19.0552C25.4408 19.5421 25.4395 20.3313 25.9248 20.8199L34.3899 29.3431L28.7649 34.9906L20.2517 26.5061C19.7633 26.0194 18.973 26.02 18.4854 26.5076L11.6594 33.3335ZM7.94777 30.8015C7.94777 31.4918 8.50742 32.0515 9.19777 32.0515H10.5706C10.9023 32.0515 11.2203 31.9197 11.4548 31.6851L26.6123 16.5187C27.1002 16.0305 27.1001 15.2392 26.6121 14.7512L25.239 13.3781C24.7507 12.8898 23.9591 12.89 23.471 13.3784L8.31363 28.5446C8.07937 28.7789 7.94777 29.0968 7.94777 29.4282V30.8015Z"
                    fill="#6B6B6B"
                />
            </svg>
        ),
    },
    {
        title: "Product Development",
        description:
            "Full-cycle web, mobile, and dApp builds — ready to ship, scale, and evolve.",
        icon: (
            <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 sm:h-[42px] sm:w-[42px]">
                <path
                    d="M5.28711 33.4925V31.4587H7.49053C8.22068 31.4587 8.81258 30.8668 8.81258 30.1367V11.2547C8.81258 10.601 9.05598 10.0309 9.54279 9.54442C10.0293 9.05761 10.5994 8.81421 11.2531 8.81421H35.2536V10.1702H11.2531C10.937 10.1702 10.6771 10.2718 10.4735 10.4751C10.2702 10.6787 10.1686 10.9386 10.1686 11.2547V30.1367C10.1686 30.8668 10.7605 31.4587 11.4906 31.4587H19.8297V33.4925H5.28711ZM25.5246 33.4925C25.1788 33.4925 24.889 33.3756 24.6552 33.1417C24.4213 32.9079 24.3044 32.618 24.3044 32.2722V15.1874C24.3044 14.8416 24.4213 14.5516 24.6552 14.3175C24.889 14.0836 25.1788 13.9667 25.5246 13.9667H35.83C36.1758 13.9667 36.4656 14.0836 36.6995 14.3175C36.9333 14.5516 37.0503 14.8416 37.0503 15.1874V32.2722C37.0503 32.618 36.9333 32.9079 36.6995 33.1417C36.4656 33.3756 36.1758 33.4925 35.83 33.4925H25.5246ZM25.6604 30.1367C25.6604 30.8668 26.2523 31.4587 26.9824 31.4587H34.3722C35.1024 31.4587 35.6943 30.8668 35.6943 30.1367V16.6447C35.6943 15.9146 35.1024 15.3227 34.3722 15.3227H26.9824C26.2523 15.3227 25.6604 15.9146 25.6604 16.6447V30.1367Z"
                    fill="#6B6B6B"
                />
            </svg>
        ),
    },
    {
        title: "Integrations & Middleware",
        description:
            "API systems, automation layers, and MuleSoft-certified integrations.",
        icon: (
            <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 sm:h-[42px] sm:w-[42px]">
                <path
                    d="M27.3973 36.4416V32.3569C27.3973 31.6267 26.8054 31.0348 26.0752 31.0348H20.4754V14.526C20.4754 13.7958 19.8835 13.2039 19.1534 13.2039H16.2414C15.5112 13.2039 14.9193 13.7958 14.9193 14.526V18.6957H4.40723V6.4751H14.9193V10.5259C14.9193 11.256 15.5112 11.8479 16.2414 11.8479H26.0752C26.8054 11.8479 27.3973 11.256 27.3973 10.5259V6.4751H37.8992V18.6957H27.3973V14.526C27.3973 13.7958 26.8054 13.2039 26.0752 13.2039H23.153C22.4229 13.2039 21.831 13.7958 21.831 14.526V28.3568C21.831 29.087 22.4229 29.6789 23.153 29.6789H26.0752C26.8054 29.6789 27.3973 29.087 27.3973 28.3568V24.1871H37.8992V36.4416H27.3973ZM28.7532 16.0177C28.7532 16.7478 29.3451 17.3397 30.0753 17.3397H35.2212C35.9513 17.3397 36.5432 16.7478 36.5432 16.0177V9.15313C36.5432 8.42298 35.9513 7.83108 35.2212 7.83108H30.0753C29.3451 7.83108 28.7532 8.42299 28.7532 9.15313V16.0177ZM28.7532 33.7636C28.7532 34.4937 29.3451 35.0856 30.0753 35.0856H35.2212C35.9513 35.0856 36.5432 34.4937 36.5432 33.7636V26.8651C36.5432 26.1349 35.9513 25.543 35.2212 25.543H30.0753C29.3451 25.543 28.7532 26.1349 28.7532 26.8651V33.7636ZM5.76321 16.0177C5.76321 16.7478 6.35511 17.3397 7.08526 17.3397H12.2413C12.9714 17.3397 13.5633 16.7478 13.5633 16.0177V9.15313C13.5633 8.42298 12.9714 7.83108 12.2413 7.83108H7.08526C6.35511 7.83108 5.76321 8.42299 5.76321 9.15313V16.0177Z"
                    fill="#787878"
                />
            </svg>
        ),
    },
    {
        title: "AI & Automation",
        description:
            "Functional, automated, and context-aware QA from the start — not bolted on.",
        icon: (
            <svg width="43" height="44" viewBox="0 0 43 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 sm:h-[42px] sm:w-[42px]">
                <path
                    d="M17.4417 24.3217L18.8585 19.7487L15.1806 17.1112H19.7068L21.1536 12.3756L22.5563 17.1112H27.1266L23.4826 19.7487L24.8553 24.3217L21.1536 21.4978L17.4417 24.3217ZM12.4144 38.7488V27.7819C12.4144 27.4208 12.2639 27.078 12.0147 26.8166C11.0047 25.7571 10.2357 24.5582 9.70772 23.22C9.11221 21.7102 8.81445 20.1519 8.81445 18.5452C8.81445 15.092 10.0077 12.1722 12.3941 9.78573C14.7806 7.39928 17.7004 6.20605 21.1536 6.20605C24.6068 6.20605 27.5266 7.39928 29.9131 9.78573C32.2995 12.1722 33.4927 15.092 33.4927 18.5452C33.4927 20.1519 33.195 21.7102 32.5995 23.22C32.0715 24.5582 31.3025 25.7571 30.2925 26.8166C30.0433 27.078 29.8928 27.4208 29.8928 27.7819V38.7488L21.1536 36.1139L12.4144 38.7488ZM21.1496 29.5284C24.2188 29.5284 26.8174 28.4659 28.9453 26.3409C31.073 24.2159 32.1368 21.6187 32.1368 18.5492C32.1368 15.48 31.0743 12.8814 28.9493 10.7535C26.8243 8.62585 24.2271 7.56204 21.1576 7.56204C18.0884 7.56204 15.4898 8.62453 13.3619 10.7495C11.2342 12.8745 10.1704 15.4717 10.1704 18.5412C10.1704 21.6104 11.2329 24.209 13.3579 26.3369C15.4829 28.4646 18.0801 29.5284 21.1496 29.5284ZM13.7704 36.9455L21.1536 34.691L28.5368 36.9455V31.1138C28.5368 30.0045 27.2089 29.3433 26.2004 29.8054C25.8223 29.9786 25.4339 30.1304 25.0351 30.2608C23.7627 30.6765 22.4689 30.8843 21.1536 30.8843C19.8383 30.8843 18.5445 30.6765 17.2721 30.2608C16.8733 30.1304 16.4849 29.9786 16.1068 29.8054C15.0983 29.3433 13.7704 30.0045 13.7704 31.1138V36.9455Z"
                    fill="#787878"
                />
            </svg>
        ),
    },
];

export default function ServicesCards() {
    const sectionRef = useRef<HTMLElement>(null);
    const releaseRef = useRef<HTMLDivElement>(null);
    const footerTextRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const release = releaseRef.current;
            if (!section || !release) return;

            const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", section);

            // Entrance fade (matches brilean.com/home-services.js)
            gsap.from(cards, {
                opacity: 0,
                stagger: 0.1,
                duration: 0.4,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top center",
                    scrub: false,
                },
            });

            // Scroll-triggered card stacking & progressive scale (exact Brilean logic)
            cards.forEach((card, i) => {
                gsap.to(card, {
                    scale: 0.9 + i * 0.02,
                    transformOrigin: "center center",
                    ease: "none",
                    scrollTrigger: {
                        trigger: card,
                        start: () => {
                            const step = window.innerWidth < 640 ? 20 : 30;
                            return `top-=${step * i} 20%`;
                        },
                        end: "top 10%",
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });

                ScrollTrigger.create({
                    trigger: card,
                    start: () => {
                        const step = window.innerWidth < 640 ? 14 : 20;
                        return `top-=${step * i} 20%`;
                    },
                    end: "top center-=20%",
                    endTrigger: release,
                    pin: true,
                    pinSpacing: false,
                    invalidateOnRefresh: true,
                });
            });

            // Closing statement reveal below the stack
            if (footerTextRef.current) {
                gsap.fromTo(
                    footerTextRef.current,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: footerTextRef.current,
                            start: "top bottom-=10%",
                            scrub: false,
                        },
                    }
                );
            }
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="services"
            className="relative z-20 w-full bg-white py-12 text-zinc-950 md:py-16 lg:py-[7.5rem]"
        >
            <div className="mx-auto w-full max-w-[100rem] px-5 md:px-8 lg:px-16">
                <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-5">
                    {/* Top-left Sticky Badge ("WHAT WE DO") */}
                    <div className="lg:col-span-3">
                        <div className="lg:sticky lg:top-16">
                            <div className="w-fit rounded-[2px] bg-[#ebebeb] px-2 py-1 text-xs font-normal uppercase tracking-normal text-black sm:text-sm">
                                What I do
                            </div>
                        </div>
                    </div>

                    {/* Stacked Cards Column (col 4..10 on desktop, matching Brilean) */}
                    <div className="md:px-8 lg:col-start-4 lg:col-end-10 lg:mt-[3.75rem] lg:px-0">
                        <ul role="list" className="relative flex flex-col">
                            {services.map((service, i) => (
                                <li
                                    key={service.title}
                                    data-stack-card
                                    style={{ zIndex: i + 1 }}
                                    className="mb-1 flex min-h-[8.5rem] w-full items-center justify-start rounded-2xl border border-[#d1d1d1] bg-white p-6 will-change-transform"
                                >
                                    <div className="mr-6 shrink-0 sm:mr-12">
                                        {service.icon}
                                    </div>
                                    <div className="flex w-full flex-col items-start gap-2.5 sm:w-[75%] sm:gap-4">
                                        <h2 className="text-xl font-normal leading-[1.2] tracking-tight text-black sm:text-[1.75rem]">
                                            {service.title}
                                        </h2>
                                        <p className="text-sm leading-snug text-zinc-600 sm:text-base">
                                            {service.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {/* Release trigger spacer (matches .home-services_release) */}
                        <div ref={releaseRef} className="relative z-0 -mt-8 h-32 w-full" />
                    </div>
                </div>

                {/* Closing text below the released stack */}
                <div
                    ref={footerTextRef}
                    className="mx-auto mt-12 flex w-full max-w-[49rem] flex-col items-center gap-10 text-center sm:mt-16"
                >
                    <p className="text-balance text-2xl font-normal leading-[1.15] tracking-[-0.03em] text-black sm:text-4xl lg:text-[3rem]">
                        We don’t offer a fixed stack. We adapt to what your product needs — fast or foundational, frontend or backend.
                    </p>
                </div>
            </div>
        </section>
    );
}
