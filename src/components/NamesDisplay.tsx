import { motion } from "framer-motion";
import HeartParticles from "./HeartParticles";

interface NamesDisplayProps {
  name1: string;
  name2: string;
}

const NamesDisplay = ({ name1, name2 }: NamesDisplayProps) => (
  <section className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
    <HeartParticles />
    <div className="relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="font-calligraphy text-5xl md:text-8xl glow-text text-rose-light leading-tight">
          {name1}
        </h2>
        <motion.span
          className="font-calligraphy text-4xl md:text-6xl text-gold inline-block my-4 glow-gold"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          &
        </motion.span>
        <h2 className="font-calligraphy text-5xl md:text-8xl glow-text text-rose-light leading-tight">
          {name2}
        </h2>
      </motion.div>

      <motion.p
        className="mt-8 font-body text-muted-foreground text-lg tracking-wider"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        A love story for the ages
      </motion.p>
    </div>
  </section>
);

export default NamesDisplay;
