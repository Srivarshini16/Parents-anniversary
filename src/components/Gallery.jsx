import { motion } from "framer-motion";

const images = [
    {
        src: "/images/wedding.jpg", // User to provide: Wedding Photo
        alt: "Wedding Day",
        text: "Where forever began.",
    },
    {
        src: "/images/journey.jpg", // User to provide: Early travel/nature photo
        alt: "Early Adventures",
        text: "Building dreams and exploring memories, hand in hand.",
    },
    {
        src: "/images/family.jpg", // User to provide: Family photo
        alt: "Family Love",
        text: "Turning love into a home and a beautiful family.",
    },
    {
        src: "/images/travel.jpg", // User to provide: Waterfall/Nature photo
        alt: "Travel Moments",
        text: "Still discovering the world and each other after 26 years.",
    },
    {
        src: "/images/recent.jpg", // User to provide: Recent photo (Temple/Event)
        alt: "Recent Memories",
        text: "Growing older, growing stronger, growing closer.",
    },
];

const cardVariants = {
    offscreen: {
        y: 50,
        opacity: 0,
        scale: 0.95,
    },
    onscreen: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            bounce: 0.4,
            duration: 1.2,
        },
    },
};

export default function Gallery() {
    return (
        <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto flex flex-col gap-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-serif text-[var(--color-text-heading)] mb-4 text-shadow-soft">
                    Their Beautiful Journey
                </h2>
                <div className="w-24 h-[2px] bg-[var(--color-rose-gold)] mx-auto rounded-full" />
            </div>

            {images.map((item, index) => (
                <motion.div
                    key={index}
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 0.4 }}
                    variants={cardVariants}
                    className="flex flex-col items-center text-center"
                >
                    <div className="relative group">
                        {/* Image Frame */}
                        <div className="absolute inset-0 border-[1px] border-[var(--color-rose-gold)] rounded-2xl transform translate-x-3 translate-y-3 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />

                        <figure className="relative overflow-hidden rounded-2xl shadow-xl transition-shadow duration-500 group-hover:shadow-2xl">
                            <img
                                src={item.src}
                                alt={item.alt}
                                className="w-full max-w-[400px] h-auto object-cover md:max-w-[500px] aspect-[3/4]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-text-main)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </figure>
                    </div>

                    <motion.p
                        variants={{
                            offscreen: { opacity: 0, y: 20 },
                            onscreen: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 1 } }
                        }}
                        className="mt-8 text-xl md:text-2xl font-serif italic text-[var(--color-text-main)]"
                    >
                        “{item.text}”
                    </motion.p>
                </motion.div>
            ))}
        </section>
    );
}
