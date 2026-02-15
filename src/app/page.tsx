"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ───────── petits helpers ───────── */
const random = (min: number, max: number) => Math.random() * (max - min) + min;

/* ───────── Cœurs flottants ───────── */
function FloatingHearts() {
    const hearts = Array.from({ length: 25 }, (_, i) => ({
        id: i,
        x: random(0, 100),
        size: random(12, 32),
        duration: random(6, 14),
        delay: random(0, 8),
        opacity: random(0.15, 0.5),
    }));

    return (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
            {hearts.map((h) => (
                <motion.div
                    key={h.id}
                    className="absolute text-pink-400"
                    style={{
                        left: `${h.x}%`,
                        fontSize: h.size,
                        opacity: h.opacity,
                        bottom: -40,
                    }}
                    animate={{
                        y: [0, -1200],
                        x: [0, random(-40, 40), random(-20, 20), 0],
                        rotate: [0, random(-30, 30), 0],
                    }}
                    transition={{
                        duration: h.duration,
                        delay: h.delay,
                        repeat: Infinity,
                        ease: "easeOut",
                    }}
                >
                    ♥
                </motion.div>
            ))}
        </div>
    );
}

/* ───────── Particules étincelles ───────── */
function Sparkles() {
    const dots = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: random(0, 100),
        y: random(0, 100),
        size: random(1, 3),
        duration: random(2, 5),
        delay: random(0, 4),
    }));

    return (
        <div className="pointer-events-none fixed inset-0 z-0">
            {dots.map((d) => (
                <motion.div
                    key={d.id}
                    className="absolute rounded-full bg-pink-200"
                    style={{
                        left: `${d.x}%`,
                        top: `${d.y}%`,
                        width: d.size,
                        height: d.size,
                    }}
                    animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
                    transition={{
                        duration: d.duration,
                        delay: d.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

/* ───────── Carousel infini ───────── */
const photos = [
    { id: 1, src: "/photos/us-0.jpg", alt: "Nous 1" },
    { id: 2, src: "/photos/us-1.jpeg", alt: "Nous 2" },
    { id: 3, src: "/photos/us-2.jpg", alt: "Nous 3" },
    { id: 4, src: "/photos/us-3.jpg", alt: "Nous 4" },
    { id: 5, src: "/photos/us-4.jpeg", alt: "Nous 5" },
    { id: 6, src: "/photos/us-5.jpg", alt: "Nous 6" },
];

function InfiniteCarousel() {
    // On duplique les photos pour créer l'effet infini
    const duplicated = [...photos, ...photos];
    const cardWidth = 220; // px par carte + gap
    const totalWidth = photos.length * cardWidth;

    return (
        <motion.div
            className="w-full overflow-hidden py-8 z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.8 }}
        >
            <motion.div
                className="flex gap-4"
                animate={{ x: [0, -totalWidth] }}
                transition={{
                    x: {
                        duration: photos.length * 4,
                        repeat: Infinity,
                        ease: "linear",
                    },
                }}
            >
                {duplicated.map((photo, i) => (
                    <div
                        key={`${photo.id}-${i}`}
                        className="shrink-0 w-48 h-64 sm:w-52 sm:h-72 rounded-xl overflow-hidden border-2 border-pink-400/20 shadow-lg shadow-pink-500/10 relative group"
                    >
                        {/* Placeholder — remplace par tes vraies photos dans /public/photos/ */}
                        <div className="absolute inset-0 bg-linear-to-br from-pink-900/60 to-rose-800/60 flex items-center justify-center">
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover absolute inset-0"
                                onError={(e) => {
                                    // Si l'image n'existe pas, affiche le placeholder
                                    (
                                        e.target as HTMLImageElement
                                    ).style.display = "none";
                                }}
                            />
                        </div>
                    </div>
                ))}
            </motion.div>
        </motion.div>
    );
}

/* ───────── Enveloppe animée ───────── */
function Envelope({ onOpen }: { onOpen: () => void }) {
    return (
        <motion.div
            className="flex flex-col items-center gap-8 cursor-pointer select-none"
            onClick={onOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {/* enveloppe */}
            <motion.div
                className="relative"
                animate={{ y: [0, -10, 0] }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <div className="w-52 h-36 sm:w-64 sm:h-44 bg-linear-to-br from-pink-200 to-rose-300 rounded-xl shadow-2xl shadow-pink-500/30 flex items-center justify-center relative overflow-hidden">
                    {/* rabat */}
                    <div
                        className="absolute top-0 left-0 right-0 h-1/2 bg-linear-to-b from-rose-400 to-pink-300 rounded-t-xl"
                        style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                    />
                    {/* cœur sceau */}
                    <motion.div
                        className="relative z-10 text-5xl sm:text-6xl"
                        animate={{ scale: [1, 1.15, 1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        💌
                    </motion.div>
                </div>
            </motion.div>

            <motion.p
                className="text-pink-200/70 text-sm sm:text-base font-[family-name:var(--font-dancing)] tracking-wide"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                Appuie pour ouvrir ✨
            </motion.p>
        </motion.div>
    );
}

/* ───────── Lettre d'amour ───────── */
function LoveLetter({ onReset }: { onReset: () => void }) {
    const lines = [
        "Mon ange,",
        "",
        "Chaque jour à tes côtés est un bonheur.",
        "Tu illumines ma vie d'une lumière",
        "que rien ne pourrait remplacer.",
        "",
        "Ton sourire est mon soleil,",
        "tes rires ma mélodie préférée,",
        "et ton amour… mon plus beau trésor.",
        "",
        "Je t'aime plus que 3x1000 ❤️",
    ];

    return (
        <motion.div
            className="flex flex-col items-center gap-8 max-w-lg mx-auto px-4"
            initial={{ scale: 0.8, opacity: 0, rotateX: 90 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* carte — style lettre papier */}
            <div className="relative w-full bg-white rounded-2xl p-8 sm:p-10 shadow-xl shadow-pink-500/10 border border-pink-100">
                {/* contenu de la lettre */}
                <div className="space-y-1">
                    {lines.map((line, i) => (
                        <motion.p
                            key={i}
                            className={`
                ${i === 0 ? "text-2xl sm:text-3xl text-rose-500 font-[family-name:var(--font-dancing)] mb-4" : ""}
                ${i === lines.length - 1 ? "text-xl sm:text-2xl text-rose-500 font-[family-name:var(--font-dancing)] mt-4" : ""}
                ${i > 0 && i < lines.length - 1 ? "text-rose-900/70 font-[family-name:var(--font-playfair)] text-sm sm:text-base leading-relaxed" : ""}
                ${line === "" ? "h-3" : ""}
              `}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.4 + i * 0.12,
                                duration: 0.5,
                            }}
                        >
                            {line}
                        </motion.p>
                    ))}

                    {/* GIF à la fin de la lettre */}
                    <motion.div
                        className="mt-6 flex justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            delay: 0.4 + lines.length * 0.12 + 0.3,
                            duration: 0.6,
                        }}
                    >
                        <img
                            src="/gif/love.gif"
                            alt="Love GIF"
                            className="w-48 sm:w-56 rounded-xl"
                        />
                    </motion.div>
                </div>
            </div>

            {/* gros cœur pulsant */}
            <motion.div
                className="text-6xl sm:text-7xl heartbeat cursor-default select-none"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.2, type: "spring", stiffness: 200 }}
            >
                ❤️
            </motion.div>

            {/* bouton rejouer */}
            <motion.button
                className="text-pink-300/40 hover:text-pink-300/70 transition-colors text-xs font-[family-name:var(--font-dancing)] tracking-widest"
                onClick={onReset}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                whileHover={{ scale: 1.05 }}
            >
                Relire la lettre ↻
            </motion.button>
        </motion.div>
    );
}

/* ───────── Page principale ───────── */
export default function Home() {
    const [opened, setOpened] = useState(false);
    const [key, setKey] = useState(0);

    const handleOpen = () => setOpened(true);
    const handleReset = () => {
        setOpened(false);
        setKey((k) => k + 1);
    };

    return (
        <main className="bg-valentine min-h-screen flex flex-col items-center justify-center relative">
            <FloatingHearts />
            <Sparkles />

            {/* Titre */}
            <motion.h1
                className="text-center font-[family-name:var(--font-dancing)] text-4xl sm:text-6xl md:text-7xl text-pink-200 text-glow mb-10 sm:mb-14 z-10 px-4"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                Joyeuse Saint-Valentin
            </motion.h1>

            {/* Contenu */}
            <div className="z-10 w-full flex items-center justify-center px-4">
                <AnimatePresence mode="wait">
                    {!opened ? (
                        <motion.div
                            key={"envelope-" + key}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5, y: -30 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Envelope onOpen={handleOpen} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key={"letter-" + key}
                            className="flex flex-col items-center w-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <LoveLetter onReset={handleReset} />
                            <InfiniteCarousel />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* petit footer */}
            <motion.p
                className="absolute bottom-4 text-pink-400/20 text-xs font-[family-name:var(--font-dancing)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
            >
                fait avec ❤️ pour toi
            </motion.p>
        </main>
    );
}
