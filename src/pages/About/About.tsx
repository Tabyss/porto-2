import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import me from "@/assets/imgs/me.jpeg";
import { Link } from "react-router-dom";

// Tipe props untuk komponen SocialDot
interface SocialDotProps {
    href: string;
    icon: React.ReactNode;
    title: string;
}

// Tipe data untuk role & daftar project saat di-hover
interface RoleItem {
    id: string;
    title: string;
    isBlurred?: boolean;
    projects: { name: string; url: string }[];
}

const LEFT_ROLES: RoleItem[] = [
    {
        id: "web-dev",
        title: "Web Developer",
        projects: [
            { name: "ThabReader", url: "https://reader.thabys.my.id/" },
            { name: "YOLOR", url: "https://yolor.vercel.app/" },
            { name: "Vocab Flashcard", url: "https://github.com/Tabyss/vocab-flashcard" },
        ],
    },
    {
        id: "data-science",
        title: "Data Scientist",
        isBlurred: false,
        projects: [
            { name: "Porto Analyst", url: "https://github.com/Tabyss/Analyst-Porto" },
        ],
    },
    {
        id: "ml",
        title: "Machine Learning",
        projects: [
            { name: "DNA Error Identify", url: "https://colab.research.google.com/drive/1MuLqe0DW0F-BGwH5UkIdvSi3PkEi2PM1?usp=sharing" },
            { name: "Store Sales", url: "https://colab.research.google.com/drive/1SeQiXpKFeNgK-mMhCMMbFwdVFOMoReMx?usp=sharing" },
            { name: "Indo-RoBERTa Sentiment News", url: "https://colab.research.google.com/drive/1NhpcHF2iyZToGvV5JO86LfqspvdoIUx6?usp=sharing" },
        ],
    },
];

const RIGHT_ROLES: RoleItem[] = [
    {
        id: "iot",
        title: "Internet of Things",
        isBlurred: true,
        projects: [
            { name: "Smart Aquascape Monitor", url: "/work#aquascape" },
            { name: "ESP32 Telemetry Hub", url: "/work#esp32" },
        ],
    },
    {
        id: "ai",
        title: "Artificial Intelligence",
        projects: [
            { name: "Protein Stability Pipeline", url: "https://github.com/Tabyss/EnzymeDesign" },
        ],
    },
];

const ALL_ROLES = [...LEFT_ROLES, ...RIGHT_ROLES];

const SocialDot: React.FC<SocialDotProps> = ({ href, icon, title }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={title}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black flex items-center justify-center group hover:scale-110 transition-transform duration-300 relative cursor-pointer"
        >
            <span className="text-white group-hover:opacity-100 transition-opacity duration-300">
                {icon}
            </span>
        </a>
    );
};

const About: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hoveredRole, setHoveredRole] = useState<string | null>(null);

    const activeRoleData = ALL_ROLES.find((r) => r.id === hoveredRole);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".gsap-reveal",
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: "power4.out",
                    delay: 0.2,
                },
            );

            gsap.fromTo(
                ".gsap-dot",
                { scale: 0, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "back.out(1.5)",
                    delay: 1.2,
                },
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const renderRoleItem = (role: RoleItem, align: "left" | "right") => {
        const isDisabled = Boolean(role.isBlurred);
        const isHovered = !isDisabled && hoveredRole === role.id;
        const isAnyHovered = hoveredRole !== null;

        let blurStyle = "";
        if (isDisabled) {
            // Selalu blur dan semakin meredup jika role lain sedang di-hover
            blurStyle = isAnyHovered
                ? "blur-[5px] opacity-25"
                : "blur-[2.5px] opacity-65";
        } else if (isHovered) {
            blurStyle = "blur-0 opacity-100";
        } else if (isAnyHovered) {
            blurStyle = "blur-[5px] opacity-30";
        } else {
            blurStyle = "opacity-100";
        }

        return (
            <div
                key={role.id}
                onMouseEnter={() => {
                    if (!isDisabled) setHoveredRole(role.id);
                }}
                className={`relative flex flex-col ${
                    isDisabled ? "pointer-events-none" : ""
                } ${
                    align === "right"
                        ? "items-start xl:items-end text-left xl:text-right"
                        : "items-start text-left"
                }`}
            >
                <h2
                    className={`text-4xl md:text-5xl lg:text-[4rem] font-bold leading-[1.1] tracking-tighter transition-all duration-300 select-none ${
                        isDisabled ? "cursor-default" : "cursor-pointer"
                    } ${blurStyle}`}
                >
                    {role.title}
                </h2>
            </div>
        );
    };

    return (
        <div
            ref={containerRef}
            className="min-h-screen bg-white text-black p-6 md:p-12 relative flex flex-col font-sans uppercase overflow-hidden"
        >
            {/* Wrapper utama area Roles */}
            <div
                onMouseLeave={() => setHoveredRole(null)}
                className="w-full mb-[30vh] relative z-30"
            >
                <div className="flex flex-col xl:flex-row justify-between w-full gap-12 xl:gap-0">
                    {/* Kolom Kiri */}
                    <div className="gsap-reveal flex flex-col">
                        {LEFT_ROLES.map((role) => renderRoleItem(role, "left"))}
                    </div>

                    {/* Kolom Kanan */}
                    <div className="gsap-reveal flex flex-col items-start xl:items-end text-left xl:text-right mt-4 xl:mt-0">
                        <div className="flex flex-col mb-4 w-full">
                            {RIGHT_ROLES.map((role) =>
                                renderRoleItem(role, "right"),
                            )}
                        </div>
                        <p
                            className={`text-[10px] md:text-xs font-bold leading-snug max-w-[380px] text-justify transition-all duration-300 ${
                                hoveredRole
                                    ? "blur-[4px] opacity-25"
                                    : "opacity-100"
                            }`}
                        >
                            I know this might come across as a bit much, but the
                            work I'm showcasing here is the kind that truly gets
                            me excited. So, if what I do sparks your interest in
                            exploring a potential collaboration—why not?
                        </p>
                    </div>
                </div>

                {/* FULL CONTAINER PROJECT LIST - ABSOLUTE OVERLAY */}
                <div
                    className={`absolute top-full left-0 right-0 pt-4 z-50 transition-all duration-300 ease-out ${
                        activeRoleData
                            ? "opacity-100 translate-y-0 pointer-events-auto"
                            : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                >
                    {activeRoleData && (
                        <div className="w-full bg-white/95 backdrop-blur-md border-2 border-black p-5 md:p-6">
                            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {activeRoleData.projects.map((project, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to={project.url}
                                            className="group flex items-center justify-between border border-black/20 hover:border-black p-3.5 hover:bg-black hover:text-white transition-all duration-200"
                                        >
                                            <span className="text-xs md:text-sm font-bold tracking-tight">
                                                0{idx + 1}. {project.name}
                                            </span>
                                            <span className="text-sm transform group-hover:translate-x-1 transition-transform">
                                                ↗
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex items-center justify-end border-t border-black/20 pt-3 mt-4">
                                <span className="text-xs font-bold">
                                    [ {activeRoleData.projects.length} PROJECTS
                                    ]
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Bagian Intro & Foto */}
            <div
                className={`flex flex-col-reverse xl:flex-row justify-between items-center xl:items-start mt-24 xl:mt-40 gap-16 xl:gap-0 relative transition-all duration-300 ${
                    hoveredRole ? "blur-[4px] opacity-30" : ""
                }`}
            >
                <div className="gsap-reveal w-full xl:w-1/2 flex flex-col justify-center">
                    <p className="text-xs font-bold mb-4 tracking-wide">
                        So...
                        <br />
                        Let me introduce myself
                    </p>
                    <h1 className="text-6xl md:text-[5rem] font-bold leading-[0.9] tracking-tighter">
                        Shabbah
                        <br />
                        Athabiyyu
                    </h1>
                </div>

                <div className="gsap-reveal w-full xl:w-1/2 flex justify-start xl:justify-end">
                    <div className="w-full md:w-[400px] h-[500px] mt-30 bg-neutral-200 relative overflow-hidden flex-shrink-0">
                        <img
                            src={me}
                            alt="Shabbah Athabiyyu"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="gsap-reveal w-full flex justify-center xl:justify-center">
                <p className="text-[10px] md:text-xs font-bold leading-snug max-w-[320px] text-justify">
                    I always aspire to accomplish many things, provided that
                    they are beneficial to others and enjoyable for me
                    personally. At present, various efforts are underway to
                    ensure the capacity to bring all of this to fruition.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row mt-10 items-start sm:items-center gap-6 z-30">
                {/* Tombol Sosial Media */}
                <div className="flex gap-2 md:gap-3">
                    <div className="gsap-dot">
                        <SocialDot
                            href="https://instagram.com/thaby"
                            icon={<FaInstagram size={20} />}
                            title="Instagram"
                        />
                    </div>
                    <div className="gsap-dot">
                        <SocialDot
                            href="https://github.com/shasfahtur"
                            icon={<FaGithub size={20} />}
                            title="GitHub"
                        />
                    </div>
                    <div className="gsap-dot">
                        <SocialDot
                            href="https://linkedin.com/in/shabbah-athabiyyu"
                            icon={<FaLinkedin size={20} />}
                            title="LinkedIn"
                        />
                    </div>
                </div>

                <div className="gsap-dot flex items-center gap-6 text-sm font-black tracking-tight">
                    <Link
                        to="/"
                        className="hover:text-neutral-500 transition-colors relative"
                    >
                        [ HOME ]
                    </Link>
                    <Link
                        to="/work"
                        className="hover:text-neutral-500 transition-colors relative "
                    >
                        [ WORK ]
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;