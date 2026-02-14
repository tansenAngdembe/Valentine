import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fireworkColors = [
  "hsl(350, 80%, 60%)",
  "hsl(38, 72%, 58%)",
  "hsl(350, 90%, 75%)",
  "hsl(38, 80%, 72%)",
  "hsl(340, 50%, 85%)",
];

const Firework = ({ x, y, delay }: { x: number; y: number; delay: number }) => (
  <>
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const distance = 60 + Math.random() * 40;
      return (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: x,
            top: y,
            backgroundColor: fireworkColors[i % fireworkColors.length],
          }}
          initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
          animate={{
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            scale: [0, 1.5, 0],
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      );
    })}
  </>
);

// Slow-falling petal component
const SlowPetal = ({ delay }: { delay: number }) => {
  const x = Math.random() * 100;
  const size = 16 + Math.random() * 12;
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: -30 }}
      initial={{ y: 0, rotate: 0, opacity: 0 }}
      animate={{
        y: ["0vh", "110vh"],
        rotate: [0, 360 + Math.random() * 360],
        x: [0, Math.sin(delay) * 60],
        opacity: [0, 0.8, 0.8, 0],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C8 6 2 9 2 13c0 3 2 5 5 5 2 0 3.5-1 5-3 1.5 2 3 3 5 3 3 0 5-2 5-5 0-4-6-7-10-11z"
          fill="hsl(350, 80%, 65%)"
          opacity={0.6}
        />
      </svg>
    </motion.div>
  );
};

// Confetti piece
const Confetti = ({ delay }: { delay: number }) => {
  const x = 30 + Math.random() * 40;
  const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
  return (
    <motion.div
      className="absolute w-2 h-3 rounded-sm"
      style={{ left: `${x}%`, top: "40%", backgroundColor: color }}
      initial={{ y: 0, opacity: 1, rotate: 0 }}
      animate={{
        y: [0, -100 - Math.random() * 150, 400],
        x: [-50 + Math.random() * 100],
        rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
        opacity: [0, 1, 1, 0],
      }}
      transition={{ duration: 3, delay, ease: "easeOut" }}
    />
  );
};

const FireworksSurprise = () => {
  const [phase, setPhase] = useState<"button" | "question" | "yes">("button");

  return (
    <section className="py-24 px-6 text-center" id="proposal">
      {phase === "button" && (
        <motion.button
          className="glow-button px-10 py-4 rounded-full font-serif text-lg text-primary-foreground tracking-wider"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setPhase("question")}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ✦ A Surprise Awaits ✦
        </motion.button>
      )}

      <AnimatePresence>
        {phase === "question" && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-background/90 backdrop-blur-md" />

            {/* Fireworks */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <Firework x={window.innerWidth * 0.2} y={window.innerHeight * 0.3} delay={0} />
              <Firework x={window.innerWidth * 0.7} y={window.innerHeight * 0.2} delay={0.3} />
              <Firework x={window.innerWidth * 0.5} y={window.innerHeight * 0.4} delay={0.6} />
              <Firework x={window.innerWidth * 0.3} y={window.innerHeight * 0.5} delay={0.9} />
              <Firework x={window.innerWidth * 0.8} y={window.innerHeight * 0.6} delay={1.2} />
            </div>

            <motion.div
              className="relative z-10 text-center px-6"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", damping: 12 }}
            >
              <motion.div
                className="text-7xl mb-6"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                💖
              </motion.div>
              <h2 className="font-calligraphy text-4xl md:text-7xl text-gradient-romantic mb-6">
                Will You Be My
              </h2>
              <h2 className="font-calligraphy text-5xl md:text-8xl glow-text text-rose-light">
                Forever Valentine?
              </h2>
              <motion.button
                className="mt-10 glow-button px-12 py-4 rounded-full font-serif text-lg text-primary-foreground tracking-wider"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPhase("yes")}
              >
                Yes, Forever ♥
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* "She said YES" celebration */}
      <AnimatePresence>
        {phase === "yes" && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Blurred golden background */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at center, hsl(38 72% 58% / 0.2), hsl(340 30% 8%) 70%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
            <div className="absolute inset-0 backdrop-blur-sm" />

            {/* Slow-motion rose petals */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 25 }).map((_, i) => (
                <SlowPetal key={`petal-${i}`} delay={i * 0.3} />
              ))}
            </div>

            {/* Confetti burst */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 30 }).map((_, i) => (
                <Confetti key={`conf-${i}`} delay={0.5 + i * 0.05} />
              ))}
            </div>

            {/* Mini fireworks */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <Firework x={window.innerWidth * 0.15} y={window.innerHeight * 0.25} delay={1} />
              <Firework x={window.innerWidth * 0.85} y={window.innerHeight * 0.2} delay={1.5} />
              <Firework x={window.innerWidth * 0.5} y={window.innerHeight * 0.15} delay={2} />
            </div>

            {/* Golden light burst */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 50% 50%, hsl(38 72% 58% / 0.3), transparent 60%)",
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 2, 1.5], opacity: [0, 0.8, 0.4] }}
              transition={{ duration: 2, ease: "easeOut" }}
            />

            <motion.div
              className="relative z-10 text-center px-6"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, type: "spring", damping: 10 }}
            >
              <motion.div
                className="text-8xl mb-6"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: [0, 1.3, 1], rotate: 0 }}
                transition={{ delay: 1, duration: 1 }}
              >
                💍
              </motion.div>
              <motion.h2
                className="font-calligraphy text-5xl md:text-8xl glow-gold text-gold mb-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
              >
                “Hearts Aligned. Promise Sealed.” ❤️✨              </motion.h2>
              <motion.p
                className="font-body text-lg text-foreground/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
              >
                Forever begins now
              </motion.p>
              <motion.button
                className="mt-8 font-body text-sm text-muted-foreground underline underline-offset-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                onClick={() => setPhase("button")}
              >
                close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FireworksSurprise;
