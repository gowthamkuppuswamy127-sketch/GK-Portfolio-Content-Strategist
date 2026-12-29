"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { ArrowUpRight, X, ArrowLeft, ArrowRight } from "lucide-react";
import { projects, Project } from "@/data/projects";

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
      {slides.length > 1 && (
        <div className="flex justify-between items-center">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          {current + 1} / {slides.length}
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  const p = projects[index];
  return (
    <>
      <div className="gallery">
        {projects.map((item, i) => (
          <button
            key={item.title}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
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
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="title"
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
          <h3 id="title">{p.title}</h3>
          <Viewer key={index} project={p} index={index} />
          <p>{p.description}</p>
          <b>{p.role}</b>
          <p>{p.angle}</p>
          {p.href && (
            <a
              className="action"
              href={p.href}
              onClick={() => {
                const study =
                  document.querySelector<HTMLDetailsElement>(".study");
                if (study) study.open = true;
                dialog.current?.close();
              }}
            >
              Full case study <ArrowUpRight />
            </a>
          )}
        </article>
      </dialog>
    </>
  );
}
