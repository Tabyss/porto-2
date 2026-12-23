import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import image3 from "@/assets/imgs/peace.png";
import college1 from "@/assets/imgs/College 01.png";
import college2 from "@/assets/imgs/College 02.png";
import college3 from "@/assets/imgs/College 03.png";
import frame1 from "@/assets/imgs/secta.png";
import frame2 from "@/assets/imgs/porto-3.png";

gsap.registerPlugin(ScrollTrigger);

export default function ContriveSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            
            // 1. Animasi untuk Teks
            gsap.from(".animate-text", {
                y: "120%", 
                opacity: 0,
                duration: 1.2,
                ease: "power4.out",
                stagger: 0.15, 
                scrollTrigger: {
                    trigger: sectionRef.current,
                    // UBAH DI SINI: Samakan dengan gambar agar mulainya serentak
                    start: "top top", 
                    toggleActions: "play none none reverse", 
                }
            });

            // 2. Animasi Parallax untuk Gambar
            const images = gsap.utils.toArray<HTMLImageElement>(".parallax-img");

            images.forEach((img, index) => {

                gsap.fromTo(
                    img,
                    { 
                        y: "100vh",
                    },
                    {
                        y: "-150vh",
                        ease: "none",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top top", // <-- Trigger sama dengan teks
                            end: "bottom bottom",
                            scrub: 1, 
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert(); 
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full h-[300vh] bg-white">
            
            <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center bg-white">
                
                {/* --- TEKS TENGAH --- */}
                <div className="z-10 text-center font-extrabold text-4xl md:text-6xl lg:text-8xl leading-[1.2] tracking-wide text-white uppercase relative pointer-events-none mix-blend-difference">
                    <div className="overflow-hidden">
                        <span className="animate-text inline-block pb-1">
                            IF IT'S 
                        </span>
                    </div>
                    <div className="mt-2 overflow-hidden">
                        <span className="animate-text inline-block pb-1">
                            CHALLENGING AND FUN
                        </span>
                    </div>
                    <div className="mt-2 overflow-hidden">
                        <span className="animate-text inline-block pb-1">
                            I'LL CONTRIVE IT
                        </span>
                    </div>
                </div>

                <img
                    src={image3}
                    alt="Porto 1"
                    className="parallax-img absolute w-48 md:w-64 top-[0%] left-[5%] md:left-[15%] z-0 object-contain shadow-xl"
                />
                
                <img
                    src={college1}
                    alt="Porto 2"
                    className="parallax-img absolute w-56 md:w-72 top-[10%] right-[5%] md:right-[15%] z-0 object-contain shadow-2xl"
                />
                
                <img
                    src={college2}
                    alt="Porto 3"
                    className="parallax-img absolute w-40 md:w-56 left-[40%] z-0 object-contain shadow-lg"
                />
                <img
                    src={college3}
                    alt="Porto 4"
                    className="parallax-img absolute w-40 md:w-56 top-[100%] left-[50%] z-0 object-contain shadow-lg"
                />
                <img
                    src={frame1}
                    alt="Porto 5"
                    className="parallax-img absolute w-40 md:w-56 top-[150%] left-[40%] z-0 object-contain shadow-lg"
                />
                <img
                    src={frame2}
                    alt="Porto 6"
                    className="parallax-img absolute w-40 md:w-56 top-[90%] left-[10%] z-0 object-contain shadow-lg"
                />
            </div>
        </section>
    );
}