import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HeartParticles = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();
      setHearts((prev) => [
        ...prev.slice(-15),
        { id, x: 30 + Math.random() * 40, y: 60 + Math.random() * 20 },
      ]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute text-rose"
            style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
            initial={{ opacity: 1, scale: 1, y: 0 }}
            animate={{ opacity: 0, scale: 0.3, y: -120 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
          >
            ❤
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default HeartParticles;
