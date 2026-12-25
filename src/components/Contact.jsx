import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { settings, services } from "../data/site";
export function Brief({ job = false }) {
  const [params] = useSearchParams();
  const [draft, setDraft] = useState(""),
    [status, setStatus] = useState("");
  const to = job ? settings.careersEmail : settings.email;
  function compose(event) {
    event.preventDefault();
    const fields = Array.from(
      new FormData(event.currentTarget),
      ([label, value]) => label + ": " + value,
    );
    setDraft(fields.join("\n"));
    setStatus("");
  }
  return (
    <form onSubmit={compose} onChange={() => setDraft("")}>
      <label>
        Name
        <input name="Name" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        Email
        <input name="Email" type="email" autoComplete="email" required />
      </label>
      {job ? (
        <label>
          Portfolio URL
          <input type="url" name="Portfolio" required />
        </label>
      ) : (
        <label>
          Service
          <select
            name="Service"
            defaultValue={params.get("service") || "General enquiry"}
          >
            <option>General enquiry</option>
            {services.map(([name]) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        {job ? "Role and experience" : "Project details"}
        <textarea name="Message" required maxLength={1000} />
      </label>
      <button className="cta">Prepare {job ? "application" : "brief"} →</button>
      {draft && (
        <div role="status">
          <p>
            {to
              ? "Review and send using your email app."
              : "No recipient configured. Add the RDR address in your email app."}
          </p>
          <textarea
            value={draft}
            readOnly
            aria-label="Email draft"
            onFocus={(e) => e.target.select()}
          />
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft);
                setStatus("Copied");
              } catch {
                setStatus("Select the draft and copy manually.");
              }
            }}
          >
            {status || "Copy draft"}
          </button>{" "}
          ·{" "}
          <a
            href={
              "mailto:" +
              to +
              "?subject=" +
              encodeURIComponent(
                job ? "Career application" : "Project enquiry",
              ) +
              "&body=" +
              encodeURIComponent(draft)
            }
          >
            Open email →
          </a>
        </div>
      )}
    </form>
  );
}
export default function Contact({ formOnly }) {
  if (formOnly)
    return (
      <section className="block split start">
        <h1>
          Get
          <br />
          <em>started.</em>
        </h1>
        <Brief />
      </section>
    );
  return (
    <footer id="contact" className="block">
      <div className="split">
        <h2>
          <span className="outline">Let's</span>
          <br />
          Work
          <br />
          <em>Together.</em>
        </h2>
        <div className="social">
          <Link className="cta" to="/get-started">
            Get started →
          </Link>
          {["instagram", "whatsapp", "linkedin", "email"].map(
            (name) =>
              settings[name] && (
                <a
                  key={name}
                  href={(name === "email" ? "mailto:" : "") + settings[name]}
                >
                  {name} ↗
                </a>
              ),
          )}
          <Link to="/careers">Careers →</Link>
          <Link to="/about">About RDR →</Link>
        </div>
      </div>
      <div className="bottom">
        © {new Date().getFullYear()} RDR Technology
        <Link to="/">Back to top ↑</Link>
      </div>
    </footer>
  );
}
