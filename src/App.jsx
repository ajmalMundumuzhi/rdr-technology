import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Contact from "./components/Contact";
import NotFound from "./pages/NotFound";
export default function App() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    document.title =
      ({
        "/about": "About",
        "/careers": "Careers",
        "/": "Creative Studio",
        "/get-started": "Get started",
      }[pathname] || "Page not found") + " | RDR Technology";
    const target = document.getElementById(hash.slice(1));
    if (target)
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return (
    <>
      <Header key={key} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route
            path="/about.html"
            element={<Navigate to="/about" replace />}
          />
          <Route
            path="/careers.html"
            element={<Navigate to="/careers" replace />}
          />
          <Route path="/get-started" element={<Contact formOnly />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Contact />
    </>
  );
}
