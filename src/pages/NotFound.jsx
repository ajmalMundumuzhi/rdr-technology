import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="block">
      <h1>
        Page <em>not found</em>
      </h1>
      <Link className="cta" to="/">
        Return home →
      </Link>
    </section>
  );
}
