import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HeartbeatMoment = () => {
  const [activated, setActivated] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleClick = () => {
    if (activated) return;
    setActivated(true);
    setTimeout(() => setShowText(true), 1500);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Glow background pulse */}
          <AnimatePresence>
            {activated && (
              <motion.div
                className="absolute inset-0 -m-20 rounded-full"
                style={{
                  background: "radial-gradient(circle, hsl(350 80% 60% / 0.15), transparent 70%)",
                }}
                animate={{
                  scale: [1, 1.3, 1, 1.25, 1],
                  opacity: [0.3, 0.6, 0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </AnimatePresence>

          <motion.p
            className="font-serif text-xl md:text-2xl text-muted-foreground mb-8 italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Place your hand on your heart…
          </motion.p>

          <motion.button
            className="relative mx-auto block focus:outline-none"
            onClick={handleClick}
            whileHover={!activated ? { scale: 1.1 } : {}}
            whileTap={!activated ? { scale: 0.95 } : {}}
            animate={
              activated
                ? {
                    scale: [1, 1.15, 1, 1.12, 1],
                  }
                : {}
            }
            transition={
              activated
                ? {
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : {}
            }
          >
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="hsl(350, 80%, 60%)"
              className="drop-shadow-lg"
              style={{
                filter: activated
                  ? "drop-shadow(0 0 20px hsl(350, 80%, 60%)) drop-shadow(0 0 40px hsl(350, 80%, 60%))"
                  : "drop-shadow(0 0 8px hsl(350, 80%, 40%))",
                transition: "filter 0.5s",
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>

            {!activated && (
              <motion.span
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-body text-sm text-muted-foreground whitespace-nowrap"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                tap to feel
              </motion.span>
            )}
          </motion.button>

          <AnimatePresence>
            {showText && (
              <motion.div
                className="mt-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <p className="font-calligraphy text-4xl md:text-6xl glow-text text-rose-light">
                  Mine beats for you.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default HeartbeatMoment;
