import { useState, useRef, useEffect } from "react";
import { roles, photo } from "../data/site";
export default function Team() {
  const ring = useRef(null),
    drag = useRef(null),
    angle = useRef(0);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  function rotate(amount) {
    angle.current += amount;
    ring.current.style.transform = "rotateY(" + angle.current + "deg)";
  }
  useEffect(() => {
    if (paused) return;
    let id,
      last = 0,
      speed = 0;
    const accelerate = () => {
      speed = Math.min(55, speed + 6);
    };
    function tick(t) {
      rotate(Math.min(t - last, 50) * (0.009 + speed * 0.001));
      last = t;
      speed *= 0.94;
      id = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      if (entry.isIntersecting) id = requestAnimationFrame(tick);
    });
    observer.observe(ring.current.parentElement);
    window.addEventListener("scroll", accelerate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", accelerate);
    };
  }, [paused]);
  return (
    <section id="team" className="block team">
      <div>
        <small>People behind the brand</small>
        <h2>
          RDR
          <br />
          <em>Growth</em>
          <br />
          Squad
        </h2>
        <p>Strategy · Design · Production</p>
      </div>
      <div
        className="stage"
        onPointerDown={(e) => {
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
          setPaused(true);
        }}
        onLostPointerCapture={() => (drag.current = null)}
        onPointerMove={(e) => {
          if (drag.current !== null) {
            rotate((e.clientX - drag.current) * 0.35);
            drag.current = e.clientX;
          }
        }}
      >
        <div ref={ring} className="ring">
          {roles.map((role, i) => (
            <figure key={role} style={{ "--i": i }}>
              <img draggable="false" loading="lazy" src={photo(i + 8)} alt="" />
              <figcaption>{role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="spin">
        <button
          aria-label="Previous role"
          onClick={() => {
            setPaused(true);
            rotate(45);
          }}
        >
          ←
        </button>
        <button onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
        </button>
        <button
          aria-label="Next role"
          onClick={() => {
            setPaused(true);
            rotate(-45);
          }}
        >
          →
        </button>
        <small>Drag to spin</small>
      </div>
    </section>
  );
}
