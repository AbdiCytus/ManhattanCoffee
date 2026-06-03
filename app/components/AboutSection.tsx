"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   COUNTER HOOK
   ───────────────────────────────────────────────────────── */
function StatCounter({ raw, label, color = "var(--gold)" }: { raw: string; label: string; color?: string }) {
  const match = raw.match(/^(\d+\.?\d*)(\D*)$/);
  const num = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const isDecimal = raw.includes(".");
  const intTarget = isDecimal ? Math.round(num * 10) : Math.round(num);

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
            const progress = Math.min((now - start) / 1600, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setVal(Math.round(eased * intTarget));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [intTarget]);

  const displayStr = isDecimal
    ? (val / 10).toFixed(1) + suffix
    : val + suffix;

  return { ref, displayStr };
}

function AnimStat({ raw, label, color = "var(--gold)", style: extraStyle }: { raw: string; label: string; color?: string; style?: React.CSSProperties }) {
  const { ref, displayStr } = StatCounter({ raw, label, color });
  return (
    <div ref={ref} style={extraStyle}>
      <div style={{
        fontFamily: "var(--font-display), serif",
        fontSize: "2rem", fontWeight: 600, color, lineHeight: 1,
      }}>{displayStr}</div>
      <div style={{
        fontFamily: "var(--font-body), sans-serif",
        fontSize: "0.58rem", letterSpacing: "0.16em",
        textTransform: "uppercase", color: "var(--charcoal-dim)", marginTop: "6px",
      }}>{label}</div>
    </div>
  );
}

const pillars = [
  {
    num: "01",
    title: "Bahan Pilihan",
    desc: "Dari biji kopi single-origin Ethiopia hingga teh artisanal dari Jepang — kami memilih hanya yang terbaik.",
  },
  {
    num: "02",
    title: "Keahlian Tangan",
    desc: "Setiap pesanan dibuat oleh barista berpengalaman yang memahami bahwa seni terletak pada detail kecil.",
  },
  {
    num: "03",
    title: "Suasana Nyaman",
    desc: "Ruang yang dirancang untuk membuat Anda melambat, menikmati, dan menemukan momen terbaik hari ini.",
  },
];

const stats = [
  { value: "5+", label: "Years" },
  { value: "50+", label: "Menu Items" },
  { value: "4.9", label: "Rating" },
  { value: "10K+", label: "Happy Guests" },
];

export default function StorySection() {
  return (
    <section id="story" style={{ background: "var(--cream-light)", position: "relative", overflow: "hidden" }}>

      {/* ══════════════════════════════════════════
          PART 1 — Full-width panoramic image banner
          ══════════════════════════════════════════ */}
      <ScrollReveal anim="fadeIn">
        <div style={{ position: "relative", height: "clamp(320px, 50vw, 520px)", overflow: "hidden" }}>
          <Image
            src="/char-group.png"
            alt="Manhattan Café — bersama tim terbaik"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center 25%" }}
          />
          {/* Left-to-right gradient overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(105deg, rgba(14,11,9,0.88) 0%, rgba(14,11,9,0.45) 55%, transparent 100%)",
          }} />
          {/* Text */}
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column", justifyContent: "center",
            padding: "0 clamp(1.5rem,5vw,4rem)",
            maxWidth: "1200px", margin: "0 auto", left: 0, right: 0,
          }}>
            <span style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem", letterSpacing: "0.28em",
              textTransform: "uppercase", color: "var(--gold)", fontWeight: 700,
              display: "block", marginBottom: "1rem",
            }}>Our Story</span>
            <h2 style={{
              fontFamily: "var(--font-display), serif",
              fontWeight: 300, fontSize: "clamp(2rem, 5vw, 4rem)",
              color: "#F0EDE6", lineHeight: 1.05, maxWidth: "520px",
            }}>
              More Than Just<br />
              <em style={{ fontStyle: "italic", fontWeight: 400 }}>A Cup of Coffee</em>
            </h2>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════
          PART 2 — Two-column narrative
          ══════════════════════════════════════════ */}
      <div className="container" style={{ padding: "5rem clamp(1.5rem,5vw,4rem)" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1.25fr",
          gap: "5rem", alignItems: "center",
        }} className="story-grid-1">

          {/* Portrait image */}
          <ScrollReveal anim="slideLeft">
            <div style={{ position: "relative" }}>
              {/* Gold corner brackets */}
              {[
                { top: "-14px", left: "-14px", borderTop: "2px solid var(--gold)", borderLeft: "2px solid var(--gold)" },
                { bottom: "-14px", right: "-14px", borderBottom: "2px solid var(--gold)", borderRight: "2px solid var(--gold)" },
              ].map((s, i) => (
                <div key={i} style={{ position: "absolute", width: "60px", height: "60px", zIndex: 2, ...s }} />
              ))}
              <div style={{ background: "var(--cream-dark)", overflow: "hidden", aspectRatio: "3/4", maxHeight: "480px", position: "relative" }}>
                <Image
                  src="/char-portrait.png"
                  alt="Manhattan — Character Portrait"
                  fill
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
                {/* Bottom vignette */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
                  background: "linear-gradient(to top, rgba(14,11,9,0.45), transparent)",
                }} />
              </div>
            </div>
          </ScrollReveal>

          {/* Text side */}
          <ScrollReveal anim="slideRight" delay={100}>
            <div>
              <p style={{
                fontFamily: "var(--font-body), sans-serif",
                color: "var(--charcoal-dim)", fontSize: "0.95rem",
                lineHeight: 1.9, marginBottom: "1.25rem", fontWeight: 300,
              }}>
                Manhattan Coffee lahir dari keyakinan bahwa setiap orang berhak mendapatkan
                momen jeda yang bermakna. Bukan sekadar kopi — tapi ruang untuk bernapas,
                berfikir, dan hadir sepenuhnya.
              </p>
              <p style={{
                fontFamily: "var(--font-body), sans-serif",
                color: "var(--charcoal-dim)", fontSize: "0.95rem",
                lineHeight: 1.9, marginBottom: "3rem", fontWeight: 300,
              }}>
                Terinspirasi dari Manhattan Cafe — karakter dengan determinasi dan ketenangan
                yang kuat — kami percaya keunggulan adalah standar, bukan pengecualian.
                Setiap sudut kafe ini dirancang untuk menciptakan kenangan yang tak terlupakan.
              </p>

              {/* Stats strip — animated counters */}
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
                borderTop: "1px solid rgba(28,28,28,0.1)",
                paddingTop: "2rem", marginBottom: "2.5rem",
              }} className="stats-row">
                {stats.map((s, i) => (
                  <AnimStat
                    key={s.label}
                    raw={s.value}
                    label={s.label}
                    style={{
                      borderRight: i < stats.length - 1 ? "1px solid rgba(28,28,28,0.08)" : "none",
                      paddingRight: "1.25rem", paddingLeft: i > 0 ? "1.25rem" : 0,
                    }}
                  />
                ))}
              </div>

              <button
                className="btn btn-outline-dark"
                onClick={() => document.getElementById("atmosphere")?.scrollIntoView({ behavior: "smooth" })}
              >
                See Our Space
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          PART 3 — Pillar list on darker bg
          ══════════════════════════════════════════ */}
      <div style={{ background: "var(--cream-dark)", padding: "4rem 0" }}>
        <div className="container">
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          }} className="pillars-grid">
            {pillars.map((p, i) => (
              <ScrollReveal key={p.num} anim="fadeUp" delay={i * 120}>
                <div style={{
                  padding: "2.5rem",
                  borderRight: i < pillars.length - 1 ? "1px solid rgba(28,28,28,0.1)" : "none",
                }}>
                  <div style={{
                    fontFamily: "var(--font-display), serif", fontSize: "3.5rem",
                    fontWeight: 300, color: "var(--charcoal)", opacity: 0.15, lineHeight: 1,
                    marginBottom: "1.25rem", userSelect: "none",
                  }}>{p.num}</div>
                  <div style={{ width: "28px", height: "1.5px", background: "var(--gold)", marginBottom: "1rem" }} />
                  <h3 style={{
                    fontFamily: "var(--font-display), serif", fontSize: "1.35rem",
                    fontWeight: 500, color: "var(--charcoal)", marginBottom: "0.75rem",
                  }}>{p.title}</h3>
                  <p style={{
                    fontFamily: "var(--font-body), sans-serif", fontSize: "0.88rem",
                    color: "var(--charcoal-dim)", lineHeight: 1.8, fontWeight: 300,
                  }}>{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── Visual separator: solid background to match the top of Atmosphere ── */}
      <div style={{
        height: "40px",
        background: "var(--cream-light)",
      }} />

      <style>{`
        @media (max-width: 860px) {
          .story-grid-1 { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .pillars-grid { grid-template-columns: 1fr !important; }
          .pillars-grid > div { border-right: none !important; border-bottom: 1px solid rgba(28,28,28,0.08); }
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; row-gap: 1.5rem; }
        }
      `}</style>
    </section>
  );
}
