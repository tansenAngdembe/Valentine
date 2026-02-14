import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TimeUnits {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTime = (startDate: Date): TimeUnits => {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();
  let minutes = now.getMinutes() - startDate.getMinutes();
  let seconds = now.getSeconds() - startDate.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }
  if (months < 0) { months += 12; years--; }

  return { years, months, days, hours, minutes, seconds };
};

const CounterUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="text-center">
    <motion.div
      key={value}
      className="font-serif text-3xl md:text-5xl font-bold text-foreground"
      style={{ textShadow: "0 0 20px hsl(350, 80%, 60%, 0.4)" }}
      initial={{ y: -10, opacity: 0.5 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {String(value).padStart(2, "0")}
    </motion.div>
    <p className="font-body text-xs md:text-sm text-muted-foreground mt-1 uppercase tracking-widest">
      {label}
    </p>
  </div>
);

const Separator = () => (
  <span className="font-serif text-2xl md:text-4xl text-gold/40 self-start mt-1">:</span>
);

const RelationshipCounter = ({ startDate }: { startDate?: string }) => {
  // Use provided date or default
  const [relationshipStart] = useState(
    startDate ? new Date(startDate) : new Date("2024-02-14")
  );
  const [time, setTime] = useState<TimeUnits>(calculateTime(relationshipStart));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime(relationshipStart));
    }, 1000);
    return () => clearInterval(interval);
  }, [relationshipStart]);

  return (
    <section className="py-24 px-6">
      <motion.h2
        className="font-calligraphy text-4xl md:text-6xl text-center text-gradient-romantic mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Our Love Story
      </motion.h2>
      <motion.p
        className="font-body text-center text-muted-foreground mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        We've been in love for
      </motion.p>

      <motion.div
        className="max-w-3xl mx-auto gradient-romantic rounded-2xl p-8 md:p-12 border border-gold/15"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
          <CounterUnit value={time.years} label="Years" />
          <Separator />
          <CounterUnit value={time.months} label="Months" />
          <Separator />
          <CounterUnit value={time.days} label="Days" />
          <Separator />
          <CounterUnit value={time.hours} label="Hours" />
          <Separator />
          <CounterUnit value={time.minutes} label="Minutes" />
          <Separator />
          <CounterUnit value={time.seconds} label="Seconds" />
        </div>

        <motion.p
          className="text-center mt-8 font-calligraphy text-xl text-gold/70"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ...and counting forever ♥
        </motion.p>
      </motion.div>
    </section>
  );
};

export default RelationshipCounter;
