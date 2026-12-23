import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import portfolioProjects from "../../assets/portfolio_projects.json";
import { LuArrowUpRight, LuArrowLeft } from "react-icons/lu"; // <-- Tambah LuArrowLeft

export default function Work() {
    const [view, setView] = useState<"grid" | "list">("grid");
    const [filter, setFilter] = useState<string>("ALL");
    const containerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    const publicProjects = useMemo(
        () => portfolioProjects.filter((p) => p.visibility === "Public"),
        []
    );

    const categories = useMemo(() => {
        const uniqueCats = new Set<string>();
        publicProjects.forEach((p) =>
            p.category.forEach((c) => uniqueCats.add(c.toUpperCase()))
        );
        return ["ALL", ...Array.from(uniqueCats)];
    }, [publicProjects]);

    const filteredWorks = useMemo(() => {
        if (filter === "ALL") return publicProjects;
        return publicProjects.filter((w) =>
            w.category.some((c) => c.toUpperCase() === filter)
        );
    }, [filter, publicProjects]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".work-reveal", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
            });
        }, containerRef);
        return () => ctx.revert();
    }, [view, filter]);

    return (
        <div
            ref={containerRef}
            className="flex flex-col py-7 bg-white text-black min-h-screen"
        >
            {/* HEADER TITLE & CONTROLS */}
            <div className="flex flex-col h-full px-4 md:px-10 md:flex-row justify-between">
                <div className="flex flex-col items-start mb-9 md:mb-0">
                    {/* BACK BUTTON */}
                    <button
                        onClick={() => navigate("/")}
                        className="flex items-center gap-2 border border-black px-3 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                        <LuArrowLeft size={16} />
                        BACK
                    </button>

                    <h2 className="text-4xl md:text-5xl font-black uppercase">
                        CONTRIVED WORKS
                    </h2>
                </div>

                <div className="flex flex-wrap items-end gap-y-2 mt-6 md:mt-0">
                    {/* Filters */}
                    <div className="flex flex-wrap text-sm font-bold">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`h-full border border-black px-4 py-2 transition-colors uppercase ${
                                    cat === filter
                                        ? "bg-black text-white"
                                        : "bg-white text-black hover:bg-gray-100"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* View Toggles */}
                    <div className="flex border border-black h-full">
                        <button
                            onClick={() => setView("grid")}
                            className={`flex h-full items-start p-2 transition-colors ${
                                view === "grid"
                                    ? "bg-black text-white"
                                    : "bg-white text-black hover:bg-gray-100"
                            }`}
                            aria-label="Grid View"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <rect x="3" y="3" width="7" height="7"></rect>
                                <rect x="14" y="3" width="7" height="7"></rect>
                                <rect x="14" y="14" width="7" height="7"></rect>
                                <rect x="3" y="14" width="7" height="7"></rect>
                            </svg>
                        </button>
                        <button
                            onClick={() => setView("list")}
                            className={`flex h-full items-start p-2 border-l border-black transition-colors ${
                                view === "list"
                                    ? "bg-black text-white"
                                    : "bg-white text-black hover:bg-gray-100"
                            }`}
                            aria-label="List View"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <line x1="3" y1="12" x2="21" y2="12"></line>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <line x1="3" y1="18" x2="21" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex h-full min-w-full mt-9 md:mt-6">
                <div className="flex min-w-10 min-h-full bg-black" />
                {/* GRID / LIST CONTENT */}
                <div className="flex flex-col w-full">
                    <hr className="border-black border-t-1 w-full" />
                    <div
                        className={`w-full transition-all duration-500 ${
                            view === "grid"
                                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                                : "flex flex-col"
                        }`}
                    >
                        {filteredWorks.map((work) => (
                            <div
                                key={work.id}
                                onClick={() => navigate(`/work/${work.slug}`)}
                                className={`work-reveal border-r-2 border-b-2 border-black flex flex-col cursor-pointer group hover:bg-gray-50 transition-colors ${
                                    view === "grid"
                                        ? "h-[400px]"
                                        : "h-auto flex-row justify-between items-center py-6"
                                }`}
                            >
                                {view === "grid" ? (
                                    <div className="project-item group relative w-full h-full flex flex-col justify-between p-6 overflow-hidden bg-white hover:bg-black hover:text-white transition-colors duration-300">
                                        {work.cover_img && (
                                            <div
                                                className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none bg-cover bg-center"
                                                style={{
                                                    backgroundImage: `url(${work.cover_img})`,
                                                }}
                                            />
                                        )}
                                        <div className="relative z-10">
                                            <h3 className="text-xl font-bold uppercase line-clamp-3">
                                                {work.title}
                                            </h3>
                                            <p className="text-xs font-semibold tracking-widest mt-2 uppercase">
                                                {work.category.join(" • ")}
                                            </p>
                                        </div>

                                        <p className="text-xs font-medium relative z-10 opacity-70 line-clamp-3">
                                            {work.tagline}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="flex items-center w-full px-6 md:px-10">
                                        <div className="w-full flex flex-col md:flex-row justify-between md:items-center gap-4 md:mr-[10vw]">
                                            <div className="flex flex-col">
                                                <h2 className="font-bold text-2xl tracking-tight group-hover:underline uppercase">
                                                    {work.title}
                                                </h2>
                                                <p className="text-xs mt-2 text-gray-600 max-w-xl">
                                                    {work.tagline}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5 shrink-0">
                                                {work.category.map((cat) => (
                                                    <span
                                                        key={cat}
                                                        className="text-[10px] h-max font-bold border-2 border-black px-2 py-0.5 inline-block uppercase"
                                                    >
                                                        {cat}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <LuArrowUpRight
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-black shrink-0"
                                            size={24}
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <hr className="border-black border-t-1 w-full" />
                </div>
                <div className="flex min-w-10 min-h-full bg-black" />
            </div>

            {/* PAGINATION */}
            <div className="flex justify-end mr-10 mt-6 work-reveal">
                <div className="flex border-2 border-black text-xs font-bold">
                    <button className="px-3 py-1 bg-black text-white border-r-2 border-black hover:bg-gray-800 transition-colors">
                        PREV
                    </button>
                    <button className="px-3 py-1 bg-white hover:bg-gray-200 border-r-2 border-black">
                        1
                    </button>
                    <button className="px-3 py-1 bg-black text-white hover:bg-gray-800 transition-colors">
                        NEXT
                    </button>
                </div>
            </div>
        </div>
    );
}