"use client";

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

export default function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ background: "var(--cream-dark)", padding: "5rem 0", overflow: "hidden" }}>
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

                {/* ── Profile: avatar + name + role ── */}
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

      <style>{`
        @media (max-width: 860px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
