import { useRef, useEffect } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ from, to }) {
    const nodeRef = useRef();

    useEffect(() => {
        const node = nodeRef.current;
        const controls = animate(from, to, {
            duration: 4,
            ease: "easeOut",
            onUpdate(value) {
                node.textContent = Math.round(value);
            },
        });
        return () => controls.stop();
    }, [from, to]);

    return <span ref={nodeRef} />;
}

export default function Hero() {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative z-10 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-200/20 blur-[100px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative z-10"
            >
                <h1 className="text-4xl md:text-6xl font-serif text-[var(--color-text-heading)] mb-6 tracking-wide drop-shadow-sm text-shadow-soft">
                    <span className="block mb-2 text-2xl md:text-3xl font-light italic text-[var(--color-text-main)]"> Celebrating </span>
                    <Counter from={0} to={26} /> <span className="ml-2">Years</span>
                    <span className="text-2xl md:text-3xl font-light italic text-[var(--color-text-main)] block mt-2">of Love, Strength & Togetherness</span>
                </h1>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                    className="h-[2px] w-24 md:w-48 bg-[var(--color-rose-gold)] mx-auto my-6 rounded-full"
                />

                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1.5 }}
                    className="text-2xl md:text-4xl font-medium text-[var(--color-text-main)] mb-4"
                >
                    Srikanth <span className="text-[var(--color-text-heading)] mx-2 text-3xl">❤️</span> Swapna
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3, duration: 1.5 }}
                    className="text-lg md:text-xl text-[var(--color-text-main)] italic font-light mt-4"
                >
                    “From two hearts to one beautiful family.”
                </motion.p>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 4, duration: 2, repeat: Infinity }}
                className="absolute bottom-10"
            >
                <span className="text-gray-400 text-sm tracking-widest uppercase">Scroll Gently</span>
                <div className="w-[1px] h-12 bg-gray-300 mx-auto mt-2" />
            </motion.div>
        </section>
    );
}
