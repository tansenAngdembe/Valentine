import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, VolumeX } from "lucide-react";

const MusicToggle = () => {
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    setPlaying((p) => !p);
  }, []);

  return (
    <motion.button
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center border border-gold/30"
      style={{
        background: "linear-gradient(135deg, hsl(340 30% 12% / 0.8), hsl(340 25% 15% / 0.9))",
        backdropFilter: "blur(12px)",
        boxShadow: playing
          ? "0 0 15px hsl(350 80% 60% / 0.3), 0 0 30px hsl(350 80% 60% / 0.1)"
          : "0 4px 12px hsl(0 0% 0% / 0.3)",
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggle}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2 }}
      title={playing ? "Mute music" : "Play music"}
    >
      <AnimatePresence mode="wait">
        {playing ? (
          <motion.div
            key="playing"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
          >
            <Music className="w-5 h-5 text-rose" />
            {/* Animated sound waves */}
            <div className="absolute inset-0 flex items-center justify-center">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-full h-full rounded-full border border-rose/20"
                  animate={{ scale: [1, 1.5 + i * 0.3], opacity: [0.4, 0] }}
                  transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="muted"
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -90 }}
          >
            <VolumeX className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default MusicToggle;
