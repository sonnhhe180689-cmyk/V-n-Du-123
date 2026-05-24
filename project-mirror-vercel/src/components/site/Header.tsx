import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Trang chủ" },
  { to: "/tours", label: "Hành trình" },
  { to: "/guide", label: "Hướng dẫn" },
  { to: "/about", label: "Câu chuyện Vân Du" },
  { to: "/contact", label: "Liên hệ" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg" : ""}`}>
      <div className="container mx-auto px-6 lg:px-10 h-20 flex items-center justify-between text-primary-foreground">
        <Link to="/" className="font-display text-2xl tracking-wide">
          Vân Du
          <span className="block text-[10px] uppercase tracking-[0.35em] text-gold mt-0.5">Northern Local Experience</span>
        </Link>
        <nav className="hidden md:flex items-center gap-10 text-sm">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button onClick={() => setOpen((v) => !v)} className="md:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-primary text-primary-foreground px-6 py-6 space-y-4">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block">
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
