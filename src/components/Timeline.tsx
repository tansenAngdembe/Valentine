import { motion } from "framer-motion";
import { Heart, Star, Sparkles } from "lucide-react";

const events = [
  {
    icon: Heart,
    title: "How We Met",
    date: "That fateful day",
    description:
      "Two souls crossed paths in the most unexpected way, and from that very first glance, everything changed forever.",
  },
  {
    icon: Star,
    title: "First Date",
    date: "The beginning",
    description:
      "Nervous butterflies, stolen glances, and the realization that this was something truly special. A night that would be remembered for a lifetime.",
  },
  {
    icon: Sparkles,
    title: "Special Moments",
    date: "And many more...",
    description:
      "From whispered 'I love you's to adventures around the world, every moment together became a precious memory etched in our hearts.",
  },
];

const Timeline = () => (
  <section className="relative py-24 px-6">
    <motion.h2
      className="font-calligraphy text-4xl md:text-6xl text-center text-gradient-romantic mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Our Journey
    </motion.h2>

    <div className="relative max-w-2xl mx-auto">
      {/* Vertical line */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-px" />

      {events.map((event, i) => (
        <motion.div
          key={i}
          className={`relative flex items-start mb-16 ${
            i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          }`}
          initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.2 }}
        >
          {/* Icon */}
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
            <div className="w-12 h-12 rounded-full bg-secondary border-2 border-gold/40 flex items-center justify-center">
              <event.icon className="w-5 h-5 text-gold" />
            </div>
          </div>

          {/* Content card */}
          <div
            className={`ml-16 md:ml-0 md:w-5/12 ${
              i % 2 === 0 ? "md:pr-12" : "md:pl-12"
            }`}
          >
            <div className="gradient-romantic rounded-xl p-6 border border-gold/10 backdrop-blur-sm">
              <span className="font-body text-sm text-gold">{event.date}</span>
              <h3 className="font-serif text-2xl text-foreground mt-1 mb-3 font-semibold">
                {event.title}
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Timeline;
