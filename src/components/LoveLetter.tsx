import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const letterText = `My Dearest Love,

From the moment our eyes first met, my world was forever changed. You brought color to my grey skies, warmth to my coldest days, and music to my silence.

Every heartbeat whispers your name. Every star in the sky reminds me of the sparkle in your eyes. You are my sunrise and my sunset, my first thought and my last dream.

I promise to love you not only for who you are, but for who I become when I'm with you. You are my forever, my always, my everything.

With all my love, now and always ♥`;

const LoveLetter = () => {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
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
  }, [started]);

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

      <motion.div
        className="max-w-2xl mx-auto gradient-romantic rounded-2xl p-8 md:p-12 border border-gold/15 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        onViewportEnter={() => setStarted(true)}
      >
        <pre className="font-body text-foreground/85 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
          {displayed}
          {started && displayed.length < letterText.length && (
            <span className="border-r-2 border-gold animate-blink">&nbsp;</span>
          )}
        </pre>
      </motion.div>
    </section>
  );
};

export default LoveLetter;
