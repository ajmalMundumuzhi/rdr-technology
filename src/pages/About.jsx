import { Link } from "react-router-dom";
import { photo, roles } from "../data/site";
export default function About() {
  return (
    <>
      <section className="block split story">
        <div>
          <small>Our story</small>
          <h1>
            How it
            <br />
            <em>began</em>
          </h1>
          {[
            [
              "The idea",
              "A business should feel familiar wherever people meet it, from a social post to a checkout page.",
            ],
            [
              "The studio",
              "RDR brings brand strategy, visual design and development into the same conversation.",
            ],
            [
              "The process",
              "We start with the customer, sketch a direction and test it on the screens they use.",
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="collage">
          {[0, 2, 5].map((i) => (
            <img src={photo(i)} alt="Studio" key={i} />
          ))}
        </div>
      </section>
      <section className="block">
        <h2>
          Meet the
          <br />
          <em>minds</em>
        </h2>
        <div className="cards">
          {roles.slice(0, 3).map((role, i) => (
            <div key={role}>
              <img src={photo(i + 8)} alt="" />
              <h3>{role}</h3>
            </div>
          ))}
        </div>
      </section>
      <section className="block">
        <h2>
          Ready to <em>grow?</em>
        </h2>
        <Link className="cta" to="/get-started">
          Start a project →
        </Link>
      </section>
    </>
  );
}
