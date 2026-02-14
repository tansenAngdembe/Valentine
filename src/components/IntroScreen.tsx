import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingPetals from "./FloatingPetals";
import GlowingOrbs from "./GlowingOrbs";
import heroBg from "@/assets/hero-bg.jpg";

interface IntroScreenProps {
  onEnter: (name1: string, name2: string, meetDate: string) => void;
}

const IntroScreen = ({ onEnter }: IntroScreenProps) => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [meetDate, setMeetDate] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = () => {
    if (name1.trim() && name2.trim() && meetDate) {
      onEnter(name1.trim(), name2.trim(), meetDate);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1 }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/60" />

      <GlowingOrbs />
      <FloatingPetals />

      <div className="relative z-20 text-center px-6 max-w-lg">
        <motion.h1
          className="font-calligraphy text-6xl md:text-8xl text-gradient-romantic mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          Forever Yours
        </motion.h1>

        <motion.p
          className="font-body text-lg text-foreground/70 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          A celebration of love, written in the stars
        </motion.p>

        <AnimatePresence mode="wait">
          {!showForm ? (
            <motion.button
              key="enter-btn"
              className="glow-button px-10 py-4 rounded-full font-serif text-lg text-primary-foreground tracking-wider uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
            >
              ✦ Enter Your Love Story ✦
            </motion.button>
          ) : (
            <motion.div
              key="form"
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <input
                type="text"
                placeholder="Your name..."
                value={name1}
                onChange={(e) => setName1(e.target.value)}
                className="w-full bg-secondary/50 border border-gold/30 rounded-lg px-5 py-3 text-center font-serif text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-rose/50 backdrop-blur-sm"
              />
              <input
                type="text"
                placeholder="Your partner's name..."
                value={name2}
                onChange={(e) => setName2(e.target.value)}
                className="w-full bg-secondary/50 border border-gold/30 rounded-lg px-5 py-3 text-center font-serif text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-rose/50 backdrop-blur-sm"
              />
              <div className="space-y-2">
                <label className="block text-center font-body text-sm text-foreground/70">
                  When did you meet?
                </label>
                <input
                  type="date"
                  value={meetDate}
                  onChange={(e) => setMeetDate(e.target.value)}
                  className="w-full bg-secondary/50 border border-gold/30 rounded-lg px-5 py-3 text-center font-serif text-foreground focus:outline-none focus:ring-2 focus:ring-rose/50 backdrop-blur-sm"
                />
              </div>
              <motion.button
                className="glow-button w-full px-8 py-3 rounded-full font-serif text-primary-foreground tracking-wider uppercase"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                disabled={!name1.trim() || !name2.trim() || !meetDate}
              >
                Begin Our Story ♥
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default IntroScreen;
