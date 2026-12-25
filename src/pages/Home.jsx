import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Team from "../components/Team";
import Gallery from "../components/Gallery";
import { Strip, Reel } from "../components/Showcase";
import { services, projects, news } from "../data/site";
export default function Home() {
  return (
    <>
      <Hero />
      <Strip type="events" />
      <section id="services" aria-label="Services">
        {services.map(([name, text], i) => (
          <Link
            key={name}
            to={"/get-started?service=" + encodeURIComponent(name)}
          >
            <small>0{i + 1}</small>
            <h3>{name}</h3>
            <p>{text}</p>
            <span>→</span>
          </Link>
        ))}
      </section>
      <Reel />
      <p className="intro">
        RDR Technology brings designers, filmmakers and developers together. We
        shape how your brand looks, what it says and how people experience it
        online.
      </p>
      <section className="block split why">
        <div>
          <small>Content creation</small>
          <h2>
            Why
            <br />
            <em>
              Content
              <br />
              Creation?
            </em>
          </h2>
          <p>
            People want to see how a product works and who makes it. We turn
            those questions into stories, from the first sketch to the final
            cut.
          </p>
        </div>
        <div className="stats">
          {[
            [7, "Services"],
            [8, "Creative roles"],
            [6, "Featured projects"],
            [3, "Studio notes"],
          ].map(([n, title], i) => (
            <div key={title}>
              <small>0{i + 1}</small>
              <h3>{n}</h3>
              {title}
            </div>
          ))}
        </div>
      </section>
      <section className="people">
        <small>Creative community</small>
        <h2>
          Faces <em>behind</em> the work
        </h2>
        <Strip type="portraits" />
        <Link to="/#team" className="cta">
          Meet the team →
        </Link>
      </section>
      <Team />
      <Gallery id="works" items={projects}>
        <small>Case studies & campaigns</small>
        <h2>
          Our <em>works</em>
        </h2>
      </Gallery>
      <Gallery id="news" items={news}>
        <small>From the studio</small>
        <h2>News</h2>
      </Gallery>
      <section className="people">
        <h2>
          Featured <em>brands.</em>
        </h2>
        <Strip type="brands" />
      </section>
    </>
  );
}
