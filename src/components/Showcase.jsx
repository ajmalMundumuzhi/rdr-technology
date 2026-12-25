import { useRef, useState, useEffect } from "react";
import { photo, projects } from "../data/site";
export function Strip({ type }) {
  return (
    <div className={"strip " + type}>
      <div className="track">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1}>
            {type === "brands"
              ? projects.map(([name]) => <strong key={name}>{name}</strong>)
              : (type === "portraits"
                  ? [10, 13, 15, 9, 12, 8, 11, 14]
                  : [0, 1, 2, 3, 4, 5, 6, 7]
                ).map((i) => (
                  <img key={i} loading="lazy" src={photo(i)} alt="" />
                ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export function Reel() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const node = video.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.play().catch(() => {});
        else node.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <button
      className="reel"
      onClick={() =>
        playing ? video.current.pause() : video.current.play().catch(() => {})
      }
    >
      <video
        ref={video}
        loop
        muted
        playsInline
        preload="none"
        poster={photo(6)}
        src="/reel.mp4"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <small>Brand story reel</small>
      <small>{playing ? "Pause II" : "Play ▶"}</small>
    </button>
  );
}
