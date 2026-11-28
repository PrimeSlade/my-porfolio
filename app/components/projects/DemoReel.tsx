"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ReelItem = {
  slug: string;
  title: string;
  video: { mp4: string; webm?: string; poster: string; caption: string };
};

// One player for every project walkthrough, with a tab per project. The video plays (muted) only while
// the player is on screen; with reduced motion it waits on its poster for the controls.
const DemoReel = ({ items }: { items: ReelItem[] }) => {
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const item = items[active];

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [active]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    document.getElementById(`reel-tab-${next}`)?.focus();
  };

  return (
    <div className="reel">
      <div className="tabs-list" role="tablist" aria-label="Project walkthroughs" onKeyDown={onKey}>
        {items.map((x, i) => (
          <button
            key={x.slug}
            id={`reel-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="reel-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {x.title}
          </button>
        ))}
      </div>
      <figure className="media-frame" id="reel-panel" role="tabpanel" aria-labelledby={`reel-tab-${active}`}>
        <video
          key={item.slug}
          ref={videoRef}
          poster={item.video.poster}
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={`${item.title} walkthrough`}
        >
          {item.video.webm && <source src={item.video.webm} type="video/webm" />}
          <source src={item.video.mp4} type="video/mp4" />
        </video>
        <figcaption className="reel-caption">
          <span>{item.video.caption}</span>
          <Link href={`/projects/${item.slug}`}>
            See every feature
            <ArrowRight aria-hidden="true" />
          </Link>
        </figcaption>
      </figure>
    </div>
  );
};

export default DemoReel;
