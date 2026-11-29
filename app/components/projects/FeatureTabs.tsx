"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { FeatureGroup } from "./projects";
import DemoVideo from "./DemoVideo";

// One tab per area of the product: its features on the left, and on the right a short clip of it in use
// (or a still screen when there is no clip). Only the open tab's media is mounted, so clips load on demand.
const FeatureTabs = ({ groups }: { groups: FeatureGroup[] }) => {
  const [active, setActive] = useState(0);
  const g = groups[active];

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + groups.length) % groups.length;
    setActive(next);
    document.getElementById(`ftab-${next}`)?.focus();
  };

  return (
    <div className="features">
      <div
        className="tabs-list"
        role="tablist"
        aria-label="Feature areas"
        onKeyDown={onKey}
      >
        {groups.map((x, i) => (
          <button
            key={x.title}
            id={`ftab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="fpanel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {x.title}
          </button>
        ))}
      </div>
      <div
        className="feature-panel boxed"
        id="fpanel"
        role="tabpanel"
        aria-labelledby={`ftab-${active}`}
      >
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">{g.title}</h3>
          </div>
          <ul className="checks">
            {g.points.map((pt) => (
              <li key={pt}>
                <Check aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <figure className="card shot">
          {g.video ? (
            <DemoVideo
              key={g.video.mp4}
              {...g.video}
              label={`${g.title}: ${g.video.caption}`}
            />
          ) : (
            g.shot && (
              <a href={g.shot.src} target="_blank" rel="noopener noreferrer">
                <Image
                  key={g.shot.src}
                  src={g.shot.src}
                  alt={g.shot.alt}
                  width={2880}
                  height={1800}
                  sizes="(max-width: 760px) 100vw, 640px"
                />
              </a>
            )
          )}
          <figcaption className="card-desc">
            {g.video ? g.video.caption : g.shot?.caption}
            {g.video && g.shot && (
              <>
                {" "}
                <a
                  className="still-link"
                  href={g.shot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View still image
                </a>
              </>
            )}
          </figcaption>
        </figure>
      </div>
    </div>
  );
};

export default FeatureTabs;
