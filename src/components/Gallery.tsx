"use client";
import Image from "next/image";
import { useState, useRef, useId } from "react";
import { ArrowUpRight, X, ArrowLeft, ArrowRight } from "lucide-react";
import { Project } from "@/data/projects";

function Viewer({ project, index }: { project: Project; index: number }) {
  const [current, set] = useState(0),
    start = useRef(0);
  const { slides } = project;
  const move = (d: number) =>
    set((current + d + slides.length) % slides.length);
  if (!slides.length)
    return (
      <div className={"art art" + index}>
        <em>0{index + 1}</em>
        <small>{project.href ? "Archive placeholder" : "Concept study"}</small>
      </div>
    );
  return (
    <div
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
      }}
    >
      <Image
        {...slides[current]}
        width={900}
        height={1100}
        alt={slides[current].alt}
      />
      <a
        className="inline-flex my-3 underline"
        href={slides[current].src}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open full size <ArrowUpRight />
      </a>
      {slides.length > 1 && (
        <div className="flex justify-between items-center">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {current + 1} / {slides.length}
          </span>
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}
export function Gallery({ items }: { items: Project[] }) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  const p = items[index];
  const rail = useRef<HTMLDivElement>(null);
  const published = !!items[0]?.href;
  function scroll(d: number) {
    const el = rail.current;
    if (el)
      el.scrollBy({
        left: d * el.clientWidth,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <>
      {published && (
        <div className="rail-controls">
          <small>Cover &amp; insights / Swipe to browse</small>
          <button aria-label="Previous post" onClick={() => scroll(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next post" onClick={() => scroll(1)}>
            <ArrowRight />
          </button>
        </div>
      )}
      <div
        ref={rail}
        className={"gallery archive-grid" + (published ? " posts" : "")}
      >
        {items.map((item, i) => (
          <button
            key={item.title}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
              dialog.current?.scrollTo(0, 0);
            }}
          >
            {item.slides.length ? (
              <Image
                {...item.slides[0]}
                width={720}
                height={900}
                alt={item.slides[0].alt}
              />
            ) : (
              <Viewer project={item} index={i} />
            )}
            <div className="label">
              {item.href ? "Published work" : "Original concept"} ·{" "}
              {item.category}
            </div>
            <strong>
              {item.title}
              <ArrowUpRight />
            </strong>
            {item.href && <span>{item.angle}</span>}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <article>
          <button
            aria-label="Close"
            className="float-right sticky top-0 bg-white rounded-full"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h3 id={titleId}>{p.title}</h3>
          {p.href && <p>{p.angle}</p>}
          <Viewer key={index} project={p} index={index} />
          <p>{p.description}</p>
          <b>{p.role}</b>
          {!p.href && <p>{p.angle}</p>}
          {p.href && (
            <a
              className="action"
              href={p.href}
              onClick={() => dialog.current?.close()}
            >
              Full case study <ArrowUpRight />
            </a>
          )}
        </article>
      </dialog>
    </>
  );
}
