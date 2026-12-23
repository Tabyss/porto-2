import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import Logo from "@/assets/icons/logo Thabys.svg";
import Icon1 from "@/assets/icons/Git-Icon-1788C.png";
import Icon2 from "@/assets/icons/image 5.png";
import Icon3 from "@/assets/icons/image 6.png";
import Icon4 from "@/assets/icons/python-logo-only.png";
import Icon5 from "@/assets/icons/image 9.png";
import Icon6 from "@/assets/icons/nextjs-icon-light-background.png";
import Icon7 from "@/assets/icons/react-logo_dark.svg";
import Icon8 from "@/assets/icons/ts-logo-512.png";

// Definisikan Interface untuk menu agar type-safe
interface MenuItem {
    name: string;
    link: string;
}

const LandingSection = () => {
    const [time, setTime] = useState<string>("");
    const [isCopied, setIsCopied] = useState(false);
    const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

    const menus: MenuItem[] = [
        { name: "Me", link: "/about" },
        { name: "Work", link: "/work" },
    ];

    // Refs untuk GSAP Animation
    const containerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const textRefs = useRef<HTMLDivElement[]>([]);

    const addToTextRefs = (el: HTMLDivElement | null) => {
        if (el && !textRefs.current.includes(el)) {
            textRefs.current.push(el);
        }
    };

    // Animasi Load GSAP
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(textRefs.current, {
                y: 20,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                delay: 0.2,
            });

            gsap.from(logoRef.current, {
                scale: 0.5,
                opacity: 0,
                duration: 1.2,
                ease: "elastic.out(1, 0.5)",
                delay: 0.5,
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Hydration-safe real-time clock
    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
            });
            setTime(`${timeString} (GMT+7)`);
        };

        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("shabbahatha86@gmail.com");
        setIsCopied(true);
        setTimeout(() => {
            setIsCopied(false);
        }, 2000);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-screen bg-white text-black p-6 md:p-12 overflow-hidden font-sans"
        >
            {/* --- TOP SECTION --- */}
            <div
                ref={addToTextRefs}
                className="absolute top-6 md:top-12 left-6 md:left-12 right-6 md:right-12 flex justify-between items-start z-30"
            >
                <h1 className="text-xl font-bold tracking-tight">Hi! Welcome</h1>
                <h2 className="text-xl font-bold tracking-tight">
                    Shabbah Athabiyyu
                </h2>
            </div>

            {/* --- MIDDLE LEFT SECTION --- */}
            <div
                ref={addToTextRefs}
                className="absolute top-1/2 -translate-y-1/2 left-6 md:left-12 z-30"
            >
                <p className="text-sm font-bold leading-tight">
                    Contrive
                    <br />
                    In Everything
                </p>
            </div>

            {/* --- CENTER LOGO SECTION --- */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative group pointer-events-auto flex items-center justify-center w-48 h-48">
                    <div ref={logoRef} className="z-20 relative">
                        <div className="w-32 h-32 md:w-48 md:h-48 z-20">
                            <img src={Logo} alt="Logo Thabys" />
                        </div>
                    </div>

                    <div className="absolute inset-0 z-10 flex items-center justify-center">
                        {/* Git */}
                        <img
                            src={Icon1}
                            alt="git"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[200px] left-[180px] animate-[float_2s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[220px] md:group-hover:left-[220px] md:group-hover:animate-[float_2s_infinite_ease-in-out]"
                        />
                        {/* C# */}
                        <img
                            src={Icon2}
                            alt="c#"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[-100px] left-[50px] animate-[float_2.6s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[-100px] md:group-hover:left-[20px] md:group-hover:animate-[float_2.6s_infinite_ease-in-out]"
                        />
                        {/* C */}
                        <img
                            src={Icon3}
                            alt="c"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[200px] left-[-40px] animate-[float_2.8s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[200px] md:group-hover:left-[-90px] md:group-hover:animate-[float_2.8s_infinite_ease-in-out]"
                        />
                        {/* Python */}
                        <img
                            src={Icon4}
                            alt="python"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[-20px] left-[-30px] animate-[float_2.2s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[-40px] md:group-hover:left-[-70px] md:group-hover:animate-[float_2.2s_infinite_ease-in-out]"
                        />
                        {/* JS */}
                        <img
                            src={Icon5}
                            alt="js"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[30px] left-[190px] animate-[float_2.4s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[50px] md:group-hover:left-[300px] md:group-hover:animate-[float_2.4s_infinite_ease-in-out]"
                        />
                        {/* Next.js */}
                        <img
                            src={Icon6}
                            alt="next"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[-50px] left-[130px] animate-[float_2.5s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[-50px] md:group-hover:left-[180px] md:group-hover:animate-[float_2.5s_infinite_ease-in-out]"
                        />
                        {/* React */}
                        <img
                            src={Icon7}
                            alt="react"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[-130px] left-[-30px] animate-[float_2.1s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[50px] md:group-hover:left-[-150px] md:group-hover:animate-[float_2.1s_infinite_ease-in-out]"
                        />
                        {/* TS */}
                        <img
                            src={Icon8}
                            alt="ts"
                            className="w-10 h-10 absolute transition-all duration-500 ease-in-out 
                            opacity-100 top-[300px] left-[40px] animate-[float_2.3s_infinite_ease-in-out]
                            md:opacity-0 md:top-[50px] md:left-[100px] md:animate-none
                            md:group-hover:opacity-100 md:group-hover:top-[300px] md:group-hover:left-[50px] md:group-hover:animate-[float_2.3s_infinite_ease-in-out]"
                        />
                    </div>
                </div>
            </div>

            {/* --- MIDDLE RIGHT SECTION (NAVIGATION) --- */}
            <nav
                ref={addToTextRefs}
                className="absolute top-1/2 -translate-y-1/2 right-6 md:right-12 text-right z-30"
            >
                <ul
                    className="flex flex-col gap-3 text-sm font-bold"
                    onMouseLeave={() => setHoveredMenu(null)}
                >
                    {menus.map((menu) => {
                        const isOtherHovered =
                            hoveredMenu !== null && hoveredMenu !== menu.name;

                        return (
                            <li
                                key={menu.name}
                                onMouseEnter={() => setHoveredMenu(menu.name)}
                                className={`transition-all duration-300 ease-in-out ${
                                    isOtherHovered
                                        ? "blur-[2px] opacity-40"
                                        : "opacity-100"
                                }`}
                            >
                                <Link
                                    to={menu.link}
                                    className="text-black hover:text-gray-600 transition-colors inline-block"
                                >
                                    {menu.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* --- BOTTOM SECTION --- */}
            <div
                ref={addToTextRefs}
                className="absolute bottom-6 md:bottom-12 left-6 md:left-12 right-6 md:right-12 flex justify-between items-end text-xs md:text-sm z-30"
            >
                {/* Bottom Left */}
                <div
                    className="flex gap-2 items-center group cursor-pointer"
                    onClick={handleCopyEmail}
                >
                    <span className="font-bold hidden md:inline">
                        shabbahatha86@gmail.com
                    </span>
                    <span className="font-bold md:hidden">Email Me</span>
                    <span
                        className={`text-gray-500 font-medium transition-opacity duration-300 ${
                            isCopied
                                ? "opacity-100 text-green-600"
                                : "opacity-0 group-hover:opacity-100"
                        }`}
                    >
                        {isCopied ? "Copied!" : "Click to copy!"}
                    </span>
                </div>

                {/* Bottom Center (Clock) */}
                <div className="text-center absolute left-1/2 -translate-x-1/2 font-medium">
                    <p className="hidden md:block">Local Time</p>
                    <p>{time || "..."}</p>
                </div>

                {/* Bottom Right */}
                <div className="font-bold">Thabys</div>
            </div>
        </div>
    );
};

export default LandingSection;