import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { FloatingHearts, FallingPetals } from "./FloatingHearts";

import firstHello from "@/assets/firsthello.jpeg";
import firstDate from "@/assets/firstdate.jpeg";
import firstLove from "@/assets/firstlove.jpeg";
import firstTrip from "@/assets/firsttrip.jpeg";
import forever from "@/assets/forever.jpeg";

import photo1 from "@/assets/photo1.jpeg";
import photo2 from "@/assets/photo2.jpeg";
import photo3 from "@/assets/photo3.jpeg";
import photo4 from "@/assets/photo4.jpeg";
import photo5 from "@/assets/photo5.jpeg";
import photo6 from "@/assets/photo6.jpeg";

/* ============== SECTION 1: HERO ============== */
export function HeroSection({ onStart, musicOn, toggleMusic }: { onStart: () => void; musicOn: boolean; toggleMusic: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "var(--gradient-petal)" }}>
      <FloatingHearts count={25} />
      {/* <button
        onClick={toggleMusic}
        className="absolute top-6 right-6 z-20 glass rounded-full px-4 py-2 text-sm font-medium text-foreground/80 hover:scale-105 transition"
      >
        {musicOn ? "🔊 Music On" : "🔇 Music Off"}
      </button> */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1, type: "spring" }} className="text-7xl mb-6 animate-pulse-heart inline-block">
          ❤️
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="handwriting text-5xl sm:text-7xl md:text-8xl text-gradient-romance mb-6 leading-tight"
        >
          Happy Birthday My Man...❤️❤️❤️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-lg sm:text-xl text-foreground/70 mb-10 font-light"
        >
          A little surprise made with lots of love just for you. 💝✨
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          onClick={onStart}
          className="btn-glow rounded-full px-10 py-5 text-lg font-semibold tracking-wide"
        >
          🎁 Open Your Surprise  ❤️
        </motion.button>
      </div>
    </section>
  );
}

/* ============== SECTION 2: TIMELINE ============== */

const TIMELINE = [
  {
    date: "First 'I Love You' Feb 7,2025",
    desc: "Three little words that changed our world forever.",
    emoji: "💌",
    image: firstLove,
  },
  {
    date: "The First Meet Feb 8,2025 ",
    desc: "The day our paths crossed and everything began to change.",
    emoji: "👋",
    image: firstHello,
  },
  {
    date: "Our First Date Feb 11,2025",
    desc: "The day our story truly began. One date, countless beautiful memories to follow. 🖤",
    emoji: "☕",
    image: firstDate,
  },

  {
    date: "Our First Trip Feb 22,2025",
    desc: "Discovering new places, but mostly discovering us.",
    emoji: "✈️",
    image: firstTrip,
  },
  {
    date: "Today & Forever",
    desc: "Every day with you is the best day of my life.",
    emoji: "💕",
    image: forever,
  },
];

export function TimelineSection() {
  return (
    <section className="relative py-24 px-6" style={{ background: "linear-gradient(180deg, var(--cream) 0%, var(--background) 100%)" }}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle eyebrow="" title="Our Journey" subtitle="Every moment with you is a memory I treasure" />
        <div className="relative mt-20">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2" style={{ background: "var(--gradient-passion)" }} />
          {TIMELINE.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }: { item: typeof TIMELINE[number]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 }}
      className={`relative flex items-center mb-16 ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"} flex-row`}
    >
      <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full z-10 shadow-glow" style={{ background: "var(--gradient-passion)" }} />
      <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isLeft ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
        <div className="glass-rose rounded-2xl p-6 shadow-soft transition-all duration-300 hover:scale-[1.03] hover:shadow-glow cursor-pointer group">
          <div className="text-4xl mb-3">{item.emoji}</div>
          <div className="aspect-video rounded-xl mb-4 flex items-center justify-center text-foreground/40 text-sm" style={{ background: "color-mix(in oklab, var(--blush) 40%, white)" }}>
            <img
              src={item.image}
              alt={item.date}
              className="w-full h-56 rounded-xl object-cover object-[50%_20%]"
            />
          </div>
          <h3 className="handwriting text-3xl text-gradient-romance mb-2">{item.date}</h3>
          <p className="text-foreground/70 text-sm leading-relaxed">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ============== SECTION 3: LOVE LETTER ============== */
const LETTER = `Happy Birthday, my love. ❤️,

Our love was always meant to be. I truly believe we were destined for each other, and that gives me so much peace. So no matter what situations we go through,never be afraid. In the end,I know our destination is the same it’s us,together🫂getting married💍

Until then,let’s work hard🫶🏼chase our dreams🫶🏼and one day show the world how beautifully our story turned out🧿🤍

From friends to soulmates…you became my whole world and I’ll always be grateful for us💯Love you😘💗Azhagiii. 🤍
And always remember this~no matter what happens, you’ll never be alone. Even if you feel like nobody is there for you, I’ll always be by your side.

Happy 23rd Birthday to my forever. I love you endlessly. ❤️`;

export function LoveLetterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-150px" });
  const [text, setText] = useState("");
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setText(LETTER.slice(0, i));
      if (i >= LETTER.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [inView]);
  return (
    <section ref={ref} className="relative py-24 px-6 overflow-hidden" style={{ background: "var(--gradient-petal)" }}>
      <FallingPetals count={20} />
      <div className="max-w-3xl mx-auto relative z-10">
        <SectionTitle eyebrow="" title="A Letter For You" subtitle="Words from my heart to yours" />
        <div className="glass rounded-3xl p-8 sm:p-14 mt-12 shadow-soft" style={{ background: "color-mix(in oklab, var(--cream) 80%, transparent)" }}>
          <pre className="handwriting text-2xl sm:text-3xl leading-relaxed text-foreground/90 whitespace-pre-wrap font-normal" style={{ fontFamily: "var(--font-script)" }}>
            {text}
            <span className="inline-block w-0.5 h-7 bg-rose ml-1 align-middle" style={{ animation: "blink-cursor 1s infinite" }} />
          </pre>
        </div>
      </div>
    </section>
  );
}
/* ============== SECTION 9: BALLOON SURPRISE ============== */
/* ============== SECTION 9: BALLOON SURPRISE ============== */

const BALLOON_WISHES = [
  "🎂 Happy Birthday! May your smile always shine as brightly as it does today. ❤️",
  "🌟 I hope this year brings you endless happiness, success, and beautiful memories.",
  "💖 Thank you for being such an amazing part of my life. You mean the world to me.",
  "🖤 Happy Birthday, my forever person. Here's to celebrating every birthday together until we're old and gray. 🎉"
];

export function BalloonSection() {
  const [current, setCurrent] = useState(0);
  const [popped, setPopped] = useState(false);

  const popBalloon = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
    });

    setPopped(true);

    // Automatically move to next balloon after 3 seconds
    if (current < BALLOON_WISHES.length - 1) {
      setTimeout(() => {
        setCurrent((prev) => prev + 1);
        setPopped(false);
      }, 3000);
    }
  };

  return (
    <section
      className="py-24 px-6 flex flex-col items-center"
      style={{ background: "var(--gradient-petal)" }}
    >
      <SectionTitle
        eyebrow="🎈 Birthday Surprise"
        title="Pop The Balloons"
        subtitle="Click each balloon to reveal a surprise ❤️"
      />

      {/* Balloon */}
      {!popped && current < BALLOON_WISHES.length && (
        <motion.div
          key={current}
          initial={{ scale: 0 }}
          animate={{
            scale: 1,
            y: [0, -15, 0],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          onClick={popBalloon}
          className="cursor-pointer text-[180px]"
        >
          🎈
        </motion.div>
      )}

      {/* Wish */}
      {popped && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-8 max-w-xl text-center mt-8 shadow-soft"
        >
          <h2 className="text-3xl mb-6">💌</h2>

          <p className="text-xl leading-9">
            {BALLOON_WISHES[current]}
          </p>

          {/* Final Message */}
          {current === BALLOON_WISHES.length - 1 && (
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="mt-10"
            >
              <h2 className="text-5xl mb-4">🎂❤️</h2>

              <p className="text-2xl handwriting">
                Happy Birthday My Forever ❤️
              </p>

              <p className="mt-4 text-lg">
                Even when your hair turns white and we grow old together,
                I'll celebrate every birthday with the same love, joy, and
                excitement as I do today. 🖤✨
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </section>
  );
}

/* ============== SECTION 5: QUIZ ============== */
const QUIZ = [
  { q: "What made you feel that you wanted me for your rest of life ?", a: ["Because I trust you.", "My heart chose you", "You made me believe in forever.", "You made life feel beautiful."], correct: 0 },
  { q: "What's my dream honeymoon destination? 🌍✈️", a: ["Paris", "England", "France", "Malaysia"], correct: 3 },
  { q: "What's one habit I keep asking you to quit, but you never do? ❤️", a: ["Don’t trust your frnds", "Control your emotions", "Don’t talk to others ", "control your anger"], correct: 3 },
  { q: "When was our first kiss? 💋", a: ["20 Feb 2025", "14 Feb 2025", "19 Feb 2025", "21 Feb 2025"], correct: 3 },
  { q: "What was my first gift to you !?", a: ["Birthday Suprise", "Bracelet", "Ferraro chocolate and pringles", "Blue Shirt"], correct: 3 },
];

export function QuizSection() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const progress = (step / QUIZ.length) * 100;
  if (done) {
    return (
      <section className="relative py-24 px-6 text-center" style={{ background: "var(--gradient-petal)" }}>
        <div className="max-w-2xl mx-auto glass-rose rounded-3xl p-12 shadow-soft">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="handwriting text-5xl text-gradient-romance mb-4">You know us by heart!</h2>
          <p className="text-foreground/70">Of course you did. Keep scrolling, my love...</p>
        </div>
      </section>
    );
  }
  const cur = QUIZ[step];
  return (
    <section className="relative py-24 px-6" style={{ background: "linear-gradient(180deg, var(--cream) 0%, var(--background) 100%)" }}>
      <div className="max-w-2xl mx-auto">
        <SectionTitle eyebrow="" title="Test Our Love" subtitle="A little quiz about us" />
        <div className="mt-12">
          <div className="h-3 rounded-full overflow-hidden mb-8" style={{ background: "color-mix(in oklab, var(--blush) 30%, white)" }}>
            <motion.div className="h-full" style={{ background: "var(--gradient-passion)" }} animate={{ width: `${progress}%` }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="glass-rose rounded-3xl p-8 shadow-soft">
              <p className="text-sm text-foreground/60 mb-2">Question {step + 1} of {QUIZ.length}</p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-foreground mb-6">{cur.q}</h3>
              <div className="grid gap-3">
                {cur.a.map((ans, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (i === cur.correct) {
                        setWrong(null);
                        if (step + 1 >= QUIZ.length) setDone(true);
                        else setStep(step + 1);
                      } else {
                        setWrong(i);
                        setTimeout(() => setWrong(null), 800);
                      }
                    }}
                    className={`text-left p-4 rounded-xl border-2 transition-all hover:scale-[1.02] hover:shadow-glow ${wrong === i ? "border-destructive bg-destructive/10" : "border-border bg-white/60 hover:border-rose"
                      }`}
                  >
                    <span className="text-rose mr-2">❤</span>{ans}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ============== SECTION 6: HEART GAME ============== */
type GameHeart = { id: number; x: number; y: number };
export function HeartGameSection() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(20);
  const [hearts, setHearts] = useState<GameHeart[]>([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (time <= 0) {
      setPlaying(false);
      setFinished(true);
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [playing, time]);

  useEffect(() => {
    if (!playing) return;
    const spawn = setInterval(() => {
      setHearts((h) => [...h, { id: Date.now() + Math.random(), x: Math.random() * 90, y: Math.random() * 80 }].slice(-15));
    }, 600);
    return () => clearInterval(spawn);
  }, [playing]);

  const start = () => {
    setScore(0); setTime(20); setHearts([]); setFinished(false); setPlaying(true);
  };

  return (
    <section className="relative py-24 px-6" style={{ background: "var(--gradient-petal)" }}>
      <div className="max-w-3xl mx-auto">
        <SectionTitle eyebrow="" title="Catch My Heart" subtitle="Collect as many hearts as you can in 20 seconds" />
        <div className="glass rounded-3xl p-6 mt-12 shadow-soft">
          <div className="flex justify-between items-center mb-4 text-foreground font-semibold">
            <span>Score: <span className="text-gradient-romance text-2xl">{score}</span></span>
            <span>Time: <span className="text-gradient-romance text-2xl">{time}s</span></span>
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden" style={{ background: "color-mix(in oklab, var(--blush) 20%, white)" }}>
            {!playing && !finished && (
              <div className="absolute inset-0 flex items-center justify-center">
                <button onClick={start} className="btn-glow rounded-full px-8 py-4 text-lg font-semibold">Start Game ❤️</button>
              </div>
            )}
            {finished && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-6">
                <div className="text-5xl">🎉</div>
                <p className="handwriting text-4xl text-gradient-romance">You caught {score} hearts!</p>
                <p className="text-foreground/70">But you already caught the biggest one — mine 💕</p>
                <button onClick={start} className="btn-glow rounded-full px-6 py-3">Play Again</button>
              </div>
            )}
            {playing && hearts.map((h) => (
              <button
                key={h.id}
                onClick={() => {
                  setScore((s) => s + 1);
                  setHearts((hs) => hs.filter((x) => x.id !== h.id));
                }}
                className="absolute text-3xl hover:scale-125 transition-transform animate-pulse-heart"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                ❤️
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== SECTION 7: GALLERY ============== */
const PHOTOS = [
  {
    image: photo1,
    caption: "That look says it all 💕",
    rotate: -3,
  },
  {
    image: photo2,
    caption: "Made For Each Other ❤️",
    rotate: 2,
  },
  {
    image: photo3,
    caption: " Always My Favorite Person 🖤",
    rotate: -2,
  },
  {
    image: photo4,
    caption: "  Cherished Today Forever Always 💫",
    rotate: 4,
  },
  {
    image: photo5,
    caption: "Forever moments ✨",
    rotate: -4,
  },
  {
    image: photo6,
    caption: "Just us 💞",
    rotate: 3,
  },
];

export function GallerySection() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="relative py-24 px-6" style={{ background: "linear-gradient(180deg, var(--background) 0%, var(--cream) 100%)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="" title="Our Polaroid Moments" subtitle="A handful of frozen smiles" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
          {PHOTOS.map((p, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ rotate: 0, scale: 1.05, y: -6 }}
              onClick={() => setActive(i)}
              className="bg-white p-4 pb-12 shadow-soft hover:shadow-glow transition-shadow rounded-sm relative"
              style={{ transform: `rotate(${p.rotate}deg)` }}
            >
              <img
                src={p.image}
                alt={p.caption}
                className="aspect-square w-full object-cover rounded"
              />

              <p className="mt-4 text-center text-sm">
                {p.caption}
              </p>
              <p className="handwriting text-2xl text-foreground/80 absolute bottom-2 left-0 right-0 text-center">{p.caption}</p>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="bg-white p-6 pb-16 max-w-2xl w-full shadow-glow relative">
              <img
                src={PHOTOS[active].image}
                alt={PHOTOS[active].caption}
                className="w-full object-cover rounded"
              />

              <p className="mt-4 text-center text-lg">
                {PHOTOS[active].caption}
              </p>
              <p className="handwriting text-3xl text-center mt-4 text-gradient-romance">{PHOTOS[active].caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ============== SECTION 8: COUNTDOWN ============== */
const SINCE = new Date("2025-02-07T00:00:00");
export function CountdownSection() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = now.getTime() - SINCE.getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  const units = [
    { label: "Days", val: days }, { label: "Hours", val: hours }, { label: "Minutes", val: minutes }, { label: "Seconds", val: seconds },
  ];
  return (
    <section className="relative py-24 px-6 overflow-hidden" style={{ background: "var(--gradient-petal)" }}>
      <FloatingHearts count={15} />
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionTitle eyebrow="" title="Since We Began" subtitle="Every second with you matters" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {units.map((u) => (
            <div key={u.label} className="glass-rose rounded-2xl p-6 text-center shadow-soft">
              <div className="text-4xl sm:text-5xl font-bold text-gradient-romance tabular-nums">{u.val}</div>
              <div className="text-sm text-foreground/60 uppercase tracking-widest mt-2">{u.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 handwriting text-3xl text-foreground/80">...and counting forever 💕</p>
      </div>
    </section>
  );
}

/* ============== SECTION 9: PROPOSAL ============== */
export function ProposalSection() {
  const [said, setSaid] = useState<"yes" | null>(null);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noTries, setNoTries] = useState(0);

  const sayYes = () => {
    setSaid("yes");
    const burst = () => {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 }, colors: ["#ff4d6d", "#ff8fa3", "#ffccd5", "#c9184a"] });
      confetti({ particleCount: 80, spread: 60, angle: 60, origin: { x: 0, y: 0.8 }, colors: ["#ff4d6d", "#c9184a"] });
      confetti({ particleCount: 80, spread: 60, angle: 120, origin: { x: 1, y: 0.8 }, colors: ["#ff8fa3", "#ffccd5"] });
    };
    burst();
    const id = setInterval(burst, 800);
    setTimeout(() => clearInterval(id), 5000);
  };

  const dodgeNo = () => {
    if (noTries >= 5) {
      sayYes();
      return;
    }
    setNoPos({ x: (Math.random() - 0.5) * 400, y: (Math.random() - 0.5) * 200 });
    setNoTries((n) => n + 1);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-24 px-6 overflow-hidden" style={{ background: "radial-gradient(ellipse at center, oklch(0.85 0.12 15) 0%, oklch(0.55 0.24 18) 70%, oklch(0.35 0.2 20) 100%)" }}>
      <FloatingHearts count={40} color="white" />
      <FallingPetals count={15} />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {said !== "yes" ? (
          <>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 1 }} className="text-8xl mb-6 animate-pulse-heart inline-block">💖</motion.div>
            <h2 className="handwriting text-5xl sm:text-7xl text-white mb-6 drop-shadow-lg">Let's celebrate your 60th birthday with me ?</h2>
            <p className="text-white/95 text-lg sm:text-xl leading-relaxed mb-12 font-light max-w-2xl mx-auto">
              Every birthday is special, but celebrating them all with you would be my greatest gift.🎁🖤
            </p>
            <div className="flex flex-wrap gap-6 justify-center items-center relative h-32">
              <button
                onClick={sayYes}
                className="btn-glow rounded-full px-12 py-6 text-2xl font-bold shadow-glow"
                style={{ animation: "pulse-heart 1.4s ease-in-out infinite" }}
              >
                💖 Yes
              </button>
              <motion.button
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300 }}
                onMouseEnter={dodgeNo}
                onClick={dodgeNo}
                className="glass rounded-full px-6 py-3 text-foreground font-medium hover:scale-105 transition"
              >
                Let Me Think 🤔
              </motion.button>
            </div>
            {noTries > 2 && <p className="text-white/80 mt-6 handwriting text-2xl">You can't run from love 💖</p>}
          </>
        ) : (
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, type: "spring" }}>
            <div className="text-9xl mb-6 animate-pulse-heart inline-block">❤️</div>
            <h2 className="handwriting text-4xl sm:text-4xl text-white mb-6 drop-shadow-lg">I was hoping for that answer! Even when your hair turns white and your face is covered with wrinkles, I'll celebrate your birthday with the same love, joy, and excitement as I do today. Happy Birthday, my forever. ❤️✨</h2>
            <p className="text-white/90 text-2xl handwriting">Forever starts now. I love you. 💕</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* ============== Shared title ============== */
function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-rose font-semibold mb-3">{eyebrow}</p>
      <h2 className="handwriting text-5xl sm:text-6xl text-gradient-romance mb-3">{title}</h2>
      {subtitle && <p className="text-foreground/60 italic">{subtitle}</p>}
    </div>
  );
}