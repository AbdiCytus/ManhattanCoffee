"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function StorySection() {
  return (
    <section id="story" style={{ background: "var(--cream-light)", position: "relative", overflow: "hidden" }}>

      {/* ══════════════════════════════════════════
          PART 1 — Full-width panoramic image banner
          ══════════════════════════════════════════ */}
      <ScrollReveal anim="fadeIn">
        <div className="story-banner-wrapper" style={{ position: "relative", height: "clamp(320px, 50vw, 520px)", overflow: "hidden" }}>
          <Image
            src="/char-dramatic.png"
            alt="Manhattan Café — bersama tim terbaik"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center 25%" }}
          />
          {/* Dark overlay for readability */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(105deg, rgba(14,11,9,0.92) 0%, rgba(14,11,9,0.7) 60%, rgba(14,11,9,0.4) 100%)",
          }} />
          {/* Text grid container */}
          <div className="story-banner-content" style={{
            position: "absolute", inset: 0,
            padding: "0 clamp(1.5rem,5vw,4rem)",
            maxWidth: "1200px", margin: "0 auto", left: 0, right: 0,
          }}>
            {/* Left Col: Header */}
            <div style={{ flex: "1 1 50%" }}>
              <span style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "0.6rem", letterSpacing: "0.28em",
                textTransform: "uppercase", color: "var(--gold)", fontWeight: 700,
                display: "block", marginBottom: "1rem",
              }}>Our Story</span>
              <h2 style={{
                fontFamily: "var(--font-display), serif",
                fontWeight: 300, fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                color: "#F0EDE6", lineHeight: 1.05,
              }}>
                More Than Just<br />
                <em style={{ fontStyle: "italic", fontWeight: 400 }}>A Cup of Coffee</em>
              </h2>
            </div>
            
            {/* Right Col: Story Description */}
            <div className="story-banner-desc" style={{ flex: "1 1 50%", maxWidth: "560px", textAlign: "right" }}>
              <p style={{
                fontFamily: "var(--font-body), sans-serif",
                color: "rgba(240, 237, 230, 0.85)", fontSize: "0.92rem",
                lineHeight: 1.85, marginBottom: "1rem", fontWeight: 300,
              }}>
                Manhattan Coffee lahir dari keyakinan bahwa setiap orang berhak mendapatkan
                momen jeda yang bermakna. Bukan sekadar kopi — tapi ruang untuk bernapas,
                berfikir, dan hadir sepenuhnya.
              </p>
              <p style={{
                fontFamily: "var(--font-body), sans-serif",
                color: "rgba(240, 237, 230, 0.85)", fontSize: "0.92rem",
                lineHeight: 1.85, fontWeight: 300,
              }}>
                Terinspirasi dari Manhattan Cafe — karakter dengan determinasi dan ketenangan
                yang kuat — kami percaya keunggulan adalah standar, bukan pengecualian.
                Setiap sudut kafe ini dirancang untuk menciptakan kenangan yang tak terlupakan.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <style>{`
        .story-banner-content {
          display: flex;
          align-items: center;
          gap: 4rem;
        }
        @media (max-width: 860px) {
          .story-banner-wrapper {
            height: auto !important;
            min-height: 480px !important;
          }
          .story-banner-content {
            flex-direction: column !important;
            justify-content: center !important;
            align-items: flex-start !important;
            padding: 3rem 1.5rem !important;
          }
          .story-banner-desc {
            margin-top: 1.5rem !important;
            max-width: 100% !important;
            text-align: right !important;
          }
          .story-banner-desc p {
            font-size: 0.78rem !important;
            line-height: 1.6 !important;
          }
        }
      `}</style>
    </section>
  );
}
