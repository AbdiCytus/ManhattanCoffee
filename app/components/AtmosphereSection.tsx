"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote: "Suasananya membuat saya betah berlama-lama. Manhattan Classic-nya otentik dan kopi-nya konsisten setiap kunjungan.",
    name: "Ariana K.",
    role: "Food Blogger",
    stars: 5,
  },
  {
    quote: "Tempat ini bukan sekadar kafe. Ini adalah pengalaman. Setiap detail dipikirkan dengan matang.",
    name: "Dimas R.",
    role: "Pelanggan Setia",
    stars: 5,
  },
  {
    quote: "Interior minimalis tapi hangat. Saya suka cara mereka memadukan estetika dan kenyamanan.",
    name: "Sekar W.",
    role: "Interior Enthusiast",
    stars: 5,
  },
];

export default function AtmosphereSection() {
  return (
    <section id="atmosphere" style={{ background: "var(--cream-dark)", overflow: "hidden" }}>

      {/* ══════════════════════════════════════════
          PART 1 — Section header + bento gallery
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

          {/* ── Bento gallery ── */}
          <ScrollReveal anim="scaleUp" delay={100}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gridTemplateRows: "280px 280px",
              gap: "6px",
            }} className="gallery-bento">

              {/* Large left — char-group panoramic */}
              <div style={{
                gridColumn: "1 / 6", gridRow: "1 / 3",
                overflow: "hidden", background: "var(--cream)", position: "relative",
              }} className="gallery-cell">
                <Image src="/char-group.png" alt="Manhattan Café group" fill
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
                  }}>Our Team</div>
                </div>
              </div>

              {/* Top middle — cafe indoor photo */}
              <div style={{
                gridColumn: "6 / 10", gridRow: "1 / 2",
                overflow: "hidden", background: "var(--cream-light)", position: "relative",
              }} className="gallery-cell">
                <Image src="/cafe-indoor.png" alt="Manhattan indoor space" fill
                  style={{ objectFit: "cover", objectPosition: "center", transition: "transform 0.7s ease" }}
                  className="gallery-img" />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.25rem",
                  background: "linear-gradient(to top, rgba(14,11,9,0.7), transparent)",
                }}>
                  <div style={{
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.6rem", letterSpacing: "0.2em",
                    textTransform: "uppercase", color: "rgba(240,237,230,0.85)", fontWeight: 600,
                  }}>Indoor Space</div>
                </div>
              </div>

              {/* Top right — stat block */}
              <div style={{
                gridColumn: "10 / 13", gridRow: "1 / 2",
                background: "var(--charcoal)", position: "relative",
                display: "flex", flexDirection: "column",
                justifyContent: "flex-end", padding: "1.75rem",
              }}>
                <div style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.5rem", fontWeight: 600, color: "var(--gold)", lineHeight: 1,
                }}>4.9★</div>
                <div style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.62rem", letterSpacing: "0.15em",
                  textTransform: "uppercase", color: "rgba(240,237,230,0.55)", marginTop: "6px",
                }}>Average Rating</div>
                <div style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "0.95rem", fontStyle: "italic",
                  color: "rgba(196,164,90,0.5)", marginTop: "1rem",
                }}>200+ ulasan</div>
              </div>

              {/* Bottom middle — cafe outdoor photo */}
              <div style={{
                gridColumn: "6 / 10", gridRow: "2 / 3",
                overflow: "hidden", background: "var(--cream-dark)", position: "relative",
              }} className="gallery-cell">
                <Image src="/cafe-outdoor.png" alt="Manhattan outdoor terrace" fill
                  style={{ objectFit: "cover", objectPosition: "center", transition: "transform 0.7s ease" }}
                  className="gallery-img" />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.25rem",
                  background: "linear-gradient(to top, rgba(14,11,9,0.7), transparent)",
                }}>
                  <div style={{
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.6rem", letterSpacing: "0.2em",
                    textTransform: "uppercase", color: "rgba(240,237,230,0.85)", fontWeight: 600,
                  }}>Outdoor Terrace</div>
                </div>
              </div>

              {/* Bottom right — gold quote */}
              <div style={{
                gridColumn: "10 / 13", gridRow: "2 / 3",
                background: "var(--gold)", display: "flex",
                flexDirection: "column", justifyContent: "center", padding: "1.75rem",
              }}>
                <div style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "1.1rem", fontStyle: "italic",
                  fontWeight: 400, color: "#141210", lineHeight: 1.45,
                }}>
                  &ldquo;A place worth<br />returning to.&rdquo;
                </div>
                <div style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.6rem", letterSpacing: "0.15em",
                  textTransform: "uppercase", color: "rgba(20,18,16,0.55)", marginTop: "1rem",
                }}>— Our Guests</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          PART 2 — Dramatic full-width char-dramatic banner
          ══════════════════════════════════════════ */}
      <ScrollReveal anim="fadeIn">
        <div style={{ position: "relative", height: "clamp(360px, 55vw, 540px)", overflow: "hidden", marginTop: "3rem" }}>
          <Image
            src="/char-dramatic.png"
            alt="Manhattan — The Legend"
            fill
            style={{ objectFit: "cover", objectPosition: "center 20%" }}
          />
          {/* Multi-layer overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(8,6,4,0.92) 0%, rgba(8,6,4,0.55) 45%, rgba(8,6,4,0.15) 100%)",
          }} />
          {/* Subtle purple tint matching image */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, transparent 40%, rgba(80,20,120,0.2) 100%)",
          }} />
          {/* Content overlay */}
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column", justifyContent: "center",
            padding: "0 clamp(1.5rem,5vw,4rem)",
            maxWidth: "1200px", margin: "0 auto", left: 0, right: 0,
          }}>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem", letterSpacing: "0.28em",
              textTransform: "uppercase", color: "var(--gold)", fontWeight: 700,
              marginBottom: "1.25rem",
            }}>The Manhattan Experience</div>
            <h2 style={{
              fontFamily: "var(--font-display), serif",
              fontWeight: 300, fontSize: "clamp(1.8rem, 4vw, 3.4rem)",
              color: "#F0EDE6", lineHeight: 1.1, maxWidth: "480px", marginBottom: "1.5rem",
            }}>
              Di balik setiap cangkir,<br />
              <em style={{ fontStyle: "italic" }}>ada cerita yang menunggu</em>
            </h2>
            <div style={{ width: "40px", height: "1.5px", background: "var(--gold)", marginBottom: "1.5rem" }} />
            <p style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.9rem", color: "rgba(240,237,230,0.7)",
              lineHeight: 1.85, maxWidth: "360px", fontWeight: 300,
            }}>
              Lebih dari sekadar kafe — ini adalah ruang di mana setiap momen
              menjadi kenangan, dan setiap tegukan menjadi ritual yang tak terlupakan.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════
          PART 3 — Testimonials
          ══════════════════════════════════════════ */}
      <div style={{ padding: "5rem 0" }}>
        <div className="container">
          <ScrollReveal anim="fadeUp">
            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem",
            }}>
              <h3 style={{
                fontFamily: "var(--font-display), serif",
                fontWeight: 400, fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                color: "var(--charcoal)", fontStyle: "italic",
              }}>
                What Our Guests Say
              </h3>
              <div style={{ display: "flex", gap: "0.35rem", alignItems: "center" }}>
                {[1,2,3,4,5].map((i) => (
                  <span key={i} style={{ color: "var(--gold)", fontSize: "1rem" }}>★</span>
                ))}
                <span style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.78rem", color: "var(--charcoal-dim)", marginLeft: "0.5rem",
                }}>4.9/5 dari 200+ ulasan</span>
              </div>
            </div>
          </ScrollReveal>

          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px", background: "rgba(28,28,28,0.08)",
          }} className="testimonial-grid">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} anim="fadeUp" delay={i * 100}>
                <div style={{
                  background: "var(--cream-dark)", padding: "2.5rem 2rem",
                  position: "relative", height: "100%",
                  display: "flex", flexDirection: "column",
                }}>
                  {/* Large background quotation mark */}
                  <div style={{
                    position: "absolute", top: "1rem", right: "1.5rem",
                    fontFamily: "var(--font-display), serif", fontSize: "6rem",
                    color: "rgba(196,164,90,0.1)", lineHeight: 1, fontWeight: 300,
                    userSelect: "none",
                  }}>&rdquo;</div>

                  {/* ── Profile: avatar + name + role — shown FIRST ── */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                    <div style={{
                      width: "42px", height: "42px", borderRadius: "50%",
                      background: "var(--gold)", opacity: 0.7, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <span style={{
                        fontFamily: "var(--font-display), serif",
                        fontSize: "1.1rem", fontWeight: 600, color: "#1A1816",
                      }}>{t.name[0]}</span>
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-display), serif",
                        fontSize: "1rem", fontWeight: 500, color: "var(--charcoal)",
                      }}>{t.name}</div>
                      <div style={{
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.68rem", letterSpacing: "0.1em",
                        textTransform: "uppercase", color: "var(--gold-dark)", marginTop: "2px",
                      }}>{t.role}</div>
                    </div>
                  </div>

                  {/* ── Divider ── */}
                  <div style={{ height: "1px", background: "rgba(28,28,28,0.1)", marginBottom: "1.25rem" }} />

                  {/* ── Stars ── */}
                  <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem" }}>
                    {Array.from({ length: t.stars }, (_, j) => (
                      <span key={j} style={{ color: "var(--gold)", fontSize: "0.75rem" }}>★</span>
                    ))}
                  </div>

                  {/* ── Quote ── */}
                  <blockquote style={{
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.9rem", color: "var(--charcoal-mid)",
                    lineHeight: 1.85, fontWeight: 300,
                    fontStyle: "italic", flex: 1,
                  }}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .gallery-cell:hover .gallery-img { transform: scale(1.05); }
        @media (max-width: 860px) {
          .gallery-bento {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: auto !important;
          }
          .gallery-bento > div {
            grid-column: auto !important;
            grid-row: auto !important;
            min-height: 220px;
          }
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .gallery-bento { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
