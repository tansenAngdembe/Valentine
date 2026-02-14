import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import WelcomeBanner from "@/components/WelcomeBanner";
import NamesDisplay from "@/components/NamesDisplay";
import RelationshipCounter from "@/components/RelationshipCounter";
import Timeline from "@/components/Timeline";
import StarConstellation from "@/components/StarConstellation";
import HeartbeatMoment from "@/components/HeartbeatMoment";
import CinematicMemories from "@/components/CinematicMemories";
import EnvelopeLoveLetter from "@/components/EnvelopeLoveLetter";
import FireworksSurprise from "@/components/FireworksSurprise";
import FutureTogether from "@/components/FutureTogether";
import FloatingPetals from "@/components/FloatingPetals";
import GlowingOrbs from "@/components/GlowingOrbs";
import SecretLoveMessages from "@/components/SecretLoveMessages";
import MusicToggle from "@/components/MusicToggle";

const Index = () => {
  const [entered, setEntered] = useState(false);
  const [names, setNames] = useState({ name1: "", name2: "" });
  const [meetDate, setMeetDate] = useState("");

  const handleEnter = (name1: string, name2: string, date: string) => {
    setNames({ name1, name2 });
    setMeetDate(date);
    setEntered(true);
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!entered && <IntroScreen key="intro" onEnter={handleEnter} />}
      </AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <FloatingPetals />
          <GlowingOrbs />
          <SecretLoveMessages />
          <WelcomeBanner name1={names.name1} name2={names.name2} />
          <MusicToggle />

          <NamesDisplay name1={names.name1} name2={names.name2} />
          <RelationshipCounter startDate={meetDate} />
          <Timeline />
          <StarConstellation />
          <HeartbeatMoment />
          <CinematicMemories />
          <EnvelopeLoveLetter />
          <FireworksSurprise />
          <FutureTogether />

          <footer className="text-center py-12 border-t border-border/20">
            <p className="font-calligraphy text-2xl text-gradient-romantic">
              Made with ♥ for {names.name1} & {names.name2}
            </p>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Happy Valentine's Day 2026
            </p>
          </footer>
        </motion.div>
      )}
    </div>
  );
};

export default Index;
