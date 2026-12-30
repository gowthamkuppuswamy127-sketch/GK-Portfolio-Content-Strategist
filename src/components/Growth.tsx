"use client";
import Image from "next/image";
import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useReducedMotion,
  useInView,
  animate,
} from "motion/react";
import { milestones, dashboard } from "@/data/projects";

function Metric({
  value,
  unit,
  label,
}: {
  value: number;
  unit: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || reduced) return;
    const animation = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = n.toFixed(1);
      },
    });
    return () => animation.stop();
  }, [visible, reduced, value]);
  return (
    <div>
      <strong aria-label={value + unit}>
        <span ref={ref}>{value}</span>
        {unit}
      </strong>
      {label}
    </div>
  );
}

export function Growth() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 85%", "end 65%"],
  });
  const reduced = useReducedMotion();
  return (
    <section id="work" className="journey">
      <div className="wrap">
        <div className="folio">
          <span>01 / Audience growth</span>
          <span>Trust My Stocks ↓</span>
        </div>
        <h2>
          Building an audience.<em>One post at a time.</em>
        </h2>
        <p>
          I joined Trust My Stocks at 274K followers. During my time as Head of
          Content, the account grew to 320K. I ran the daily publishing schedule,
          putting out <strong>5–10 posts a day, seven days a week.</strong>
        </p>
        <div ref={track} className="trail">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
          >
            <motion.path
              style={{ pathLength: scrollYProgress }}
              d="M510 2 C490 75 65 12 225 125 S880 208 755 375 C695 457 485 516 465 475 C445 435 574 472 465 511 S120 520 245 625 S900 695 755 875 Q710 931 500 978 L500 996 M481 984 L500 996 L520 984"
            />
          </svg>
          {milestones.map(({ count, note, width, height, src }, i) => (
            <div key={count} className="stop">
              <motion.a
                className="scrap"
                href={src}
                target="_blank"
                rel="noreferrer"
                initial={false}
                whileInView={
                  reduced ? {} : { scale: [0.93, 1.025, 1], y: [16, -3, 0] }
                }
                viewport={{ amount: 0.55, once: true }}
                transition={{ duration: 0.56 }}
              >
                <div className="relative">
                  <Image
                    src={src}
                    unoptimized
                    width={width}
                    height={height}
                    alt={
                      count +
                      "K followers on Trust My Stocks — open full screenshot"
                    }
                  />
                  {i === 3 && (
                    <svg
                      className="ring"
                      viewBox="0 0 120 90"
                      aria-hidden="true"
                    >
                      <motion.path
                        initial={false}
                        whileInView={reduced ? {} : { pathLength: [0, 1] }}
                        viewport={{ once: true, amount: 1 }}
                        transition={{ delay: 0.45, duration: 0.7 }}
                        d="M97 13C44 -7 -8 26 7 62S122 85 114 38Q109 5 53 12"
                      />
                    </svg>
                  )}
                </div>
                <small>Instagram / 0{i + 1} ↗</small>
              </motion.a>
              <div className="scribble">
                <strong>{count}K</strong>
                <em>{note}</em>
              </div>
            </div>
          ))}
        </div>
        <section id="impact">
          <div className="folio">
            <span>02 / Account analytics</span>
            <span>28 days</span>
          </div>
          <h2>Beyond the follower count.</h2>
          <p>Dec 14, 2025 – Jan 10, 2026 · Trust My Stocks</p>
          <div className="numbers">
            <Metric value={22.2} unit="M" label="Views" />
            <Metric value={9.4} unit="M" label="Accounts reached" />
            <Metric value={813.9} unit="K" label="Content interactions" />
            <Metric value={86.1} unit="%" label="Views from non-followers" />
          </div>
          <a
            className="scrap report"
            href={dashboard}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={dashboard}
              alt="Trust My Stocks performance dashboard"
              width={1170}
              height={580}
            />
            <small>Open full dashboard ↗</small>
          </a>
          <p>
            Meta later took down the account. These screenshots preserve the
            original profile and performance figures.
          </p>
        </section>
      </div>
    </section>
  );
}
