import { useRef, useState } from "react";
import { photo } from "../data/site";
export default function Gallery({ items, id, children }) {
  const modal = useRef(null);
  const [selected, setSelected] = useState(null);
  const [slide, setSlide] = useState(0);
  const isNews = id === "news";
  const visible = isNews ? [items[slide]] : items;
  const step = (offset) =>
    setSlide((i) => (i + items.length + offset) % items.length);
  return (
    <section id={id} className="block">
      {children}
      {isNews && (
        <div className="pager">
          <button aria-label="Previous story" onClick={() => step(-1)}>
            ←
          </button>
          <span aria-live="polite">
            0{slide + 1} / 0{items.length}
          </span>
          <button aria-label="Next story" onClick={() => step(1)}>
            →
          </button>
        </div>
      )}
      <div className="cards">
        {visible.map((item) => (
          <button
            className="card"
            key={item[0]}
            onClick={() => {
              setSelected(item);
              modal.current.showModal();
              modal.current.scrollTop = 0;
            }}
          >
            <div className="thumb">
              <img src={photo(item[3])} loading="lazy" alt="" />
            </div>
            <div className="caption">
              <small>{item[1]}</small>
              <h3>{item[0]}</h3>
              {isNews && <p>{item[2]}</p>}
              <span>{id === "works" ? "View case study" : "Read more"} →</span>
            </div>
          </button>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-label={selected?.[0]}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        {selected && (
          <article>
            <button
              className="close"
              aria-label="Close"
              onClick={() => modal.current.close()}
            >
              ×
            </button>
            <small>{selected[1]}</small>
            <h3>{selected[0]}</h3>
            <p>{selected[2]}</p>
            {selected.slice(3).map((img) => (
              <img key={img} src={photo(img)} alt={selected[0]} />
            ))}
          </article>
        )}
      </dialog>
    </section>
  );
}
