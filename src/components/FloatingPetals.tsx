import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
}

const FloatingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 6 + Math.random() * 6,
      size: 12 + Math.random() * 18,
      rotation: Math.random() * 360,
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{ left: `${petal.x}%`, top: -30 }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.sin(petal.id) * 80],
            rotate: [0, petal.rotation + 720],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 2C8 6 2 9 2 13c0 3 2 5 5 5 2 0 3.5-1 5-3 1.5 2 3 3 5 3 3 0 5-2 5-5 0-4-6-7-10-11z"
              fill="hsl(350, 80%, 65%)"
              opacity={0.7}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingPetals;
