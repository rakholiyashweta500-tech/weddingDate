"use client";

import { useState } from "react";
import EntryGate from "@/components/EntryGate";
import Particles from "@/components/Particles";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Story from "@/components/Story";
import Events from "@/components/Events";
import Memories from "@/components/Memories";
import RSVP from "@/components/RSVP";
import Venue from "@/components/Venue";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MusicPlayer from "@/components/MusicPlayer";

export default function InviteExperience() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <EntryGate onOpen={() => setOpened(true)} />

      <Particles />

      <main className="relative z-[2]">
        <Hero />
        <div className="divider-rose mx-auto max-w-invite" />
        <Countdown />
        <Story />
        <Events />
        <div className="divider-rose mx-auto max-w-invite" />
        <Memories />
        <RSVP />
        <Venue />
        <Footer />
      </main>

      {opened && (
        <>
          <FloatingWhatsApp />
          <MusicPlayer start={opened} />
        </>
      )}
    </>
  );
}
