"use client";

import ScrollReveal from "./ScrollReveal";
import { useTheme } from "../context/ThemeContext";

/* ─── Static dark footer colors (never change with theme) ─── */
const C = {
  bg:          "#141210",
  bgTop:       "#1A1816",
  border:      "rgba(196,164,90,0.12)",
  gold:        "#C4A45A",
  goldDim:     "#A08240",
  textPrimary: "#F0EDE6",
  textMuted:   "rgba(240,237,230,0.55)",
  textFaint:   "rgba(240,237,230,0.28)",
  socialHover: "#C4A45A",
};

const navLinks = [
  { label: "Home",       id: "home" },
  { label: "Menu",       id: "menu" },
  { label: "Our Story",  id: "story" },
  { label: "Atmosphere", id: "atmosphere" },
  { label: "Reserve",    id: "reservation" },
];

const favorites = [
  "Manhattan Classic",
  "Caffè Latte",
  "Nasi Goreng Spesial",
  "Basque Cheesecake",
  "Matcha Latte",
  "Butter Croissant",
];

/* ─── SVG Icons ─── */
function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}
function TiktokIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.22 8.22 0 004.84 1.56V6.78a4.85 4.85 0 01-1.07-.09z"/>
    </svg>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} aria-label={label} title={label}
      style={{
        width: "36px",
        height: "36px",
        border: `1px solid ${C.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: C.textMuted,
        textDecoration: "none",
        transition: "all 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = C.gold;
        e.currentTarget.style.color = C.gold;
        e.currentTarget.style.background = "rgba(196,164,90,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = C.border;
        e.currentTarget.style.color = C.textMuted;
        e.currentTarget.style.background = "transparent";
      }}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: C.bg, color: C.textPrimary }}>

      {/* ── Top band — CTA ── */}
      <ScrollReveal anim="fadeUp">
        <div style={{
          background: C.bgTop,
          borderBottom: `1px solid ${C.border}`,
          padding: "3rem clamp(1.5rem,5vw,4rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          <div>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: C.gold,
              fontWeight: 600,
              marginBottom: "0.5rem",
            }}>
              Ready for an experience?
            </div>
            <div style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              fontWeight: 300,
              color: C.textPrimary,
              lineHeight: 1.2,
            }}>
              Reserve your table today
            </div>
          </div>
          <button
            onClick={() => scrollTo("reservation")}
            style={{
              background: C.gold,
              color: "#1A1816",
              border: "none",
              padding: "0.85rem 2rem",
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.25s ease",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#D4B870"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = C.gold; }}
          >
            Book a Table →
          </button>
        </div>
      </ScrollReveal>

      {/* ── Main footer content ── */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "4rem clamp(1.5rem,5vw,4rem) 2rem",
      }}>
        <ScrollReveal anim="fadeUp">
          <div style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr",
            gap: "3rem",
            marginBottom: "3.5rem",
            paddingBottom: "3.5rem",
            borderBottom: `1px solid ${C.border}`,
          }} className="footer-cols">

            {/* ── Brand col ── */}
            <div>
              {/* Logo */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "1.8rem",
                  fontWeight: 600,
                  color: C.textPrimary,
                  letterSpacing: "0.03em",
                  lineHeight: 1,
                }}>
                  Manhattan
                </div>
                <div style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: C.gold,
                  marginTop: "4px",
                }}>
                  Café & Lounge
                </div>
              </div>

              {/* Tagline */}
              <p style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "1.05rem",
                fontStyle: "italic",
                color: C.textMuted,
                lineHeight: 1.7,
                marginBottom: "1.75rem",
                maxWidth: "230px",
                fontWeight: 300,
              }}>
                &ldquo;Di mana keanggunan bertemu malam. Setiap cangkir adalah undangan untuk hadir sepenuhnya.&rdquo;
              </p>

              {/* Social */}
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <SocialLink href="#" label="Instagram">
                  <InstagramIcon />
                </SocialLink>
                <SocialLink href="#" label="X / Twitter">
                  <XIcon />
                </SocialLink>
                <SocialLink href="#" label="TikTok">
                  <TiktokIcon />
                </SocialLink>
              </div>
            </div>

            {/* ── Navigate col ── */}
            <div>
              <h4 style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: C.gold,
                marginBottom: "1.5rem",
              }}>
                Navigate
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.88rem",
                        fontWeight: 300,
                        color: C.textMuted,
                        cursor: "pointer",
                        transition: "color 0.2s ease",
                        textAlign: "left",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = C.textPrimary)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = C.textMuted)}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Favorites col ── */}
            <div>
              <h4 style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: C.gold,
                marginBottom: "1.5rem",
              }}>
                Favorites
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {favorites.map((item) => (
                  <li key={item} style={{
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.88rem",
                    fontWeight: 300,
                    color: C.textMuted,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}>
                    <span style={{ width: "12px", height: "1px", background: C.goldDim, flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Contact col ── */}
            <div>
              <h4 style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: C.gold,
                marginBottom: "1.5rem",
              }}>
                Contact
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { label: "Address", value: "Jl. Manhattan No.1\nJakarta Selatan 12190" },
                  { label: "Phone",   value: "+62 21 1234 5678" },
                  { label: "Email",   value: "hello@manhattancafe.id" },
                  { label: "Hours",   value: "10:00 – 23:00\nBuka setiap hari" },
                ].map((c) => (
                  <div key={c.label}>
                    <div style={{
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.6rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: C.textFaint,
                      marginBottom: "3px",
                    }}>
                      {c.label}
                    </div>
                    <div style={{
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.88rem",
                      fontWeight: 300,
                      color: C.textMuted,
                      whiteSpace: "pre-line",
                      lineHeight: 1.55,
                    }}>
                      {c.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ── Bottom bar ── */}
        <ScrollReveal anim="fadeIn" delay={100}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}>
            <p style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.75rem",
              color: C.textFaint,
              fontWeight: 300,
            }}>
              © {year} Manhattan Café & Lounge. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
              {["Privacy Policy", "Terms of Service"].map((t) => (
                <a key={t} href="#" style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.72rem",
                  color: C.textFaint,
                  textDecoration: "none",
                  fontWeight: 300,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = C.textMuted)}
                onMouseLeave={(e) => (e.currentTarget.style.color = C.textFaint)}
                >
                  {t}
                </a>
              ))}
              <span style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "0.72rem",
                color: C.textFaint,
                fontWeight: 300,
                fontStyle: "italic",
              }}>
                Inspired by Manhattan — Umamusume: Pretty Derby
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-cols {
            grid-template-columns: 1fr 1fr !important;
          }
          .footer-cols > div:first-child {
            grid-column: span 2;
          }
        }
        @media (max-width: 520px) {
          .footer-cols {
            grid-template-columns: 1fr !important;
          }
          .footer-cols > div:first-child {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </footer>
  );
}
