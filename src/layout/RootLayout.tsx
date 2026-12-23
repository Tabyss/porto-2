// src/layouts/RootLayout.tsx
import { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";

export default function RootLayout() {
    const lenisRef = useRef<LenisRef | null>(null);

    useEffect(() => {
        function update(time: number) {
            lenisRef.current?.lenis?.raf(time * 1000);
        }

        gsap.ticker.add(update);

        return () => {
            gsap.ticker.remove(update);
        };
    }, []);

    return (
        <ReactLenis
            ref={lenisRef}
            autoRaf={false}
            root
            options={{ lerp: 0.07 }}
        >
            <main>
                <Outlet />
            </main>
        </ReactLenis>
    );
}
