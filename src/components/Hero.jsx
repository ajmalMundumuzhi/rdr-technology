import { useRef, useEffect } from "react";
export default function Hero() {
  const root = useRef(null);
  useEffect(() => {
    let active = true,
      dispose;
    import("../effects/stars")
      .then(({ mount }) => {
        if (active) dispose = mount(root.current);
      })
      .catch(() => {});
    return () => {
      active = false;
      dispose?.();
    };
  }, []);
  return (
    <section className="hero" ref={root}>
      <div className="star back" aria-hidden="true" />
      <h1 aria-label="RDR Technology">
        <span>
          {Array.from("RDR", (char, i) => (
            <b style={{ "--i": i }} key={i}>
              {char}
            </b>
          ))}
        </span>
        <em>Technology</em>
      </h1>
      <div className="star front" aria-hidden="true" />
    </section>
  );
}
