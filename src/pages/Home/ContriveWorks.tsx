import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import portfolioProjects from "@/assets/portfolio_projects.json";
import { MdArrowOutward } from "react-icons/md";

export default function ContriveWorks() {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [activeFilter, setActiveFilter] = useState("ALL");
    const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
    const navigate = useNavigate();

    const cursorRef = useRef<HTMLDivElement>(null);
    const mousePos = useRef({ x: 0, y: 0 });
    const [cursorState, setCursorState] = useState<{
        active: boolean;
        type: "card" | "list" | null;
        img: string | null;
    }>({ active: false, type: null, img: null });

    const markImageBroken = (url: string) => {
        setBrokenImages((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
    };

    const isValidImage = (url?: string | null): url is string => {
        return Boolean(url && url.trim() !== "" && !brokenImages[url]);
    };

    const publicProjects = useMemo(
        () => portfolioProjects.filter((p) => p.visibility === "Public"),
        [],
    );

    const filters = useMemo(() => {
        const uniqueCats = new Set<string>();
        publicProjects.forEach((p) =>
            p.category.forEach((c) => uniqueCats.add(c.toUpperCase())),
        );
        return ["ALL", ...Array.from(uniqueCats)];
    }, [publicProjects]);

    const filteredProjects = useMemo(() => {
        if (activeFilter === "ALL") return publicProjects;
        return publicProjects.filter((p) =>
            p.category.some((c) => c.toUpperCase() === activeFilter),
        );
    }, [activeFilter, publicProjects]);

    useEffect(() => {
        if (!cursorRef.current) return;

        const xMove = gsap.quickTo(cursorRef.current, "left", {
            duration: 0.15,
            ease: "power3",
        });
        const yMove = gsap.quickTo(cursorRef.current, "top", {
            duration: 0.15,
            ease: "power3",
        });

        const handleMouseMove = (e: MouseEvent) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
            xMove(e.clientX);
            yMove(e.clientY);
        };

        const handleScroll = () => {
            const elUnderMouse = document.elementFromPoint(
                mousePos.current.x,
                mousePos.current.y,
            );

            if (elUnderMouse && !elUnderMouse.closest(".project-item")) {
                setCursorState((prev) => ({ ...prev, active: false }));
                gsap.to(cursorRef.current, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.2,
                });
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleMouseEnter = (type: "card" | "list", img: string | null) => {
        const validImg = isValidImage(img) ? img : null;
        setCursorState({ active: true, type, img: validImg });

        // Jangan tampilkan cursor preview jika di list mode dan gambarnya tidak ada/broken
        if (type === "list" && !validImg) {
            gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.15 });
            return;
        }

        gsap.to(cursorRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "back.out(1.7)",
        });
    };

    const handleMouseLeave = () => {
        setCursorState((prev) => ({ ...prev, active: false }));
        gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.2 });
    };

    return (
        <section className="w-full h-full bg-white text-black py-35 relative">
            {/* CUSTOM GSAP CURSOR */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center opacity-0 scale-0 -translate-x-1/2 -translate-y-1/2"
            >
                {cursorState.type === "card" && (
                    <div className="w-16 h-16 bg-white flex items-center justify-center text-black font-bold text-2xl shadow-xl border border-gray-200">
                        <MdArrowOutward />
                    </div>
                )}
                {cursorState.type === "list" && isValidImage(cursorState.img) && (
                    <div className="w-64 h-80 overflow-hidden border-2 border-black bg-white shadow-xl">
                        <img
                            src={cursorState.img}
                            alt="preview"
                            onError={() => {
                                if (cursorState.img) {
                                    markImageBroken(cursorState.img);
                                }
                                gsap.to(cursorRef.current, {
                                    scale: 0,
                                    opacity: 0,
                                    duration: 0.15,
                                });
                            }}
                            className="w-full h-full object-cover transition-all duration-300"
                        />
                    </div>
                )}
            </div>

            {/* HEADER & CONTROLS */}
            <div className="flex flex-col h-full px-4 md:px-10 md:flex-row justify-between">
                <h2 className="text-4xl md:text-5xl mb-9 font-black uppercase">
                    CONTRIVED WORKS
                </h2>

                <div className="flex flex-wrap items-end gap-y-2 mt-6 md:mt-0">
                    {/* Filters */}
                    <div className="flex flex-wrap text-sm font-bold">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`h-full border border-black px-4 py-2 transition-colors uppercase ${
                                    activeFilter === filter
                                        ? "bg-black text-white"
                                        : "bg-white text-black hover:bg-gray-100"
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* View Toggles */}
                    <div className="flex border border-black h-full">
                        <button
                            onClick={() => setViewMode("grid")}
                            aria-label="Grid View"
                            className={`flex h-full items-start p-2 transition-colors ${
                                viewMode === "grid"
                                    ? "bg-black text-white"
                                    : "bg-white text-black hover:bg-gray-100"
                            }`}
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
                            onClick={() => setViewMode("list")}
                            aria-label="List View"
                            className={`flex h-full items-start p-2 border-l border-black transition-colors ${
                                viewMode === "list"
                                    ? "bg-black text-white"
                                    : "bg-white text-black hover:bg-gray-100"
                            }`}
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

            <hr className="border-black border-t-1 w-full" />

            {/* PROJECT ITEMS */}
            <div
                className="w-full px-4 md:px-10 transition-all duration-500"
                onMouseLeave={handleMouseLeave}
            >
                {viewMode === "grid" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-t border-black">
                        {filteredProjects.map((project) => (
                            <div
                                key={project.id}
                                onClick={() =>
                                    navigate(`/work/${project.slug}`)
                                }
                                onMouseEnter={() =>
                                    handleMouseEnter("card", project.cover_img)
                                }
                                onMouseLeave={handleMouseLeave}
                                className="project-item group relative border-r border-b border-black aspect-[3/4] flex flex-col justify-between p-6 cursor-none overflow-hidden bg-white hover:bg-black hover:text-white transition-colors duration-300"
                            >
                                {isValidImage(project.cover_img) && (
                                    <img
                                        src={project.cover_img}
                                        alt=""
                                        onError={() =>
                                            markImageBroken(project.cover_img)
                                        }
                                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none"
                                    />
                                )}

                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold uppercase line-clamp-3">
                                        {project.title}
                                    </h3>
                                    <p className="text-xs font-semibold tracking-widest mt-2 uppercase">
                                        {project.category.join(" • ")}
                                    </p>
                                </div>

                                <p className="text-xs font-medium relative z-10 opacity-70 line-clamp-3">
                                    {project.tagline}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {viewMode === "list" && (
                    <div className="flex flex-col border-t border-black">
                        {filteredProjects.map((project) => (
                            <div
                                key={project.id}
                                onClick={() =>
                                    navigate(`/work/${project.slug}`)
                                }
                                onMouseEnter={() =>
                                    handleMouseEnter("list", project.cover_img)
                                }
                                onMouseLeave={handleMouseLeave}
                                className="project-item group flex flex-col md:flex-row items-start md:items-center justify-between py-6 px-4 border-b border-black cursor-none hover:bg-gray-50 transition-colors"
                            >
                                <h3 className="text-xl md:text-2xl font-bold uppercase w-full md:w-1/3">
                                    {project.title}
                                </h3>
                                <p className="text-xs md:text-sm font-semibold tracking-widest w-full md:w-1/3 md:text-center mt-2 md:mt-0 opacity-50 uppercase">
                                    {project.category.join(" • ")}
                                </p>
                                <div className="w-full md:w-1/3 flex justify-end mt-4 md:mt-0">
                                    <span className="text-2xl opacity-50 group-hover:opacity-100 transition-opacity group-hover:-translate-y-1 group-hover:translate-x-1 duration-300">
                                        <MdArrowOutward />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <hr className="border-black border-t-1 w-full" />

            {/* FOOTER BUTTON */}
            <div className="px-4 md:px-10 mt-6">
                <button
                    onClick={() => navigate("/work")}
                    className="bg-black text-white px-6 py-3 font-bold text-sm tracking-widest flex items-center gap-2 hover:bg-blue-600 transition-colors cursor-pointer"
                >
                    EXPLORE ALL WORKS <span>→</span>
                </button>
            </div>
        </section>
    );
}