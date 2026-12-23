import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";
import portfolioProjects from "../../assets/portfolio_projects.json";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";

function parseInline(text: string): React.ReactNode[] {
    const cleaned = text
        .replace(/\$\\Delta\\Delta G\$/g, "ΔΔG")
        .replace(/\$\\to\$/g, "→");

    const tokenRegex = /(\*\*.*?\*\*|\*[^*]+?\*|`[^`]+?`|\[[^\]]+\]\([^)]+\))/g;
    const parts = cleaned.split(tokenRegex);

    return parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={idx} className="font-extrabold">
                    {parseInline(part.slice(2, -2))}
                </strong>
            );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
            return (
                <em key={idx} className="italic">
                    {part.slice(1, -1)}
                </em>
            );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
            return (
                <code
                    key={idx}
                    className="bg-gray-100 border border-black px-1.5 py-0.5 text-xs font-mono"
                >
                    {part.slice(1, -1)}
                </code>
            );
        }
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
            return (
                <a
                    key={idx}
                    href={linkMatch[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold hover:bg-black hover:text-white px-1 transition-colors"
                >
                    {linkMatch[1]}
                </a>
            );
        }
        return part;
    });
}

// Custom Markdown Renderer without external libraries
function SimpleMarkdown({ content }: { content: string }) {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        if (!trimmed) {
            i++;
            continue;
        }

        // Horizontal Rule (---)
        if (/^---+$/.test(trimmed)) {
            elements.push(
                <hr key={i} className="border-t-2 border-black my-8" />,
            );
            i++;
            continue;
        }

        // Headings (#, ##, ###)
        if (trimmed.startsWith("### ")) {
            elements.push(
                <h3
                    key={i}
                    className="text-lg font-extrabold uppercase tracking-tight mt-6 mb-2"
                >
                    {parseInline(trimmed.slice(4))}
                </h3>,
            );
            i++;
            continue;
        }
        if (trimmed.startsWith("## ")) {
            elements.push(
                <h2
                    key={i}
                    className="text-2xl font-black uppercase tracking-tight mt-10 mb-4 border-b-2 border-black pb-2"
                >
                    {parseInline(trimmed.slice(3))}
                </h2>,
            );
            i++;
            continue;
        }
        if (trimmed.startsWith("# ")) {
            elements.push(
                <h1
                    key={i}
                    className="text-3xl font-black uppercase tracking-tight mt-8 mb-4"
                >
                    {parseInline(trimmed.slice(2))}
                </h1>,
            );
            i++;
            continue;
        }

        // Markdown Table (| col1 | col2 |)
        if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
            const tableLines: string[] = [];
            while (
                i < lines.length &&
                lines[i].trim().startsWith("|") &&
                lines[i].trim().endsWith("|")
            ) {
                tableLines.push(lines[i].trim());
                i++;
            }

            if (tableLines.length >= 2) {
                const parseRow = (row: string) =>
                    row
                        .slice(1, -1)
                        .split("|")
                        .map((cell) => cell.trim());

                const headers = parseRow(tableLines[0]);
                // Skip separator row (index 1, e.g., | :--- | :--- |)
                const bodyRows = tableLines.slice(2).map(parseRow);

                elements.push(
                    <div
                        key={`table-${i}`}
                        className="overflow-x-auto my-6 border-2 border-black"
                    >
                        <table className="w-full text-left border-collapse text-xs md:text-sm">
                            <thead className="bg-black text-white uppercase">
                                <tr>
                                    {headers.map((h, idx) => (
                                        <th
                                            key={idx}
                                            className="p-3 border border-black font-bold"
                                        >
                                            {parseInline(h)}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {bodyRows.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-gray-50">
                                        {row.map((cell, cIdx) => (
                                            <td
                                                key={cIdx}
                                                className="p-3 border border-black"
                                            >
                                                {parseInline(cell)}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>,
                );
                continue;
            }
        }

        // Ordered List (1. Item) + nested sub-bullets
        if (/^\d+\.\s+/.test(trimmed)) {
            const items: { text: string; subItems: string[] }[] = [];
            while (i < lines.length) {
                const curr = lines[i];
                const currTrimmed = curr.trim();
                if (/^\d+\.\s+/.test(currTrimmed)) {
                    items.push({
                        text: currTrimmed.replace(/^\d+\.\s+/, ""),
                        subItems: [],
                    });
                    i++;
                } else if (/^\s+[-*]\s+/.test(curr) && items.length > 0) {
                    items[items.length - 1].subItems.push(
                        currTrimmed.replace(/^[-*]\s+/, ""),
                    );
                    i++;
                } else {
                    break;
                }
            }

            elements.push(
                <ol
                    key={`ol-${i}`}
                    className="list-decimal pl-6 space-y-3 mb-4"
                >
                    {items.map((item, idx) => (
                        <li key={idx} className="pl-1">
                            <div>{parseInline(item.text)}</div>
                            {item.subItems.length > 0 && (
                                <ul className="list-disc pl-5 mt-1.5 space-y-1 text-gray-800">
                                    {item.subItems.map((sub, sIdx) => (
                                        <li key={sIdx}>{parseInline(sub)}</li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ol>,
            );
            continue;
        }

        if (/^[-*]\s+/.test(trimmed)) {
            const items: { text: string; subItems: string[] }[] = [];
            while (i < lines.length) {
                const curr = lines[i];
                const currTrimmed = curr.trim();
                const indent = curr.search(/\S/);

                if (
                    indent >= 2 &&
                    /^[-*]\s+/.test(currTrimmed) &&
                    items.length > 0
                ) {
                    items[items.length - 1].subItems.push(
                        currTrimmed.replace(/^[-*]\s+/, ""),
                    );
                    i++;
                } else if (/^[-*]\s+/.test(currTrimmed)) {
                    items.push({
                        text: currTrimmed.replace(/^[-*]\s+/, ""),
                        subItems: [],
                    });
                    i++;
                } else {
                    break;
                }
            }

            elements.push(
                <ul key={`ul-${i}`} className="list-disc pl-6 space-y-2 mb-4">
                    {items.map((item, idx) => (
                        <li key={idx} className="pl-1">
                            <div>{parseInline(item.text)}</div>
                            {item.subItems.length > 0 && (
                                <ul className="list-circle pl-5 mt-1.5 space-y-1 text-gray-800">
                                    {item.subItems.map((sub, sIdx) => (
                                        <li key={sIdx}>{parseInline(sub)}</li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>,
            );
            continue;
        }

        // Default Paragraph
        elements.push(
            <p key={i} className="leading-relaxed mb-4">
                {parseInline(trimmed)}
            </p>,
        );
        i++;
    }

    return <>{elements}</>;
}

export default function WorkDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const containerRef = useRef<HTMLDivElement>(null);

    const work =
        portfolioProjects.find((w) => w.slug === id || w.id === id) ||
        portfolioProjects[0];

    const galleryImages = [
        ...(work.cover_img ? [work.cover_img] : []),
        ...(work.media_urls || []),
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".detail-reveal", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
            });
        }, containerRef);
        return () => ctx.revert();
    }, [id]);

    return (
        <div
            ref={containerRef}
            className="min-h-screen bg-white text-black p-6 md:p-12 lg:p-20 font-sans border-[12px] md:border-[20px] border-black"
        >
            {/* BACK BUTTON */}
            <button
                onClick={() => navigate(-1)}
                className="detail-reveal flex items-center gap-2 text-xs font-bold mb-8 hover:underline cursor-pointer uppercase"
            >
                <LuArrowLeft size={16} /> BACK TO WORKS
            </button>

            {/* HEADER TITLE & ROLE */}
            <div className="detail-reveal mb-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest uppercase mb-3 text-gray-600">
                    <span>ROLE: {work.role}</span>
                    <span>•</span>
                    <span>STATUS: {work.status}</span>
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase">
                    {work.title}
                </h1>
            </div>

            {/* TAGS, TOOLS & LIVE LINK */}
            <div className="detail-reveal flex flex-col lg:flex-row justify-between items-start gap-8 mb-12 border-b-2 border-black pb-8">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2 text-xs font-bold">
                        {work.category.map((cat) => (
                            <span
                                key={cat}
                                className="border-2 border-black px-3 py-1 bg-white uppercase"
                            >
                                {cat}
                            </span>
                        ))}
                    </div>

                    {work.tools && work.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2 text-xs font-bold">
                            {work.tools.map((tool) => (
                                <span
                                    key={tool}
                                    className="bg-black text-white px-3 py-1 uppercase"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {work.live_url && (
                    <a
                        href={work.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-black text-white text-xs font-bold px-4 py-2.5 hover:bg-gray-800 transition-colors uppercase shrink-0"
                    >
                        LIVE PREVIEW <LuArrowUpRight size={16} />
                    </a>
                )}
            </div>

            {/* ARTICLE CONTENT */}
            <div className="detail-reveal max-w-4xl space-y-12">
                <section className="border-l-4 border-black pl-4 py-1">
                    <p className="text-base md:text-lg leading-relaxed font-bold">
                        {work.tagline}
                    </p>
                </section>

                {galleryImages.length > 0 && (
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {galleryImages.map((imgUrl, idx) => (
                            <div
                                key={idx}
                                className="w-full aspect-[4/3] bg-gray-100 border-2 border-black overflow-hidden"
                            >
                                <img
                                    src={imgUrl}
                                    alt={`${work.title} preview ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ))}
                    </section>
                )}

                <section className="text-sm md:text-base leading-relaxed font-medium">
                    <SimpleMarkdown content={work.portfolio_content} />
                </section>
            </div>
        </div>
    );
}
