import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  HeroSection, TimelineSection, LoveLetterSection,
  QuizSection, HeartGameSection, GallerySection, CountdownSection, ProposalSection,
  BalloonSection,
} from "@/components/love/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday Abhinav ❤️ " },
      { name: "description", content: "A magical, cinematic love story and proposal — written just for you." },
      { property: "og:title", content: "Happy Birthday Abhinav ❤️" },
      { property: "og:description", content: "A magical, cinematic love story and proposal — written just for you." },
    ],
  }),
  component: Index,
});

function Index() {
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const journeyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("https://cdn.pixabay.com/audio/2022/10/30/audio_347111d654.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }
    if (musicOn) audioRef.current.play().catch(() => {});
    else audioRef.current.pause();
  }, [musicOn]);

  const start = () => {
    setMusicOn(true);
    journeyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen">
      <HeroSection onStart={start} musicOn={musicOn} toggleMusic={() => setMusicOn((v) => !v)} />
      <div ref={journeyRef}>
        <TimelineSection />
      </div>
      <BalloonSection />
      <LoveLetterSection />
      
      <QuizSection />
      
      <GallerySection />
      <CountdownSection />
      <ProposalSection />
      <footer className="py-8 text-center text-sm text-foreground/50 bg-background">
        Made with ❤️ just for you
      </footer>
    </main>
  );
}
