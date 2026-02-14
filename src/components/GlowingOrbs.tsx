import { motion } from "framer-motion";

const orbs = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: 10 + Math.random() * 80,
  y: 10 + Math.random() * 80,
  size: 80 + Math.random() * 160,
  delay: Math.random() * 3,
}));

const GlowingOrbs = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {orbs.map((orb) => (
      <motion.div
        key={orb.id}
        className="absolute rounded-full"
        style={{
          left: `${orb.x}%`,
          top: `${orb.y}%`,
          width: orb.size,
          height: orb.size,
          background: `radial-gradient(circle, hsl(350 80% 60% / 0.15), transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4 + Math.random() * 3,
          delay: orb.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default GlowingOrbs;
