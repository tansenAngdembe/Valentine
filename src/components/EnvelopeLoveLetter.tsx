import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const letterText = `My Dearest Love,

From the moment our eyes first met, my world was forever changed. You brought color to my grey skies, warmth to my coldest days, and music to my silence.

Every heartbeat whispers your name. Every star in the sky reminds me of the sparkle in your eyes. You are my sunrise and my sunset, my first thought and my last dream.

I promise to love you not only for who you are, but for who I become when I'm with you. You are my forever, my always, my everything.

With all my love, now and always ♥`;

const EnvelopeLoveLetter = () => {
  const [phase, setPhase] = useState<"sealed" | "opening" | "letter">("sealed");
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (phase !== "letter") return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < letterText.length) {
        setDisplayed(letterText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [phase]);

  const handleOpen = () => {
    setPhase("opening");
    setTimeout(() => setPhase("letter"), 1500);
  };

  return (
    <section className="py-24 px-6">
      <motion.h2
        className="font-calligraphy text-4xl md:text-6xl text-center text-gradient-romantic mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        A Love Letter
      </motion.h2>

      <div className="max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Sealed envelope */}
          {phase === "sealed" && (
            <motion.div
              key="envelope"
              className="relative mx-auto cursor-pointer"
              style={{ width: 280, height: 200 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={handleOpen}
            >
              {/* Envelope body */}
              <div
                className="absolute inset-0 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, hsl(35, 50%, 25%), hsl(30, 40%, 18%))",
                  border: "1px solid hsl(38, 72%, 58%, 0.3)",
                  boxShadow: "0 10px 30px hsl(0 0% 0% / 0.3)",
                }}
              />
              {/* Envelope flap */}
              <div
                className="absolute top-0 left-0 right-0"
                style={{
                  height: "50%",
                  background: "linear-gradient(180deg, hsl(30, 35%, 22%), hsl(35, 50%, 25%))",
                  clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                  borderBottom: "1px solid hsl(38, 72%, 58%, 0.2)",
                }}
              />
              {/* Wax seal */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2"
                style={{ top: "35%" }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    background: "radial-gradient(circle at 40% 40%, hsl(350, 60%, 45%), hsl(350, 70%, 30%))",
                    boxShadow: "0 2px 10px hsl(350, 80%, 30%, 0.5), inset 0 1px 2px hsl(350, 80%, 60%, 0.3)",
                  }}
                >
                  <span className="font-calligraphy text-xl text-foreground/80">♥</span>
                </div>
              </motion.div>
              {/* Tap hint */}
              <motion.p
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-body text-sm text-muted-foreground whitespace-nowrap"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                tap to open
              </motion.p>
            </motion.div>
          )}

          {/* Opening animation */}
          {phase === "opening" && (
            <motion.div
              key="opening"
              className="relative mx-auto"
              style={{ width: 280, height: 200 }}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Envelope body */}
              <div
                className="absolute inset-0 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, hsl(35, 50%, 25%), hsl(30, 40%, 18%))",
                  border: "1px solid hsl(38, 72%, 58%, 0.3)",
                }}
              />
              {/* Flap opening */}
              <motion.div
                className="absolute top-0 left-0 right-0 origin-top"
                style={{
                  height: "50%",
                  background: "linear-gradient(180deg, hsl(30, 35%, 22%), hsl(35, 50%, 25%))",
                  clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                }}
                animate={{ rotateX: 180 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
              {/* Paper sliding out */}
              <motion.div
                className="absolute left-[10%] right-[10%] rounded-md"
                style={{
                  height: "80%",
                  bottom: "10%",
                  background: "linear-gradient(180deg, hsl(35, 30%, 90%), hsl(35, 25%, 85%))",
                }}
                animate={{ y: -80, opacity: [1, 1, 0] }}
                transition={{ delay: 0.5, duration: 1 }}
              />
            </motion.div>
          )}

          {/* Letter content */}
          {phase === "letter" && (
            <motion.div
              key="letter"
              className="gradient-romantic rounded-2xl p-8 md:p-12 border border-gold/15 backdrop-blur-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <pre className="font-body text-foreground/85 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
                {displayed}
                {displayed.length < letterText.length && (
                  <span className="border-r-2 border-gold animate-blink">&nbsp;</span>
                )}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EnvelopeLoveLetter;
