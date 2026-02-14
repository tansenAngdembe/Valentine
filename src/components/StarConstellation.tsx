import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

// Heart-shaped constellation points (normalized 0-1)
const heartPoints = [
  { x: 0.5, y: 0.85 },   // bottom
  { x: 0.35, y: 0.7 },
  { x: 0.2, y: 0.5 },
  { x: 0.15, y: 0.35 },
  { x: 0.2, y: 0.2 },
  { x: 0.3, y: 0.15 },
  { x: 0.4, y: 0.2 },
  { x: 0.5, y: 0.3 },    // center dip
  { x: 0.6, y: 0.2 },
  { x: 0.7, y: 0.15 },
  { x: 0.8, y: 0.2 },
  { x: 0.85, y: 0.35 },
  { x: 0.8, y: 0.5 },
  { x: 0.65, y: 0.7 },
];

// Random background stars
const bgStars = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 2,
  delay: Math.random() * 3,
  duration: 2 + Math.random() * 3,
}));

const StarConstellation = () => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ w: 600, h: 500 });

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ w: rect.width, h: Math.min(rect.width * 0.75, 500) });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scaledPoints = heartPoints.map((p) => ({
    x: p.x * dimensions.w,
    y: p.y * dimensions.h,
  }));

  const pathData = scaledPoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ") + " Z";

  return (
    <section className="py-24 px-6">
      <motion.h2
        className="font-calligraphy text-4xl md:text-6xl text-center text-gradient-romantic mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        The Night Our Story Began
      </motion.h2>
      <motion.p
        className="font-body text-center text-muted-foreground mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Hover over the stars to reveal our constellation
      </motion.p>

      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={containerRef}
          className="relative rounded-2xl overflow-hidden border border-border/20"
          style={{
            height: dimensions.h,
            background: "linear-gradient(180deg, hsl(240 30% 5%), hsl(260 20% 8%), hsl(240 25% 6%))",
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Background stars */}
          {bgStars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size,
                height: star.size,
                backgroundColor: "hsl(38, 72%, 85%)",
              }}
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
              }}
            />
          ))}

          {/* Constellation SVG */}
          <svg className="absolute inset-0 w-full h-full">
            {/* Connecting lines */}
            <motion.path
              d={pathData}
              fill="none"
              stroke="hsl(38, 72%, 58%)"
              strokeWidth={1.5}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isHovered ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              style={{ filter: "drop-shadow(0 0 6px hsl(38, 72%, 58%))" }}
            />

            {/* Star points */}
            {scaledPoints.map((point, i) => (
              <motion.circle
                key={i}
                cx={point.x}
                cy={point.y}
                r={isHovered ? 4 : 2.5}
                fill="hsl(38, 80%, 72%)"
                initial={{ opacity: 0.5 }}
                animate={
                  isHovered
                    ? { opacity: 1, r: 4, filter: "drop-shadow(0 0 8px hsl(38,72%,58%))" }
                    : { opacity: 0.5, r: 2.5 }
                }
                transition={{ duration: 0.5, delay: i * 0.05 }}
              />
            ))}
          </svg>

          {/* Text overlay */}
          <motion.div
            className="absolute inset-0 flex items-end justify-center pb-8"
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="text-center">
              <p className="font-calligraphy text-xl md:text-2xl glow-gold text-gold">
                On this night, the universe aligned for us.
              </p>
              <p className="font-body text-sm text-gold/50 mt-2">
                February 14, 2024
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StarConstellation;
