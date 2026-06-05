"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function AtmosphereSection() {
  const cards = [
    { src: "/char-group.png", alt: "Our Team", label: "Our Team", bg: "var(--cream)" },
    { src: "/cafe-indoor.png", alt: "Indoor Space", label: "Indoor Space", bg: "var(--cream-light)" },
    { src: "/cafe-outdoor.png", alt: "Outdoor Terrace", label: "Outdoor Terrace", bg: "var(--cream-dark)" },
  ];

  return (
    <section id="atmosphere" style={{ background: "var(--cream-dark)", overflow: "hidden", paddingBottom: "5rem" }}>

      {/* ══════════════════════════════════════════
          PART 1 — Section header + gallery
          ══════════════════════════════════════════ */}
      <div style={{ padding: "var(--section-pad) 0 0" }}>
        <div className="container">
          <ScrollReveal anim="fadeUp">
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "flex-end", marginBottom: "3rem",
              flexWrap: "wrap", gap: "1.5rem",
            }}>
              <div>
                <span className="label">Atmosphere</span>
                <h2 style={{
                  fontFamily: "var(--font-display), serif",
                  fontWeight: 300, fontSize: "clamp(2.4rem, 5vw, 4rem)",
                  color: "var(--charcoal)", lineHeight: 1.05,
                }}>
                  The Space <em style={{ fontStyle: "italic" }}>We Created</em>
                </h2>
              </div>
              <p style={{
                fontFamily: "var(--font-body), sans-serif",
                color: "var(--charcoal-dim)", fontSize: "0.92rem",
                lineHeight: 1.85, maxWidth: "300px", fontWeight: 300,
              }}>
                Ruangan yang dirancang untuk menginspirasi —
                tempat di mana setiap sudut menceritakan sebuah kisah.
              </p>
            </div>
          </ScrollReveal>

          {/* ── Desktop 3-Card gallery (Grid) ── */}
          <ScrollReveal anim="scaleUp" delay={100}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "24px",
            }} className="desktop-gallery">
              {cards.map((card, i) => (
                <div key={i} style={{
                  overflow: "hidden", background: card.bg, position: "relative",
                  aspectRatio: "4/3",
                }} className="gallery-cell">
                  <Image src={card.src} alt={card.alt} fill
                    style={{ objectFit: "cover", objectPosition: "center", transition: "transform 0.7s ease" }}
                    className="gallery-img" />
                  {/* Label overlay */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem",
                    background: "linear-gradient(to top, rgba(14,11,9,0.7), transparent)",
                  }}>
                    <div style={{
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.6rem", letterSpacing: "0.2em",
                      textTransform: "uppercase", color: "rgba(240,237,230,0.8)", fontWeight: 600,
                    }}>{card.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* ── Mobile Looping Slider (Flex Marquee) ── */}
          <div className="mobile-gallery-wrapper">
            <div className="mobile-gallery-track">
              {[...cards, ...cards].map((card, idx) => (
                <div key={idx} className="gallery-cell-mobile" style={{ background: card.bg }}>
                  <Image src={card.src} alt={card.alt} fill style={{ objectFit: "cover" }} />
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.25rem",
                    background: "linear-gradient(to top, rgba(14,11,9,0.7), transparent)",
                  }}>
                    <div style={{
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.6rem", letterSpacing: "0.25em",
                      textTransform: "uppercase", color: "rgba(240,237,230,0.85)", fontWeight: 600,
                    }}>{card.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .gallery-cell:hover .gallery-img { transform: scale(1.05); }
        .desktop-gallery { display: grid !important; }
        .mobile-gallery-wrapper { display: none !important; }

        @keyframes loopScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 860px) {
          .desktop-gallery {
            display: none !important;
          }
          .mobile-gallery-wrapper {
            display: block !important;
            overflow: hidden !important;
            width: 100vw;
            position: relative;
            left: 50%;
            right: 50%;
            margin-left: -50vw;
            margin-right: -50vw;
          }
          .mobile-gallery-track {
            display: flex;
            width: max-content;
            animation: loopScroll 20s linear infinite;
            gap: 16px;
            padding: 1rem 16px;
          }
          .mobile-gallery-track:hover {
            animation-play-state: paused;
          }
          .gallery-cell-mobile {
            flex: 0 0 280px;
            height: 210px;
            position: relative;
            overflow: hidden;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.15);
          }
        }
      `}</style>
    </section>
  );
}
