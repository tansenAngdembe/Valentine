import { motion } from "framer-motion";

const dreams = [
  { emoji: "✈️", text: "Future travels" },
  { emoji: "🏡", text: "Dream house" },
  { emoji: "👴👵", text: "Growing old together" },
];

const FutureTogether = () => (
  <section className="relative py-32 px-6 overflow-hidden">
    {/* Dreamy background */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(180deg, hsl(340 30% 8%), hsl(35 40% 12% / 0.4), hsl(38 50% 20% / 0.2), hsl(340 30% 8%))",
      }}
    />

    {/* Soft cloud shapes */}
    {[20, 45, 70].map((left, i) => (
      <motion.div
        key={i}
        className="absolute"
        style={{
          left: `${left}%`,
          top: `${15 + i * 15}%`,
          width: 200 + i * 50,
          height: 60 + i * 10,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, hsl(38 50% 50% / 0.06), transparent 70%)`,
          filter: "blur(20px)",
        }}
        animate={{
          x: [0, 20 * (i % 2 === 0 ? 1 : -1), 0],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" }}
      />
    ))}

    {/* Golden sunset glow */}
    <motion.div
      className="absolute bottom-0 left-0 right-0"
      style={{
        height: "40%",
        background: "radial-gradient(ellipse at 50% 100%, hsl(38 72% 58% / 0.12), transparent 70%)",
      }}
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 5, repeat: Infinity }}
    />

    <div className="relative z-10 max-w-2xl mx-auto text-center">
      <motion.h2
        className="font-calligraphy text-5xl md:text-7xl text-gradient-romantic mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Our Forever
      </motion.h2>

      <div className="space-y-10 mb-16">
        {dreams.map((dream, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.3 }}
          >
            <span className="text-4xl">{dream.emoji}</span>
            <p className="font-serif text-2xl md:text-3xl text-foreground/80 font-light">
              {dream.text}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, duration: 1.5 }}
      >
        <p className="font-calligraphy text-3xl md:text-5xl glow-gold text-gold">
          And this is just the beginning…
        </p>
        <motion.div
          className="mt-6 text-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ∞
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default FutureTogether;
