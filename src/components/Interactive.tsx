"use client";
import { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  RotateCcw,
  AudioLines,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { links } from "@/data/projects";
import { copy } from "@/data/copy";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  const [open, toggle] = useState(false),
    button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () =>
      document
        .querySelector("header")
        ?.classList.toggle("scrolled", scrollY > 8);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link className="brand" href="/" onClick={() => toggle(false)}>
          <i />
          GOWTHAM K.
        </Link>
        <button
          className="menu"
          ref={button}
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {links.map(([name, url]) => (
            <Link onClick={() => toggle(false)} key={name} href={url}>
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

const earningsSlides = [
  <>
    They beat expectations. So why did the stock <u>fall?</u>
  </>,
  <>Earnings tell us how the last quarter went.</>,
  <>Investors also want to know what comes next.</>,
  <>A weaker forecast can outweigh a strong quarter.</>,
  <>So check the outlook before you stop at the headline.</>,
];

type CoverProps = { cover?: string };

function NewsCarousel({ cover }: CoverProps) {
  const slides = cover
    ? [
        <Image
          key="cover"
          src={cover}
          alt="BullTheory cover showing Jensen Huang and a falling Nvidia stock chart. The headline reports a loss of over $100 billion in his wealth."
          width={1080}
          height={1350}
          sizes="(max-width: 900px) 60vw, 340px"
          preload
          draggable={false}
        />,
        <>How can a stock drop change one person’s wealth?</>,
        <>A founder’s net worth can include shares in the company.</>,
        <>When the share price falls, those shares are worth less.</>,
        <>That’s a drop in estimated wealth, even if no shares were sold.</>,
      ]
    : earningsSlides;
  const [slide, setSlide] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (step: number) =>
    setSlide((i) => (i + step + slides.length) % slides.length);
  return (
    <div
      className={
        "sheet hooknote" +
        (cover ? " withCover" : "") +
        (cover && slide === 0 ? " artwork" : "")
      }
      role="region"
      aria-roledescription="carousel"
      aria-label={cover ? "Nvidia and founder wealth" : "Earnings explained"}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        start.current =
          e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={(e) => {
        const t = e.changedTouches[0],
          origin = start.current;
        start.current = null;
        if (!origin) return;
        const dx = t.clientX - origin.x;
        if (Math.abs(dx) > Math.max(32, Math.abs(t.clientY - origin.y)))
          move(dx < 0 ? 1 : -1);
      }}
    >
      {(!cover || slide !== 0) && (
        <small>02 &nbsp; / &nbsp; My carousel &nbsp; ✳</small>
      )}
      <div aria-live="polite" aria-atomic="true">
        <div className="slideCopy" key={slide}>
          <span className="sr-only">
            Slide {slide + 1} of {slides.length}.{" "}
          </span>
          {slides[slide]}
        </div>
      </div>
      <div>
        {(!cover || slide !== 0) && <small>Original content concept</small>}
        <div className="slideControls">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft size={20} />
          </button>
          <span>
            {slide + 1} / {slides.length}
          </span>
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
export function EditingDesk({ cover }: CoverProps) {
  const [run, replay] = useState(0);
  return (
    <div className="desk">
      <div key={run}>
        <div className="sheet">
          <small>01 &nbsp; / &nbsp; The headline</small>
          {cover
            ? "Nvidia shares fall from their October high."
            : "Company beats quarterly earnings expectations."}
        </div>
        <svg
          aria-hidden="true"
          className="curl"
          viewBox="0 0 150 185"
          fill="none"
          stroke="#e75c37"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        >
          <path d="M94 5 C-60 183 140 113 68 76 C9 46 22 141 126 163 L99 141 M126 163 L93 173" />
        </svg>
        <NewsCarousel cover={cover} />
      </div>
      <button
        onClick={() => replay((n) => n + 1)}
        id="replay"
        aria-label="Replay transformation"
      >
        <RotateCcw size={14} /> Replay
      </button>
    </div>
  );
}
export function Lab() {
  const [selected, select] = useState(0);
  const [, headline, hook, reason] = copy.angles[selected];
  const reduce = useReducedMotion();
  return (
    <div className="lab full">
      <div className="labTop flex items-center justify-between">
        <span className="label flex items-center gap-3">
          <AudioLines color="var(--accent)" size={25} /> The Angle Lab <b>/</b>{" "}
          00{selected + 1}
        </span>
      </div>
      <div className="tabs">
        {copy.angles.map(([name], i) => (
          <button
            aria-pressed={i === selected}
            key={name}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div key={selected}>
          <div className="ordinary">
            <div className="label">The ordinary headline</div>
            {headline}
          </div>
          <div className="transitionLine label">
            <ArrowDown size={18} />
            Find the story people care about
          </div>
          <motion.div
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reduce ? 0 : 0.35,
              delay: reduce ? 0 : 0.15,
            }}
            className="hook"
          >
            <div className="label">The hook</div>
            <h3>{hook}</h3>
          </motion.div>
        </div>
      </div>
      <details>
        <summary>Why this angle works</summary>
        <p>{reason}</p>
      </details>
      <div className="label credit">Original content concept</div>
    </div>
  );
}
export function Framework() {
  const [active, set] = useState(-1);
  return (
    <div className="steps grid md:grid-cols-3">
      {copy.steps.map(([name, text], i) => (
        <button
          key={name}
          aria-expanded={active === i}
          onClick={() => set(active === i ? -1 : i)}
        >
          <small>0{i + 1}</small>
          {name}
          <span>{text}</span>
        </button>
      ))}
    </div>
  );
}
