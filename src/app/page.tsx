import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { RSVPBar } from "@/components/sections/rsvp-bar";
import { Intro } from "@/components/sections/intro";
import { Exploration } from "@/components/sections/exploration";
import { Speakers } from "@/components/sections/speakers";
import { Insights } from "@/components/sections/insights";
import { Agenda } from "@/components/sections/agenda";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <RSVPBar />
      <Intro />
      <Exploration />
      <Speakers />
      <Insights />
      <Agenda />
      <Footer />
    </main>
  );
}
