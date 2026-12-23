import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import LogoImage from "@/assets/imgs/Thabys (outline).png";
import RedGraphic from "@/assets/imgs/Asset 4.png";

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLHRElement>(null);
    const logoRef = useRef<HTMLImageElement>(null); // Ref untuk efek stiker
    const [isCopied, setIsCopied] = useState(false);

    // State untuk mendeteksi link mana yang sedang di-hover
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    const socialLinks = [
        "LinkedIn",
        "Instagram",
        "Dribbble",
        "Behance",
        "Github",
    ];
    const navLinks = ["Project", "About"];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            tl.from(".contact-info", {
                y: 20,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
            })
                .from(
                    ".footer-heading",
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.4",
                )
                .from(
                    lineRef.current,
                    {
                        scaleX: 0,
                        transformOrigin: "left center",
                        duration: 0.8,
                        ease: "expo.out",
                    },
                    "-=0.2",
                )
                .from(
                    ".footer-link",
                    {
                        y: 15,
                        duration: 0.5,
                        opacity: 0,
                        stagger: 0.05,
                        ease: "power3.out",
                    },
                    "-=0.4",
                )
                .from(
                    ".footer-graphic",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: "power3.out",
                    },
                    "-=0.6",
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // --- Efek Hover Link (Geser + Blur) ---
    const handleLinkMouseEnter = (
        e: React.MouseEvent<HTMLLIElement>,
        linkName: string,
    ) => {
        setHoveredLink(linkName);
        gsap.to(e.currentTarget, { x: 10, duration: 0.3, ease: "power2.out" });
    };

    const handleLinkMouseLeave = (e: React.MouseEvent<HTMLLIElement>) => {
        setHoveredLink(null);
        gsap.to(e.currentTarget, { x: 0, duration: 0.3, ease: "power2.out" });
    };

    // --- Efek Stiker Kelupas (3D Tilt berdasarkan Kursor) ---
    const handleLogoMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
        if (!logoRef.current) return;

        const rect = logoRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left; // Posisi X kursor di dalam gambar
        const y = e.clientY - rect.top; // Posisi Y kursor di dalam gambar

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Kalkulasi rotasi (semakin ke pinggir, semakin miring/terangkat)
        const rotateX = ((y - centerY) / centerY) * -20;
        const rotateY = ((x - centerX) / centerX) * 20;

        gsap.to(logoRef.current, {
            rotateX: rotateX,
            rotateY: rotateY,
            scale: 1.05, // Sedikit membesar saat di-hover
            transformPerspective: 500, // Memberikan kedalaman 3D
            ease: "power2.out",
            duration: 0.3,
        });
    };

    const handleLogoMouseLeave = () => {
        if (!logoRef.current) return;

        // Kembalikan ke posisi semula saat kursor keluar
        gsap.to(logoRef.current, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            ease: "power2.out",
            duration: 0.5,
        });
    };

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("shabbahatha86@gmail.com");
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <section
            ref={sectionRef}
            className="w-full min-h-[75vh] md:min-h-[60vh] bg-white text-black px-6 md:px-12 py-12 md:py-20 flex flex-col justify-between overflow-hidden"
        >
            <div className="flex flex-col md:flex-row w-full h-full">
                {/* --- BAGIAN KIRI --- */}
                <div className="w-full md:w-1/2 flex flex-col h-full  min-h-[200px] md:min-h-[400px]">
                    <div
                        className="flex flex-col items-center md:items-start cursor-pointer "
                        onClick={handleCopyEmail}
                    >
                        <p className="contact-info text-xs md:text-sm font-medium mb-1">
                            Contact
                        </p>
                        <h3 className="contact-info text-2xl md:text-3xl font-bold tracking-tight relative group">
                            shabbahatha86@gmail.com
                            <span
                                className={`absolute right-0 -bottom-5 text-xs font-bold transition-all duration-300 ${isCopied ? "opacity-100" : "text-gray-400 opacity-0 group-hover:opacity-100 group-hover:translate-y-1"}`}
                            >
                                {isCopied
                                    ? "Copied to clipboard!"
                                    : "Click to copy"}
                            </span>
                        </h3>
                        <p className="contact-info text-xs md:text-sm text-gray-600 mt-2">
                            You can contact me 24 hour
                        </p>
                    </div>

                    {/* Logo Bawah Kiri (Efek Stiker) */}
                    <div className="flex justify-center md:justify-start footer-graphic pt-20 perspective-1000">
                        <img
                            ref={logoRef}
                            src={LogoImage}
                            alt="Thabys Logo"
                            onMouseMove={handleLogoMouseMove}
                            onMouseLeave={handleLogoMouseLeave}
                            className="w-[80%] max-w-[400px] object-contain origin-center cursor-pointer transition-shadow hover:drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* --- BAGIAN KANAN --- */}
                <div className="w-full md:w-1/2 flex flex-col justify-end mt-20 md:mt-0 relative">
                    <h2 className="footer-heading text-2xl md:text-4xl font-bold text-right mb-4">
                        Let's create something fun together
                    </h2>

                    <hr
                        ref={lineRef}
                        className="border-black border-t-2 w-full mb-8"
                    />

                    <div className="flex items-start relative footer-link">
                        {/* Kolom Social Links */}
                        <ul className="flex flex-col gap-1 font-bold text-sm md:text-base w-1/3">
                            {socialLinks.map((link) => {
                                const isOtherHovered =
                                    hoveredLink !== null &&
                                    hoveredLink !== link;
                                return (
                                    <li
                                        key={link}
                                        className={`cursor-pointer w-max transition-all duration-300 ${isOtherHovered ? "blur-[2px] opacity-40" : "opacity-100"}`}
                                        onMouseEnter={(e) =>
                                            handleLinkMouseEnter(e, link)
                                        }
                                        onMouseLeave={handleLinkMouseLeave}
                                    >
                                        {link}
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Kolom Nav Links */}
                        <ul className="flex flex-col gap-1 font-bold text-sm md:text-base w-1/3">
                            {navLinks.map((link) => {
                                const isOtherHovered =
                                    hoveredLink !== null &&
                                    hoveredLink !== link;
                                return (
                                    <li
                                        key={link}
                                        className={`cursor-pointer w-max transition-all duration-300 ${isOtherHovered ? "blur-[2px] opacity-40" : ""}`}
                                        onMouseEnter={(e) =>
                                            handleLinkMouseEnter(e, link)
                                        }
                                        onMouseLeave={handleLinkMouseLeave}
                                    >
                                        {link}
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Elemen Grafis Merah Kanan */}
                        <div className="footer-graphic absolute -top-8 right-0 h-[250px]">
                            <img
                                src={RedGraphic}
                                alt="Decoration"
                                className="h-full object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
