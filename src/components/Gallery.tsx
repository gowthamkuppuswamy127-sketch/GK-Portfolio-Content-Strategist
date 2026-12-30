"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "SanDisk’s 26% drop",
    slides: [
      "SanDisk enters bear market territory",
      "The six-month rally and correction",
      "AI demand and storage supply",
    ],
  },
  {
    id: 2,
    title: "The $500B sell-off",
    slides: [
      "US stocks fall on news about Iran",
      "Opening sell-off and market chart",
    ],
  },
  {
    id: 3,
    title: "Inside ARK Invest’s buys",
    slides: [
      "Cathie Wood’s weekly purchases",
      "Alphabet shares",
      "Robinhood shares",
      "Meta shares",
      "CoreWeave shares",
    ],
  },
  {
    id: 11,
    title: "Bitcoin below $63K",
    slides: [
      "Bitcoin falls below $63,000",
      "Price chart and liquidations",
      "Michael Saylor and Bitcoin meme",
      "The market sentiment cycle",
    ],
  },
];
const src = (id: number, index = 0) =>
  "/images/post-" + id + "-" + (index + 1) + ".webp";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [selected, select] = useState(0);
  const [slide, setSlide] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const post = posts[selected];
  function open(index: number) {
    select(index);
    setSlide(0);
    setHover(null);
    dialog.current?.showModal();
  }
  function move(step: number) {
    setSlide((i) => (i + step + post.slides.length) % post.slides.length);
  }
  function trigger(index: number) {
    return {
      onClick: () => open(index),
      onMouseEnter: () => setHover(index),
      onMouseLeave: () => setHover(null),
      onFocus: () => setHover(index),
      onBlur: () => setHover(null),
      "aria-haspopup": "dialog" as const,
    };
  }
  return (
    <section className="wrap blockSection deck" id="carousels">
      <div>
        <div className="label">05 / Selected carousels</div>
        <h2>
          Pick a card.<em>Swipe the story.</em>
        </h2>
        <div className="deck-list">
          {posts.map((item, i) => (
            <button key={item.id} {...trigger(i)} data-active={hover === i}>
              <small>0{i + 1}</small>
              {item.title}
              <small>{item.slides.length} slides</small>
              <ArrowUpRight size={17} />
            </button>
          ))}
        </div>
      </div>
      <div className="fan">
        {posts.map((item, i) => (
          <button
            key={item.id}
            {...trigger(i)}
            data-active={hover === i}
            aria-label={"Open " + item.title}
          >
            <Image
              width={1080}
              height={1350}
              src={src(item.id)}
              alt=""
              sizes="(max-width: 760px) 42vw, 270px"
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="reader"
        aria-labelledby="reader-title"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="reader-bar">
            <b id="reader-title">{post.title}</b>
            <button
              aria-label="Close carousel"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <Image
            key={src(post.id, slide)}
            unoptimized
            width={1080}
            height={1350}
            src={src(post.id, slide)}
            alt={post.slides[slide]}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
            }}
          />
          <div className="reader-bar">
            <button aria-label="Previous slide" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {slide + 1} / {post.slides.length}
            </span>
            <button aria-label="Next slide" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
