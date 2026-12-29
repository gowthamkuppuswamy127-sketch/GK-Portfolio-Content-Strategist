"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ArrowDown, RotateCcw, AudioLines } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { links } from "@/data/projects";
import { copy } from "@/data/copy";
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

export function Lab({ mini = false }: { mini?: boolean }) {
  const [selected, select] = useState(0),
    [run, replay] = useState(0);
  const [, headline, hook, reason] = copy.angles[selected];
  const reduce = useReducedMotion();
  return (
    <div className={"lab " + (mini ? "mini" : "full")}>
      <div className="labTop flex items-center justify-between">
        <span className="label flex items-center gap-3">
          <AudioLines color="var(--accent)" size={25} /> The Angle Lab <b>/</b>{" "}
          00{selected + 1}
        </span>
        {mini && (
          <button
            aria-label="Replay transformation"
            title="Replay"
            onClick={() => replay(run + 1)}
          >
            <RotateCcw size={17} />
          </button>
        )}
      </div>
      {!mini && (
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
      )}
      <div aria-live="polite">
        <div key={run + "-" + selected}>
          <div className="ordinary">
            <div className="label">The ordinary headline</div>
            {mini ? "Company beats quarterly earnings expectations." : headline}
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
            <h3>
              {mini ? (
                <>
                  They beat expectations.
                  <br />
                  So why did the stock <span>fall?</span>
                </>
              ) : (
                hook
              )}
            </h3>
          </motion.div>
        </div>
      </div>
      {mini ? (
        <p>
          An unexpected contradiction creates curiosity and gives the audience a
          reason to explore the story.
        </p>
      ) : (
        <details>
          <summary>Why this angle works</summary>
          <p>{reason}</p>
        </details>
      )}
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
