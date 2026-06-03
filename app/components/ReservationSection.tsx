"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const times = [
  "10:00", "11:00", "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", "20:00", "21:00",
];

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "", guests: "2", notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setDone(true);
  };

  return (
    <section id="reservation" style={{
      background: "var(--warm-white)",
      padding: "var(--section-pad) 0",
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "start",
        }} className="res-grid">
          {/* Left: Info + Character */}
          <ScrollReveal anim="slideLeft">
            <div style={{ position: "sticky", top: "100px" }}>
              <span className="label">Reservasi</span>
              <h2 style={{
                fontFamily: "var(--font-display), serif",
                fontWeight: 300,
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                color: "var(--charcoal)",
                lineHeight: 1.1,
                marginBottom: "1.5rem",
              }}>
                Reserve Your<br />
                <em style={{ fontStyle: "italic" }}>Perfect Evening</em>
              </h2>
              <p style={{
                fontFamily: "var(--font-body), sans-serif",
                color: "var(--charcoal-dim)",
                fontSize: "0.92rem",
                lineHeight: 1.9,
                fontWeight: 300,
                marginBottom: "2.5rem",
                maxWidth: "360px",
              }}>
                Pesan meja Anda dan biarkan kami menyiapkan momen terbaik —
                mulai dari sambutan hangat hingga sajian terakhir.
              </p>

              {/* Contact info */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
                {[
                  { label: "Location", value: "Jl. Manhattan No. 1, Kalimantan Selatan" },
                  { label: "Phone", value: "+62 21 1234 5678" },
                  { label: "Hours", value: "10:00 – 23:00, Buka setiap hari" },
                  { label: "Email", value: "hello@manhattancoffee.id" },
                ].map((c) => (
                  <div key={c.label} style={{ display: "flex", gap: "1.5rem", alignItems: "baseline" }}>
                    <span style={{
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.65rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--gold-dark)",
                      minWidth: "72px",
                      fontWeight: 600,
                    }}>
                      {c.label}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.88rem",
                      color: "var(--charcoal-dim)",
                      fontWeight: 300,
                    }}>
                      {c.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Character image — latte one */}
              <div style={{
                background: "var(--cream-dark)",
                overflow: "hidden",
                maxHeight: "280px",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
              }}>
                <Image
                  src="/char-latte.png"
                  alt="Manhattan Café"
                  width={300}
                  height={280}
                  style={{ objectFit: "contain", objectPosition: "bottom center", width: "100%", height: "280px" }}
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Form */}
          <ScrollReveal anim="slideRight" delay={150}>
            <div>
              {!done ? (
                <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {/* Name + Email */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
                    <div>
                      <label htmlFor="r-name" style={{
                        display: "block",
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--charcoal-mid)",
                        marginBottom: "0.4rem",
                      }}>
                        Name *
                      </label>
                      <input id="r-name" name="name" type="text"
                        value={form.name} onChange={handle} required
                        placeholder="Full Name"
                        className="input" />
                    </div>
                    <div>
                      <label htmlFor="r-email" style={{
                        display: "block",
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--charcoal-mid)",
                        marginBottom: "0.4rem",
                      }}>
                        Email *
                      </label>
                      <input id="r-email" name="email" type="email"
                        value={form.email} onChange={handle} required
                        placeholder="you@email.com"
                        className="input" />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="r-phone" style={{
                      display: "block",
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--charcoal-mid)",
                      marginBottom: "0.4rem",
                    }}>Phone</label>
                    <input id="r-phone" name="phone" type="tel"
                      value={form.phone} onChange={handle}
                      placeholder="+62 8xx xxxx xxxx"
                      className="input" />
                  </div>

                  {/* Date + Time + Guests */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }} className="form-row-3">
                    <div>
                      <label htmlFor="r-date" style={{
                        display: "block",
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--charcoal-mid)",
                        marginBottom: "0.4rem",
                      }}>Date *</label>
                      <input id="r-date" name="date" type="date"
                        value={form.date} onChange={handle} required
                        min={new Date().toISOString().split("T")[0]}
                        className="input"
                        style={{ colorScheme: "light" }} />
                    </div>
                    <div>
                      <label htmlFor="r-time" style={{
                        display: "block",
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--charcoal-mid)",
                        marginBottom: "0.4rem",
                      }}>Time *</label>
                      <select id="r-time" name="time"
                        value={form.time} onChange={handle} required
                        className="input" style={{ cursor: "pointer" }}>
                        <option value="">Select</option>
                        {times.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="r-guests" style={{
                        display: "block",
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--charcoal-mid)",
                        marginBottom: "0.4rem",
                      }}>Guests *</label>
                      <select id="r-guests" name="guests"
                        value={form.guests} onChange={handle}
                        className="input" style={{ cursor: "pointer" }}>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>{n} guest{n > 1 ? "s" : ""}</option>
                        ))}
                        <option value="9+">9+ (Group)</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label htmlFor="r-notes" style={{
                      display: "block",
                      fontFamily: "var(--font-body), sans-serif",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--charcoal-mid)",
                      marginBottom: "0.4rem",
                    }}>Special Request</label>
                    <textarea id="r-notes" name="notes"
                      value={form.notes} onChange={handle}
                      placeholder="Dietary requirements, special occasions, seating preference..."
                      rows={4}
                      className="input"
                      style={{ resize: "none", lineHeight: 1.7 }} />
                  </div>

                  <button type="submit" className="btn btn-dark"
                    disabled={loading}
                    style={{
                      justifyContent: "center",
                      padding: "1rem",
                      fontSize: "0.8rem",
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? "not-allowed" : "pointer",
                      marginTop: "0.5rem",
                    }}>
                    {loading ? "Processing…" : "Confirm Reservation →"}
                  </button>

                  <p style={{
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "0.75rem",
                    color: "var(--charcoal-dim)",
                    textAlign: "center",
                    fontWeight: 300,
                    opacity: 0.7,
                  }}>
                    Kami akan menghubungi Anda dalam 30 menit untuk konfirmasi
                  </p>
                </form>
              ) : (
                /* Success */
                <div style={{
                  textAlign: "center",
                  padding: "3rem 2rem",
                  background: "var(--cream-dark)",
                  animation: "fadeUp 0.6s ease forwards",
                }}>
                  <div style={{
                    fontFamily: "var(--font-display), serif",
                    fontSize: "3.5rem",
                    color: "var(--gold)",
                    marginBottom: "1rem",
                  }}>
                    ✓
                  </div>
                  <h3 style={{
                    fontFamily: "var(--font-display), serif",
                    fontWeight: 500,
                    fontSize: "1.8rem",
                    color: "var(--charcoal)",
                    marginBottom: "0.75rem",
                  }}>
                    Reservation Confirmed
                  </h3>
                  <p style={{
                    fontFamily: "var(--font-body), sans-serif",
                    color: "var(--charcoal-dim)",
                    fontSize: "0.92rem",
                    lineHeight: 1.8,
                    fontWeight: 300,
                    maxWidth: "360px",
                    margin: "0 auto 2rem",
                  }}>
                    Terima kasih, <strong>{form.name}</strong>! Kami akan konfirmasi
                    ke <strong>{form.email}</strong> dalam waktu singkat.
                  </p>
                  <button className="btn btn-outline-dark"
                    onClick={() => { setDone(false); setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2", notes: "" }); }}>
                    Make Another Reservation
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .res-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .form-row  { grid-template-columns: 1fr !important; }
          .form-row-3 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .form-row-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
