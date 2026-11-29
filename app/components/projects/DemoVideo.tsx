"use client";

import { useEffect, useRef } from "react";

// Muted looping walkthrough. Plays on its own only when the visitor hasn't asked for reduced motion;
// otherwise it shows the poster and waits for the controls.
const DemoVideo = ({ mp4, webm, poster, label }: { mp4: string; webm?: string; poster: string; label: string }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  }, []);

  return (
    <video ref={ref} poster={poster} muted loop playsInline controls preload="metadata" aria-label={label}>
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
};

export default DemoVideo;
