"use client";

import Image from "next/image";

export default function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" style={{
      minHeight: "100vh",
      background: "var(--cream-light)",
      display: "flex",
      alignItems: "stretch",
      position: "relative",
      overflow: "hidden",
      paddingTop: "76px",
    }}>
      {/* Subtle background texture */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          radial-gradient(ellipse 60% 50% at 70% 60%, rgba(196,164,90,0.07) 0%, transparent 70%),
          radial-gradient(ellipse 40% 60% at 20% 40%, rgba(42,74,74,0.04) 0%, transparent 70%)
        `,
        pointerEvents: "none",
      }} />

      {/* Thin gold vertical line (decorative) */}
      <div style={{
        position: "absolute",
        left: "50%",
        top: "10%",
        bottom: "10%",
        width: "1px",
        background: "linear-gradient(to bottom, transparent, rgba(196,164,90,0.2), transparent)",
        pointerEvents: "none",
      }} className="hero-center-line" />

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        gap: "2rem",
        width: "100%",
      }} className="hero-grid container">
        {/* ── Left: Text ── */}
        <div style={{ opacity: 0 }} className="anim-slide-r">
          {/* Category badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            marginBottom: "2rem",
          }}>
            <span style={{ width: "28px", height: "1px", background: "var(--gold)" }} />
            <span style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
            }}>
              Premium Coffee Experience
            </span>
          </div>

          {/* Main heading */}
          <h1 style={{
            fontFamily: "var(--font-display), serif",
            fontWeight: 300,
            fontSize: "clamp(3.2rem, 7vw, 6rem)",
            lineHeight: 1.0,
            color: "var(--charcoal)",
            marginBottom: "0.15em",
            letterSpacing: "-0.01em",
          }}>
            Taste The<br />
            <em style={{ fontStyle: "italic", fontWeight: 400, color: "var(--gold-dark)" }}>
              Moment
            </em>
          </h1>

          <div className="divider" style={{ margin: "1.75rem 0" }} />

          <p style={{
            fontFamily: "var(--font-body), sans-serif",
            color: "var(--charcoal-dim)",
            fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)",
            lineHeight: 1.85,
            maxWidth: "400px",
            marginBottom: "2.5rem",
            fontWeight: 300,
          }}>
            Di setiap cangkir, setiap sudut ruangan — Manhattan Café menghadirkan
            harmoni antara kelezatan autentik dan ketenangan yang tak ternilai.
          </p>

          {/* Stats row */}
          <div style={{
            display: "flex",
            gap: "2.5rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
          }}>
            {[
              { n: "50+", l: "Menu Spesial" },
              { n: "4.9", l: "Rating Tamu" },
              { n: "5yr", l: "Pengalaman" },
            ].map((s) => (
              <div key={s.l}>
                <div style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2rem",
                  fontWeight: 600,
                  color: "var(--charcoal)",
                  lineHeight: 1,
                }}>
                  {s.n}
                </div>
                <div style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--charcoal-dim)",
                  marginTop: "4px",
                  fontWeight: 400,
                }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn btn-dark" onClick={() => scrollTo("menu")}>
              Explore Menu
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="btn btn-outline-dark" onClick={() => scrollTo("reservation")}>
              Reserve a Table
            </button>
          </div>
        </div>

        {/* ── Right: Character ── */}
        <div style={{
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          minHeight: "calc(100vh - 76px)",
          opacity: 0,
        }} className="anim-slide-l delay-2">
          {/* Background shape */}
          <div style={{
            position: "absolute",
            bottom: "5%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "75%",
            height: "80%",
            background: "var(--cream-dark)",
            borderRadius: "50% 50% 0 0",
            zIndex: 0,
          }} />

          {/* Small floating quote card */}
          <div style={{
            position: "absolute",
            top: "18%",
            right: "0",
            background: "var(--warm-white)",
            border: "1px solid rgba(196,164,90,0.2)",
            padding: "1rem 1.25rem",
            maxWidth: "170px",
            zIndex: 3,
            boxShadow: "0 4px 24px rgba(28,28,28,0.06)",
          }}>
            <div style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--charcoal)",
              lineHeight: 1.2,
              marginBottom: "0.4rem",
            }}>
              &ldquo;Every sip<br />tells a story&rdquo;
            </div>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.65rem",
              color: "var(--gold-dark)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}>
              — Manhattan
            </div>
          </div>

          {/* Hours badge */}
          <div style={{
            position: "absolute",
            bottom: "28%",
            left: "0",
            background: "var(--charcoal)",
            color: "var(--cream-light)",
            padding: "0.85rem 1.1rem",
            zIndex: 3,
          }}>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: "0.2rem",
            }}>
              Open Daily
            </div>
            <div style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "1rem",
              fontWeight: 500,
            }}>
              10:00 – 23:00
            </div>
          </div>

          {/* Character image */}
          <Image
            src="/char-hero.png"
            alt="Manhattan Café — Character"
            width={500}
            height={620}
            style={{
              objectFit: "contain",
              objectPosition: "bottom center",
              maxHeight: "82vh",
              width: "auto",
              position: "relative",
              zIndex: 2,
            }}
            priority
          />
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollTo("menu")}
        aria-label="Scroll down"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          opacity: 0.5,
          transition: "opacity 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
      >
        <span style={{
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "0.62rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--charcoal-dim)",
        }}>
          Scroll
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="6.5" y="0" width="3" height="14" rx="1.5" fill="var(--charcoal-dim)" opacity="0.4" />
          <path d="M8 20l-4-4M8 20l4-4" stroke="var(--charcoal-dim)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      <style>{`
        @media (max-width: 760px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-grid > div:last-child {
            min-height: 380px !important;
            order: -1;
          }
          .hero-center-line { display: none; }
        }
      `}</style>
    </section>
  );
}
