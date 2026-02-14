import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  { id: 1, caption: "Our First Adventure", gradient: "from-rose/20 to-gold/10" },
  { id: 2, caption: "Under the Stars", gradient: "from-gold/20 to-rose/10" },
  { id: 3, caption: "Dancing in the Rain", gradient: "from-rose-light/20 to-secondary" },
  { id: 4, caption: "That Perfect Sunset", gradient: "from-secondary to-rose/15" },
];

const PhotoGallery = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 px-6">
      <motion.h2
        className="font-calligraphy text-4xl md:text-6xl text-center text-gradient-romantic mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Our Memories
      </motion.h2>

      <div className="max-w-3xl mx-auto">
        {/* Main display */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className={`absolute inset-0 bg-gradient-to-br ${photos[active].gradient} flex items-center justify-center`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-center">
                <Heart className="w-16 h-16 text-rose/40 mx-auto mb-4" />
                <p className="font-calligraphy text-3xl text-foreground/60">
                  {photos[active].caption}
                </p>
                <p className="font-body text-sm text-muted-foreground mt-2">
                  Add your photo here
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-3 justify-center">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              onClick={() => setActive(i)}
              className={`w-16 h-16 rounded-lg border-2 transition-all duration-300 bg-gradient-to-br ${
                photo.gradient
              } ${
                i === active
                  ? "border-gold scale-110 shadow-lg shadow-rose/20"
                  : "border-border/30 opacity-60 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Heart = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export default PhotoGallery;
