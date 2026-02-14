import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const memories = [
  {
    id: 1,
    caption: "Our first trip together.",
    gradient: "from-rose/30 via-rose/10 to-transparent",
  },
  {
    id: 2,
    caption: "The day you made me laugh nonstop.",
    gradient: "from-gold/25 via-gold/10 to-transparent",
  },
  {
    id: 3,
    caption: "Dancing under the moonlight.",
    gradient: "from-rose-light/30 via-rose/10 to-transparent",
  },
  {
    id: 4,
    caption: "That perfect morning together.",
    gradient: "from-gold/20 via-rose/10 to-transparent",
  },
];

const CinematicMemories = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-24 px-6">
      <motion.h2
        className="font-calligraphy text-4xl md:text-6xl text-center text-gradient-romantic mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Slow-Motion Memories
      </motion.h2>

      <div className="max-w-4xl mx-auto">
        {/* Main cinematic display */}
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-gold/15">
          {/* Vignette overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              boxShadow: "inset 0 0 100px 40px hsl(340, 30%, 8%)",
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className={`absolute inset-0 bg-gradient-to-br ${memories[current].gradient}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1.15 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.2 },
                scale: { duration: 12, ease: "linear" },
              }}
            >
              {/* Heart placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-20 h-20 text-foreground/10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Handwritten caption */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`caption-${current}`}
              className="absolute bottom-0 left-0 right-0 z-20 p-8 bg-gradient-to-t from-background/80 to-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p className="font-calligraphy text-2xl md:text-4xl text-foreground/90 glow-text">
                "{memories[current].caption}"
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Film grain overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-3 mt-6">
          {memories.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                i === current
                  ? "bg-gold scale-125 shadow-lg shadow-gold/30"
                  : "bg-muted hover:bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        {/* Auto-advance */}
        <AutoAdvance current={current} total={memories.length} onNext={setCurrent} />
      </div>
    </section>
  );
};

const AutoAdvance = ({
  current,
  total,
  onNext,
}: {
  current: number;
  total: number;
  onNext: (i: number) => void;
}) => {
  useEffect(() => {
    const interval = setInterval(() => {
      onNext((current + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [current, total, onNext]);

  // Progress bar
  return (
    <div className="max-w-xs mx-auto mt-4 h-0.5 bg-muted rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-gold/50"
        key={current}
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 6, ease: "linear" }}
      />
    </div>
  );
};

export default CinematicMemories;
