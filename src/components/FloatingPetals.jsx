import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingPetals() {
    const [petals, setPetals] = useState([]);

    useEffect(() => {
        // Generate random petals
        const newPetals = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // percentage
            y: Math.random() * 100, // percentage
            size: Math.random() * 20 + 10, // px
            duration: Math.random() * 20 + 10, // s
            delay: Math.random() * 5, // s
        }));
        setPetals(newPetals);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    initial={{ y: -100, x: `${petal.x}vw`, opacity: 0, rotate: 0 }}
                    animate={{
                        y: "110vh",
                        x: `${petal.x + (Math.random() * 10 - 5)}vw`, // Drift slightly
                        opacity: [0, 0.8, 0],
                        rotate: 360,
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: "linear",
                    }}
                    style={{
                        width: petal.size,
                        height: petal.size,
                        // Simple petal shape using CSS clip-path or rounded corners
                        borderRadius: "50% 0 50% 0",
                        background: "linear-gradient(135deg, #fad0c4 0%, #ff9a9e 100%)",
                        position: "absolute",
                        top: -50,
                    }}
                />
            ))}
        </div>
    );
}
