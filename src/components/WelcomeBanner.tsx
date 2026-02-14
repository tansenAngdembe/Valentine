import { motion } from "framer-motion";

interface WelcomeBannerProps {
  name1: string;
  name2: string;
}

const WelcomeBanner = ({ name1, name2 }: WelcomeBannerProps) => (
  <motion.div
    className="fixed top-0 left-0 right-0 z-30 pointer-events-none"
    initial={{ y: -60, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
  >
    <div className="text-center py-3 px-4" style={{
      background: "linear-gradient(90deg, transparent, hsl(350 80% 60% / 0.1), hsl(38 72% 58% / 0.08), transparent)",
      backdropFilter: "blur(8px)",
    }}>
      <p className="font-calligraphy text-xl md:text-2xl text-foreground/80">
        Welcome, {name1} & {name2} <span className="text-rose">💕</span>
      </p>
    </div>
  </motion.div>
);

export default WelcomeBanner;
