import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "You are my favorite place.",
  "Every moment with you feels like magic.",
  "I choose you. Always.",
  "You're the reason I believe in love.",
  "My heart knew you before my eyes did.",
  "In you, I found my home.",
  "You make ordinary moments extraordinary.",
  "Loving you is the easiest thing I've ever done.",
];

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  message: string;
}

const SecretLoveMessages = () => {
  const [activeMessage, setActiveMessage] = useState<{ text: string; x: number; y: number } | null>(null);
  const [hearts] = useState<FloatingHeart[]>(() =>
    Array.from({ length: 7 }, (_, i) => ({
      id: i,
      x: 8 + Math.random() * 84,
      y: 10 + Math.random() * 80,
      size: 22 + Math.random() * 18,
      delay: Math.random() * 4,
      message: messages[i % messages.length],
    }))
  );

  const handleClick = useCallback((heart: FloatingHeart) => {
    setActiveMessage({ text: heart.message, x: heart.x, y: heart.y });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {hearts.map((heart) => (
        <motion.button
          key={heart.id}
          className="absolute pointer-events-auto cursor-pointer focus:outline-none"
          style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
          animate={{
            y: [0, -12, 0, 8, 0],
            opacity: [0.15, 0.35, 0.15],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ opacity: 0.7, scale: 1.3 }}
          onClick={() => handleClick(heart)}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill="none"
            style={{ filter: "drop-shadow(0 0 8px hsl(350, 80%, 60%))" }}
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="hsl(350, 80%, 60%)"
              opacity={0.5}
            />
          </svg>
        </motion.button>
      ))}

      {/* Glassmorphism popup */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMessage(null)}
          >
            <div className="absolute inset-0 bg-background/30 backdrop-blur-sm" />
            <motion.div
              className="relative z-10 mx-6 max-w-md w-full p-8 rounded-2xl border border-gold/20"
              style={{
                background: "linear-gradient(135deg, hsl(350 80% 60% / 0.1), hsl(38 72% 58% / 0.08))",
                backdropFilter: "blur(20px)",
                boxShadow: "0 8px 32px hsl(350 80% 60% / 0.15), inset 0 1px 0 hsl(38 72% 58% / 0.2)",
              }}
              initial={{ scale: 0.7, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sparkles */}
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-gold"
                  style={{
                    left: `${15 + Math.random() * 70}%`,
                    top: `${10 + Math.random() * 80}%`,
                    fontSize: 10 + Math.random() * 8,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                >
                  ✦
                </motion.div>
              ))}

              <div className="text-center relative z-10">
                <motion.div
                  className="text-4xl mb-4"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  💝
                </motion.div>
                <p className="font-calligraphy text-2xl md:text-3xl text-foreground leading-relaxed">
                  "{activeMessage.text}"
                </p>
                <p className="font-body text-sm text-muted-foreground mt-4">
                  tap anywhere to close
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SecretLoveMessages;
