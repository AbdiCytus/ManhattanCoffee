"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { label: "Home",       href: "#home" },
  { label: "Menu",       href: "#menu" },
  { label: "Story",      href: "#story" },
  { label: "Atmosphere", href: "#atmosphere" },
  { label: "Reserve",    href: "#reservation" },
];

/* ─── Sun icon ─── */
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1"  x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

/* ─── Moon icon ─── */
function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

/* ─── Theme Toggle Button ─── */
function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      id="theme-toggle"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "36px",
        height: "36px",
        background: "transparent",
        border: "1px solid rgba(196,164,90,0.35)",
        borderRadius: "50%",
        cursor: "pointer",
        color: "var(--gold-dark)",
        transition: "all 0.25s ease",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--gold)";
        e.currentTarget.style.color = "var(--cream-light)";
        e.currentTarget.style.borderColor = "var(--gold)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--gold-dark)";
        e.currentTarget.style.borderColor = "rgba(196,164,90,0.35)";
      }}
    >
      <span style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "spin-in 0.35s ease",
      }} key={theme}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}

export default function Navbar() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [active,    setActive]    = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = navLinks.map((l) => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(ids[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  // Navbar background — adapts to dark mode
  const navBg = scrolled
    ? isDark
      ? "rgba(26,24,22,0.95)"
      : "rgba(253,251,247,0.95)"
    : "transparent";

  const mobileBg = isDark ? "rgba(26,24,22,0.98)" : "rgba(253,251,247,0.98)";

  return (
    <>
      <nav style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        background: navBg,
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(196,164,90,0.2)" : "1px solid transparent",
        transition: "background 0.35s ease, border-color 0.35s ease",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: `0 clamp(1.5rem,5vw,4rem)`,
          height: scrolled ? "60px" : "76px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "height 0.35s ease",
          gap: "1.5rem",
        }}>
          {/* Logo */}
          <Link href="#home" onClick={(e) => scrollTo(e, "#home")}
            style={{ textDecoration: "none", display: "flex", flexDirection: "column", lineHeight: 1, flexShrink: 0 }}>
            <span style={{
              fontFamily: "var(--font-display), serif",
              fontWeight: 600,
              fontSize: "1.45rem",
              color: "var(--charcoal)",
              letterSpacing: "0.04em",
            }}>
              Manhattan
            </span>
            <span style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.58rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
              marginTop: "1px",
            }}>
              Café & Lounge
            </span>
          </Link>

          {/* Desktop Links */}
          <ul style={{ display: "flex", listStyle: "none", gap: "2.5rem", alignItems: "center", flex: 1, justifyContent: "center" }}
              className="nav-desktop">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)}
                  style={{
                    textDecoration: "none",
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: active === link.href.slice(1) ? undefined : "var(--charcoal-mid)",
                    transition: "color 0.2s ease",
                    position: "relative",
                    paddingBottom: "3px",
                  }}
                  className={`nav-link ${active === link.href.slice(1) ? "gold-gradient-text" : ""}`}
                >
                  {link.label}
                  <span style={{
                    position: "absolute",
                    bottom: 0, left: 0, right: 0,
                    height: "1px",
                    background: "var(--gold)",
                    transform: active === link.href.slice(1) ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.25s ease",
                  }} />
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
            {/* Theme toggle — always visible */}
            <ThemeToggle />

            {/* CTA — desktop only */}
            <a href="#reservation" onClick={(e) => scrollTo(e, "#reservation")}
              className="btn btn-dark nav-desktop"
              style={{ padding: "0.6rem 1.4rem", fontSize: "0.72rem" }}>
              Book a Table
            </a>

            {/* Hamburger — mobile only */}
            <button id="hamburger" onClick={() => setMenuOpen(!menuOpen)}
              className="nav-mobile"
              aria-label="Toggle menu"
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", display: "flex", flexDirection: "column", gap: "5px" }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  display: "block", width: "22px", height: "1.5px",
                  background: "var(--charcoal)",
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? i === 0 ? "rotate(45deg) translate(4.5px, 4.5px)"
                    : i === 2 ? "rotate(-45deg) translate(4.5px, -4.5px)"
                    : "scaleX(0)"
                    : "none",
                }} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div style={{
          maxHeight: menuOpen ? "400px" : "0",
          overflow: "hidden",
          transition: "max-height 0.4s ease",
          background: mobileBg,
          backdropFilter: "blur(16px)",
          borderTop: menuOpen ? "1px solid rgba(196,164,90,0.15)" : "none",
        }}>
          <ul style={{ listStyle: "none", padding: "1.5rem clamp(1.5rem,5vw,4rem)", display: "flex", flexDirection: "column", gap: "0" }}>
            {navLinks.map((link) => (
              <li key={link.href} style={{ borderBottom: "1px solid rgba(196,164,90,0.1)" }}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)}
                  className={active === link.href.slice(1) ? "gold-gradient-text" : ""}
                  style={{
                    display: "block",
                    padding: "0.85rem 0",
                    textDecoration: "none",
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: active === link.href.slice(1) ? undefined : "var(--charcoal)",
                  }}>
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ paddingTop: "1rem" }}>
              <a href="#reservation" onClick={(e) => scrollTo(e, "#reservation")}
                className="btn btn-dark" style={{ width: "100%", justifyContent: "center" }}>
                Book a Table
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <style>{`
        .nav-link:hover { color: var(--charcoal) !important; }

        @keyframes spin-in {
          from { transform: rotate(-30deg) scale(0.8); opacity: 0; }
          to   { transform: rotate(0deg)  scale(1);   opacity: 1; }
        }

        @media (max-width: 860px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
        @media (min-width: 861px) {
          .nav-mobile  { display: none !important; }
          .nav-desktop { display: flex !important; }
        }
      `}</style>
    </>
  );
}
