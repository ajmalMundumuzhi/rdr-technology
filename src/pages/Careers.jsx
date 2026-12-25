import { Brief } from "../components/Contact";
export default function Careers() {
  return (
    <>
      <section className="block split careers">
        <div>
          <small>Careers at RDR</small>
          <h1>
            Work that
            <br />
            <em>moves.</em>
          </h1>
          <p>
            Show us a project you are proud of. Tell us what you made, what you
            learned and what you would like to try next.
          </p>
        </div>
        <a href="#apply" className="cta">
          Apply now →
        </a>
      </section>
      <section id="apply" className="block split">
        <h2>
          Join the
          <br />
          <em>team.</em>
        </h2>
        <Brief job />
      </section>
    </>
  );
}
