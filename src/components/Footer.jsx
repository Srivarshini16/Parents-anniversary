import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Footer() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

    return (
        <footer ref={ref} className="bg-[var(--color-rose-gold)] text-white relative flex flex-col items-center justify-center p-8 md:p-12 overflow-hidden">
            {/* Background Petals - slightly more visible here */}
            <div className="absolute inset-0 z-0 bg-[var(--color-bg-end)]/20 pointer-events-none" />

            <motion.div
                style={{ scale, y }}
                className="relative z-10 text-center flex flex-col items-center gap-8 md:gap-12"
            >
                <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-wide">
                    “Forever Grateful to Be Your Daughters ❤️”
                </h2>

                <div className="w-24 h-[2px] bg-white opacity-50 mx-auto rounded-full" />

                <p className="text-lg md:text-xl font-light italic opacity-90">
                    Happy 26th Anniversary, Mummy and Daddy.<br />
                    May your love continue to shine brighter with every passing year.
                </p>
            </motion.div>

            {/* Floating Heart Animation - Simple CSS or SVG */}
            <div className="mt-12 opacity-80 animate-pulse">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-16 h-16 text-rose-200"
                >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            </div>

        </footer>
    );
}
