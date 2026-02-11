import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Message() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9], [0, 1, 1]); // Stay visible longer
    const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

    return (
        <section ref={ref} className="min-h-[80vh] flex items-center justify-center p-8 bg-[var(--color-bg-start)]/50 relative overflow-hidden">
            {/* Subtle floral texture placeholder - can be CSS pattern */}
            <div
                className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(#b76e79 1px, transparent 1px)",
                    backgroundSize: "20px 20px"
                }}
            ></div>

            <motion.div
                style={{ opacity, y }}
                className="relative z-10 max-w-3xl mx-auto text-center bg-[#fff5f2] shadow-xl rounded-3xl p-10 md:p-16 border-2 border-rose-100"
            >
                <h2 className="text-4xl md:text-6xl font-serif text-[#8b0022] mb-10 text-shadow-soft font-bold">
                    From the Heart
                </h2>

                <div className="space-y-8 text-xl md:text-2xl leading-relaxed text-black font-medium font-serif">
                    <p className="italic text-[#8b0022] font-semibold">To my Mummy and Daddy,</p>

                    <p>
                        Like the rivers you walk beside, your love flows with quiet strength.<br />
                        Like the temples you visit, your bond is sacred and timeless.
                    </p>

                    <p>
                        I have seen patience in your steps and joy in your shared journeys.<br />
                        Your love has shown me that home isn't just a place, but a feeling found in each other.
                    </p>

                    <p className="font-bold text-[#8b0022] mt-10 text-2xl">
                        Thank you for being my compass and my inspiration.
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
