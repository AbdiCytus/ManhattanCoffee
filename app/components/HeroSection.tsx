"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   COUNTER HOOK — animates a numeric value when in viewport
   ───────────────────────────────────────────────────────── */
function useCounter(target: number, duration = 1400, suffix = "") {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setVal(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { ref, display: val + suffix };
}

/* Individual stat display — handles floats & suffixes */
function StatCounter({ raw, label }: { raw: string; label: string }) {
  // Parse: "50+" → target=50, suffix="+"  |  "4.9" → target=49, div by 10  |  "5yr" → target=5, suffix="yr"
  const match = raw.match(/^(\d+\.?\d*)(\D*)$/);
  const num = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const isDecimal = raw.includes(".");

  const intTarget = isDecimal ? Math.round(num * 10) : Math.round(num);
  const { ref, display } = useCounter(intTarget, 1600);

  const displayStr = isDecimal
    ? (parseInt(display) / 10).toFixed(1) + suffix
    : display + suffix;

  return (
    <div ref={ref}>
      <div style={{
        fontFamily: "var(--font-display), serif",
        fontSize: "2rem",
        fontWeight: 600,
        color: "var(--charcoal)",
        lineHeight: 1,
      }}>
        {displayStr}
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
        {label}
      </div>
    </div>
  );
}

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
            <em className="gold-gradient-text" style={{ fontStyle: "italic", fontWeight: 400 }}>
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
            Di setiap cangkir, setiap sudut ruangan — Manhattan Coffee menghadirkan
            harmoni antara kelezatan autentik dan ketenangan yang tak ternilai.
          </p>

          {/* Stats row — with counter animation */}
          <div style={{
            display: "flex",
            gap: "2.5rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
          }}>
            {[
              { n: "50", suffix: "+", l: "Menu Spesial" },
              { n: "4.9", suffix: "", l: "Rating Tamu" },
              { n: "5", suffix: "yr", l: "Pengalaman" },
            ].map((s) => (
              <StatCounter key={s.l} raw={s.n + s.suffix} label={s.l} />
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
            <button className="btn btn-outline-dark btn-gold-gradient-hover" onClick={() => scrollTo("reservation")}>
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

          <div className="hero-quote-card" style={{
            position: "absolute",
            top: "18%",
            right: "0",
            background: "var(--charcoal)",
            border: "1px solid rgba(196,164,90,0.2)",
            padding: "1rem 1.25rem",
            maxWidth: "175px",
            zIndex: 3,
            boxShadow: "0 4px 24px rgba(28,28,28,0.06)",
          }}>
            <span className="hero-quote-text" style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--cream-light)",
              lineHeight: 1.2,
              display: "block",
              marginBottom: "0.4rem",
            }}>
              &ldquo;Every sip tells a story&rdquo;
            </span>
            <span className="hero-quote-author" style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.65rem",
              color: "var(--gold)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "block",
            }}>
              - Manhattan Cafe
            </span>
          </div>

          {/* Hours badge */}
          <div className="hero-hours-badge" style={{
            position: "absolute",
            bottom: "28%",
            left: "0",
            background: "var(--warm-white)",
            color: "var(--charcoal)",
            padding: "0.85rem 1.1rem",
            zIndex: 3,
          }}>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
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

      {/* Scroll cue — icon only, no "Scroll" text */}
      <button
        onClick={() => scrollTo("menu")}
        aria-label="Scroll down"
        className="hero-scroll-cue"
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
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="6.5" y="0" width="3" height="14" rx="1.5" fill="var(--charcoal-dim)" opacity="0.4" />
          <path d="M8 20l-4-4M8 20l4-4" stroke="var(--charcoal-dim)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      <style>{`
        @media (max-width: 760px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
          }
          /* Character column on top */
          .hero-grid > div:last-child {
            min-height: 320px !important;
            order: -1;
          }
          .hero-center-line { display: none; }

          /* On mobile, pull the quote & hours badges out of absolute and
             show them as a horizontal row BELOW the character image */
          .hero-quote-card {
            position: static !important;
            top: auto !important; right: auto !important;
            max-width: none !important;
            flex: 1;
            order: 2; /* Below image */
            margin: 0 !important;
            border-radius: 0 !important;
            border-left: none !important; border-right: none !important;
            text-align: center;
            padding: 1.5rem !important;
          }
          .hero-quote-br { display: none !important; }
          .hero-quote-text {
            display: inline !important;
            font-size: 1rem !important;
            font-weight: 500 !important;
          }
          .hero-quote-author {
            display: inline !important;
            font-size: 0.9rem !important;
            text-transform: none !important;
            letter-spacing: normal !important;
          }
          /* Strip out the "— " that's hardcoded and replace with " - " in a single line */
          
          .hero-hours-badge {
            position: static !important;
            bottom: auto !important; left: auto !important;
            flex: 1;
            order: 3; /* Below quote */
            margin: 0 !important;
            border-radius: 0 !important;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.25rem 1.5rem !important;
          }
          .hero-hours-badge > div {
            margin-bottom: 0 !important; /* Fix flex spacing */
          }
          /* Flex container for badges below character */
          .hero-grid > div:last-child {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0 !important;
            padding: 0 !important;
            overflow: hidden;
            border-radius: 12px;
            margin-top: 1rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          }
          .hero-grid > div:last-child > img {
            order: 1; /* Image on top */
            position: static !important;
            width: 100% !important;
            height: auto !important;
            object-fit: contain !important;
            max-height: none !important;
          }
          /* Hide background shape on mobile to rely on the card container */
          .hero-grid > div:last-child > div:first-child {
            display: none !important;
          }

          /* Hide scroll cue button on mobile */
          .hero-scroll-cue {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
