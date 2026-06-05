"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

/* helper type */
type MenuItem = {
  name: string;
  sub: string;
  desc: string;
  price: string;
  tag: string;
  image?: string; /* optional — user fills with their own file */
};

/* =============================================
   MENU DATA
   ============================================= */

const coffeeItems = [
  {
    name: "Ristretto",
    sub: "Ultra Short Pull",
    desc: "15ml espresso shot dengan ekstraksi singkat — sangat pekat, intens, dan sedikit manis",
    price: "32,000",
    tag: "Intense",
  },
  {
    name: "Espresso",
    sub: "The Classic",
    desc: "30ml single shot espresso — fondasi dari semua minuman kopi kami",
    price: "32,000",
    tag: "Classic",
  },
  {
    name: "Doppio",
    sub: "Double Shot",
    desc: "60ml double espresso — untuk Anda yang menginginkan lebih banyak kafein dan rasa",
    price: "40,000",
    tag: "Strong",
  },
  {
    name: "Lungo",
    sub: "Long Pull",
    desc: "Espresso yang diekstrak lebih lama — lebih ringan dan memiliki volume lebih besar",
    price: "36,000",
    tag: "Mild",
  },
  {
    name: "Americano",
    sub: "Espresso & Water",
    desc: "Espresso yang diencerkan dengan air panas — bersih, ringan, dan cocok untuk sehari-hari",
    price: "38,000",
    tag: "Light",
  },
  {
    name: "Long Black",
    sub: "Water First",
    desc: "Air panas dituang ke cangkir, lalu espresso ditambahkan — crema terjaga sempurna",
    price: "40,000",
    tag: "Smooth",
  },
  {
    name: "Macchiato",
    sub: "Marked Espresso",
    desc: "Espresso yang 'ditandai' dengan sedikit susu berbusa — seimbang antara kopi dan susu",
    price: "40,000",
    tag: "Balanced",
  },
  {
    name: "Flat White",
    sub: "Velvety Microfoam",
    desc: "Double ristretto dengan microfoam susu yang lembut — favorit para barista",
    price: "45,000",
    tag: "Favorite",
  },
  {
    name: "Cappuccino",
    sub: "Classic Italian",
    desc: "Espresso, susu kukus, dan busa susu tebal dalam porsi seimbang yang ikonik",
    price: "43,000",
    tag: "Classic",
  },
  {
    name: "Caffè Latte",
    sub: "Milk Forward",
    desc: "Espresso dengan banyak susu kukus dan sedikit busa — creamy dan lembut di lidah",
    price: "45,000",
    tag: "Creamy",
  },
  {
    name: "Mocha",
    sub: "Chocolate Bliss",
    desc: "Espresso, dark chocolate premium, dan susu kukus — perpaduan sempurna untuk pencinta cokelat",
    price: "50,000",
    tag: "Indulgent",
  },
];

const snacksItems = [
  {
    name: "Avocado Toast",
    sub: "Signature Brunch",
    desc: "Sourdough panggang, alpukat segar, telur poached, dan flakes garam Himalaya",
    price: "55,000",
    tag: "Popular",
  },
  {
    name: "Club Sandwich",
    sub: "Hearty Classic",
    desc: "Tiga lapis roti putih, ayam panggang, bacon, selada, tomat, dan aioli",
    price: "68,000",
    tag: "Filling",
  },
  {
    name: "Caprese Salad",
    sub: "Italian Fresh",
    desc: "Tomat segar, mozzarella buffalo, basil, dan minyak zaitun extra virgin",
    price: "52,000",
    tag: "Fresh",
  },
  {
    name: "Truffle Fries",
    sub: "Indulgent Bites",
    desc: "Kentang goreng crispy dengan truffle oil, parmesan parut, dan parsley segar",
    price: "48,000",
    tag: "Crispy",
  },
  {
    name: "Bruschetta",
    sub: "Italian Starter",
    desc: "Roti ciabatta panggang dengan tomat cherry, bawang putih, basil, dan balsamik",
    price: "42,000",
    tag: "Light",
  },
  {
    name: "Quiche Lorraine",
    sub: "French Classic",
    desc: "Pastry shortcrust dengan isian krim, telur, bacon, dan keju Gruyère",
    price: "58,000",
    tag: "Savory",
  },
];

const pastriesItems = [
  {
    name: "Butter Croissant",
    sub: "French Flaky",
    desc: "Croissant mentega dengan 72 lapisan — renyah di luar, lembut dan harum di dalam",
    price: "28,000",
    tag: "Buttery",
  },
  {
    name: "Pain au Chocolat",
    sub: "Chocolate Inside",
    desc: "Adonan croissant yang melapisi dua batang dark chocolate Valrhona premium",
    price: "32,000",
    tag: "Indulgent",
  },
  {
    name: "Cinnamon Roll",
    sub: "Warm & Sweet",
    desc: "Roti gulung kayu manis dengan cream cheese frosting yang lumer sempurna",
    price: "35,000",
    tag: "Warm",
  },
  {
    name: "Cheese Tart",
    sub: "Japanese Style",
    desc: "Kulit tart crispy dengan isian cream cheese yang creamy dan sedikit asin",
    price: "30,000",
    tag: "Savory-Sweet",
  },
  {
    name: "Almond Danish",
    sub: "Nordic Pastry",
    desc: "Pastry berlapis dengan frangipane almond, krim custard, dan topping almond flakes",
    price: "36,000",
    tag: "Nutty",
  },
  {
    name: "Matcha Financier",
    sub: "Japanese Green Tea",
    desc: "Kue financier Perancis dengan sentuhan matcha premium Uji — lembab dan aromatik",
    price: "33,000",
    tag: "Earthy",
  },
  {
    name: "Canelé Bordelais",
    sub: "French Specialty",
    desc: "Kue silinder Bordeaux — karamel crispy di luar, lembut dan beraroma vanilla rum di dalam",
    price: "25,000",
    tag: "Caramel",
  },
  {
    name: "Butter Cookie Set",
    sub: "Artisan Baked",
    desc: "Set 6 cookies: vanilla, cokelat, hazelnut, lemon zest, dan matcha — cocok untuk dibawa pulang",
    price: "45,000",
    tag: "Gift-Worthy",
  },
  {
    name: "Basque Cheesecake",
    sub: "Burnt Top",
    desc: "Cheesecake ala San Sebastián — sedikit hangus di atas, creamy dan lumer di dalam",
    price: "55,000",
    tag: "Signature",
  },
];

const nonCoffeeItems = [
  {
    name: "Matcha Latte",
    sub: "Japanese Green Tea",
    desc: "Matcha ceremonial grade Uji dikocok dengan susu oat — hijau, creamy, dan menenangkan",
    price: "48,000",
    tag: "Earthy",
  },
  {
    name: "Taro Latte",
    sub: "Purple Dream",
    desc: "Bubuk taro premium dengan fresh milk — manis, nutty, dan berwarna ungu cantik",
    price: "48,000",
    tag: "Sweet",
  },
  {
    name: "Dark Chocolate",
    sub: "Rich & Velvety",
    desc: "Cokelat Valrhona 70% dilelehkan dengan susu kukus panas — mewah dan menghangatkan",
    price: "50,000",
    tag: "Indulgent",
  },
  {
    name: "Thai Milk Tea",
    sub: "Classic Thai",
    desc: "Teh Ceylon diseduh kuat, dipadukan susu kental manis, dan es batu berlimpah",
    price: "42,000",
    tag: "Classic",
  },
  {
    name: "Blue Pea Tea",
    sub: "Butterfly Pea",
    desc: "Teh bunga telang berwarna biru magis — tambahkan lemon untuk berubah jadi ungu",
    price: "40,000",
    tag: "Magical",
  },
  {
    name: "Lychee Tea",
    sub: "Floral & Fruity",
    desc: "Teh hijau jasmine dipadukan sirup leci segar dan basil seed yang kenyal",
    price: "42,000",
    tag: "Fruity",
  },
  {
    name: "Strawberry Smoothie",
    sub: "Blended Fresh",
    desc: "Stroberi segar, yogurt Greek, madu, dan susu almond — kental, segar, dan bergizi",
    price: "52,000",
    tag: "Fresh",
  },
  {
    name: "Mango Passion",
    sub: "Tropical Blend",
    desc: "Mangga Gedong Gincu, markisa segar, dan soda — minuman tropis yang memanjakan",
    price: "50,000",
    tag: "Tropical",
  },
  {
    name: "Sparkling Lime",
    sub: "Refreshing Soda",
    desc: "Air soda, perasan jeruk nipis segar, mint, dan sedikit gula aren — menyegarkan",
    price: "38,000",
    tag: "Refreshing",
  },
  {
    name: "Honey Chamomile",
    sub: "Herbal Calm",
    desc: "Bunga chamomile kering diseduh slow brew dengan madu asli dan sedikit lemon hangat",
    price: "40,000",
    tag: "Calming",
  },
];

const mainCourseItems = [
  {
    name: "Nasi Goreng Spesial",
    sub: "Indonesian Classic",
    desc: "Nasi goreng arang dengan ayam suwir, telur ceplok, kerupuk, dan acar timun — hidangan khas yang tak lekang",
    price: "65,000",
    tag: "Signature",
  },
  {
    name: "Mie Goreng Jawa",
    sub: "Javanese Style",
    desc: "Mie kuning dengan bumbu kecap manis, udang, kubis, dan tauge — citarasa Jawa yang autentik",
    price: "60,000",
    tag: "Popular",
  },
  {
    name: "Chicken Rice Bowl",
    sub: "Comfort Bowl",
    desc: "Nasi putih pulen, ayam panggang teriyaki, edamame, wortel julienne, dan saus spesial",
    price: "72,000",
    tag: "Filling",
  },
  {
    name: "Beef Rendang Rice",
    sub: "Minang Heritage",
    desc: "Rendang sapi slow-cooked 4 jam dengan rempah asli Minang — disajikan bersama nasi panas dan lalapan",
    price: "85,000",
    tag: "Rich",
  },
  {
    name: "Pasta Aglio e Olio",
    sub: "Italian Classic",
    desc: "Spaghetti al dente dengan bawang putih, cabai merah, extra virgin olive oil, dan parsley segar",
    price: "70,000",
    tag: "Classic",
  },
  {
    name: "Spaghetti Carbonara",
    sub: "Roman Style",
    desc: "Spaghetti dengan saus krim telur, pancetta crispy, keju Pecorino Romano, dan lada hitam berlimpah",
    price: "78,000",
    tag: "Creamy",
  },
  {
    name: "Chicken Steak",
    sub: "Grilled Supreme",
    desc: "Ayam filet 200g dipanggang dengan herb butter, disajikan kentang tumbuk dan salad hijau segar",
    price: "88,000",
    tag: "Hearty",
  },
  {
    name: "Manhattan Burger",
    sub: "House Special",
    desc: "Patty beef wagyu lokal 150g, keju cheddar meleleh, selai bawang karamel, dan aioli truffle",
    price: "95,000",
    tag: "Indulgent",
  },
  {
    name: "Roti Bakar Spesial",
    sub: "Indonesian Toast",
    desc: "Roti tawar tebal panggang, butter mentega, selai cokelat-kacang, meses, dan susu kental manis",
    price: "38,000",
    tag: "Warm",
  },
  {
    name: "Eggs Benedict",
    sub: "Brunch Favorite",
    desc: "English muffin, telur poached sempurna, ham panggang, dan saus hollandaise lemon buatan sendiri",
    price: "78,000",
    tag: "Brunch",
  },
  {
    name: "Fish & Chips",
    sub: "British Style",
    desc: "Ikan dori fillet crispy, kentang goreng tebal, mushy peas, dan tartar sauce homemade",
    price: "80,000",
    tag: "Crispy",
  },
  {
    name: "Nasi Uduk Komplit",
    sub: "Betawi Heritage",
    desc: "Nasi uduk santan harum, ayam goreng rempah, tempe orek, sambal kacang, dan emping melinjo",
    price: "62,000",
    tag: "Local",
  },
];

/* =============================================
   TAG COLORS
   ============================================= */
const tagColor: Record<string, { color: string }> = {
  Intense: { color: "#8B0000" },
  Classic: { color: "#7A5C3A" },
  Strong: { color: "#2A4A4A" },
  Mild: { color: "#6B6B6B" },
  Light: { color: "#6B8E23" },
  Smooth: { color: "#4682B4" },
  Balanced: { color: "#C4A45A" },
  Favorite: { color: "#A08240" },
  Creamy: { color: "#B8860B" },
  Indulgent: { color: "#8B008B" },
  Popular: { color: "#C4A45A" },
  Filling: { color: "#7A5C3A" },
  Fresh: { color: "#6B8E23" },
  Crispy: { color: "#A08240" },
  Savory: { color: "#2A4A4A" },
  Buttery: { color: "#C4A45A" },
  Warm: { color: "#CD853F" },
  "Savory-Sweet": { color: "#8B6914" },
  Nutty: { color: "#8B4513" },
  Earthy: { color: "#556B2F" },
  Caramel: { color: "#D2691E" },
  "Gift-Worthy": { color: "#9370DB" },
  Signature: { color: "#A08240" },
  // Non-coffee
  Sweet: { color: "#E91E8C" },
  Magical: { color: "#673AB7" },
  Fruity: { color: "#E65100" },
  Tropical: { color: "#F57F17" },
  Refreshing: { color: "#0288D1" },
  Calming: { color: "#558B2F" },
  // Main course
  Hearty: { color: "#5D4037" },
  Brunch: { color: "#AD1457" },
  Local: { color: "#2E7D32" },
};

/* =============================================
   MENU CARD
   ============================================= */
function MenuCard({
  item,
  delay = 0,
  defaultImage = "/menu-placeholder.png",
}: {
  item: MenuItem;
  delay?: number;
  defaultImage?: string;
}) {
  const color = tagColor[item.tag]?.color ?? "var(--gold-dark)";
  const imgSrc = item.image ?? defaultImage;

  return (
    <ScrollReveal anim="fadeUp" delay={delay} threshold={0.05}>
      <div
        className="menu-card"
        style={{
          background: "var(--warm-white)",
          padding: "1.5rem",
          transition: "background 0.25s ease",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderBottom: "1px solid rgba(28,28,28,0.07)",
        }}
      >
        {/* Tag */}
        <div style={{
          display: "inline-block",
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color,
          marginBottom: "0.85rem",
          borderBottom: `1px solid ${color}`,
          paddingBottom: "2px",
        }}>
          {item.tag}
        </div>

        {/* Name row: image thumbnail + name/sub */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          marginBottom: "0.75rem",
        }}>
          {/* 1:1 image thumbnail */}
          <div style={{
            position: "relative",
            width: "52px",
            height: "52px",
            flexShrink: 0,
            borderRadius: "8px",
            overflow: "hidden",
            background: "var(--cream-dark)",
          }}>
            <Image
              src={imgSrc}
              alt={item.name}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>

          <div style={{ minWidth: 0 }}>
            <h3 style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "1.2rem",
              fontWeight: 500,
              color: "var(--charcoal)",
              lineHeight: 1.2,
              marginBottom: "0.15rem",
            }}>
              {item.name}
            </h3>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
              fontWeight: 500,
            }}>
              {item.sub}
            </div>
          </div>
        </div>

        <p style={{
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "0.84rem",
          color: "var(--charcoal-dim)",
          lineHeight: 1.75,
          fontWeight: 300,
          flex: 1,
          marginBottom: "1.25rem",
        }}>
          {item.desc}
        </p>

        {/* Price row */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "1rem",
          borderTop: "1px solid rgba(28,28,28,0.07)",
          marginTop: "auto",
        }}>
          <span style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "1.1rem",
            fontWeight: 500,
            color: "var(--charcoal)",
          }}>
            Rp {item.price}
          </span>
          <button
            className="btn btn-outline-dark btn-gold-gradient-hover"
            style={{ padding: "0.35rem 0.9rem", fontSize: "0.65rem" }}
          >
            Order
          </button>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* =============================================
   SECTION HEADER
   ============================================= */
function CategoryHeader({
  emoji,
  label,
  title,
  subtitle,
}: {
  emoji: string;
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <ScrollReveal anim="fadeUp">
      <div style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "1.5rem",
        marginBottom: "0.5rem",
        borderBottom: "1px solid rgba(28,28,28,0.08)",
        paddingBottom: "1rem",
      }}>
        <span style={{ fontSize: "1.8rem", lineHeight: 1 }}>{emoji}</span>
        <div>
          <div style={{
            fontFamily: "var(--font-body), sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--gold-dark)",
            fontWeight: 600,
            marginBottom: "0.2rem",
          }}>
            {label}
          </div>
          <h3 style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
            fontWeight: 400,
            color: "var(--charcoal)",
            lineHeight: 1,
          }}>
            {title}
          </h3>
        </div>
        <div style={{
          flex: 1,
          height: "1px",
          background: "linear-gradient(to right, rgba(28,28,28,0.15), transparent)",
          marginBottom: "4px",
        }} />
        <p style={{
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "0.78rem",
          color: "var(--charcoal-dim)",
          fontWeight: 300,
          maxWidth: "220px",
          textAlign: "right",
          lineHeight: 1.6,
        }}>
          {subtitle}
        </p>
      </div>
    </ScrollReveal>
  );
}

/* =============================================
   CHARACTER BANNER
   ============================================= */
function CharacterBanner({
  src,
  alt,
  quote,
  role,
  headerLabel,
  headerTitle,
  headerSubtitle,
  headerEmoji,
}: {
  src: string;
  alt: string;
  quote: string;
  role: string;
  headerLabel: string;
  headerTitle: string;
  headerSubtitle: string;
  headerEmoji: string;
  side?: "left" | "right";
}) {
  return (
    <ScrollReveal anim="fadeIn" delay={60}>
      {/*
        Layout (mirrors the reference image):
        ┌─────────────────────────────────────────────┐  ← dark bg strip (top row)
        │  [char overflows up]  │ emoji label  Title  │
        │                       │             Subtitle│
        ├───────────────────────┴─────────────────────┤  ← gold box (bottom row)
        │  [char base here]  │  SIGNATURE              │
        │                    │  "quote..."             │
        └─────────────────────────────────────────────┘
      */}
      <div
        className="char-banner-grid"
        style={{
          position: "relative",
          marginBottom: "2rem",
          /* Extra top padding so the overflowing character has room */
          paddingTop: "48px",
          /* Ensure the absolute character overlay never captures pointer events */
          isolation: "isolate",
        }}
      >
        {/* ── Header strip (top row) — transparent background ── */}
        <div
          className="char-banner-header"
          style={{
            background: "transparent",
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
            padding: "1.25rem 2rem 1.25rem 300px",   /* left-pad clears character col */
          }}
        >
          {/* Emoji icon — sized to match title height, vertically centered */}
          <span style={{
            fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
            lineHeight: 1,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
          }}>{headerEmoji}</span>

          <div style={{ minWidth: 0 }}>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
              fontWeight: 600,
              marginBottom: "0.2rem",
            }}>
              {headerLabel}
            </div>
            <h3 style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
              fontWeight: 400,
              color: "var(--charcoal)",
              lineHeight: 1,
            }}>
              {headerTitle}
            </h3>
          </div>

          {/* spacer */}
          <div className="char-banner-spacer" style={{ flex: 1 }} />

          <p className="char-banner-subtitle" style={{
            fontFamily: "var(--font-body), sans-serif",
            fontSize: "0.78rem",
            color: "var(--charcoal-dim)",
            fontWeight: 300,
            maxWidth: "220px",
            textAlign: "right",
            lineHeight: 1.65,
            flexShrink: 0,
          }}>
            {headerSubtitle}
          </p>
        </div>

        {/* ── Signature box (bottom row) — cream-dark bg, adapts to light/dark ── */}
        <div
          className="char-banner-quote"
          style={{
            background: "var(--cream-dark)",
            display: "flex",
            alignItems: "center",
            padding: "2rem 2.5rem 2rem 300px",   /* left-pad clears character col */
            minHeight: "160px",
          }}
        >
          <div>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
              fontWeight: 700,
              marginBottom: "1rem",
            }}>
              {role}
            </div>
            <blockquote style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "var(--charcoal)",
              lineHeight: 1.55,
              maxWidth: "520px",
            }}>
              &ldquo;{quote}&rdquo;
            </blockquote>
          </div>
        </div>

        {/* ── Character image — absolutely positioned, overflows upward ── */}
        {/* pointerEvents: none ensures the overlay never intercepts tab clicks */}
        <div
          className="char-banner-img-wrap"
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "280px",
            height: "420px",
            zIndex: 10,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div style={{
            position: "relative",
            width: "260px",
            height: "100%",
            /* Only keep top/side shadow — no bottom shadow on the character */
            filter: "drop-shadow(0 -8px 24px rgba(0,0,0,0.28)) drop-shadow(-4px 0 12px rgba(0,0,0,0.15)) drop-shadow(4px 0 12px rgba(0,0,0,0.12))",
          }} className="char-banner-img">
            <Image
              src={src}
              alt={alt}
              fill
              style={{
                objectFit: "contain",
                objectPosition: "bottom center",
              }}
            />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* =============================================
   MENU GRID — collapse/expand with gradient fade
   ============================================= */
const DESKTOP_LIMIT = 6;

function MenuGrid({
  items,
  expanded,
  onToggle,
  defaultImage = "/menu-placeholder.png",
}: {
  items: MenuItem[];
  expanded: boolean;
  onToggle: () => void;
  defaultImage?: string;
}) {
  /* We render all items but clamp the visible height based on expanded state.
     Using a CSS class + inline maxHeight lets us animate smoothly.
     Card height ≈ 220px; gap is 1px; we show 2 rows on desktop (3 col), 3 rows on mobile (1 col).
     Limit: desktop >6, mobile >3 items trigger the collapse. */
  const needsCollapse = items.length > DESKTOP_LIMIT;

  return (
    <div style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
      {/* ─ Grid wrapper: clamp height when not expanded ─ */}
      <div
        className={`menu-grid-wrapper${needsCollapse && !expanded ? " menu-grid-fade" : ""}`}
        style={needsCollapse && !expanded ? {
          /* desktop: show 2 rows × ~230px = 460px; mobile: 3 rows × ~230px = 690px */
          maxHeight: "460px",
        } : undefined}
      >
        {/* mobile-specific clamp via inline style override done by CSS class below */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "rgba(28,28,28,0.07)",
          }}
          className="menu-grid-3"
        >
          {items.map((item, i) => (
            <MenuCard
              key={item.name}
              item={item}
              delay={i * 50}
              defaultImage={defaultImage}
            />
          ))}
        </div>
      </div>

      {/* ─ Toggle button — only shown when there are more items than the limit ─ */}
      {needsCollapse && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: expanded ? "1.5rem" : "0", paddingTop: "1rem" }}>
          <button
            onClick={onToggle}
            className={`menu-show-btn${expanded ? " expanded" : ""}`}
            aria-label={expanded ? "Tampilkan lebih sedikit" : "Tampilkan semuanya"}
          >
            {expanded ? "Tampilkan Lebih Sedikit" : "Tampilkan Semuanya"}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M2 4.5L7 9.5L12 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

/* =============================================
   MAIN COMPONENT
   ============================================= */

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<"coffee" | "noncoffee" | "snacks" | "pastries" | "maincourse">("coffee");
  const [showAll, setShowAll] = useState<Record<string, boolean>>({});
  const tabNavRef = useRef<HTMLDivElement>(null);
  const [thumbLeft, setThumbLeft] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(100);

  /* Update scroll thumb position & size whenever the nav scrolls or resizes */
  useEffect(() => {
    const el = tabNavRef.current;
    if (!el) return;
    const update = () => {
      const ratio = el.clientWidth / el.scrollWidth;
      setThumbWidth(ratio * 100);
      const maxScroll = el.scrollWidth - el.clientWidth;
      setThumbLeft(maxScroll > 0 ? (el.scrollLeft / maxScroll) * (100 - ratio * 100) : 0);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const isExpanded = (tab: string) => !!showAll[tab];
  const toggleShowAll = (tab: string) =>
    setShowAll((prev) => ({ ...prev, [tab]: !prev[tab] }));

  const tabs = [
    { id: "coffee", label: "Coffee", count: coffeeItems.length },
    { id: "noncoffee", label: "Non-Coffee", count: nonCoffeeItems.length },
    { id: "snacks", label: "Snacks & Bites", count: snacksItems.length },
    { id: "pastries", label: "Pastries & Cakes", count: pastriesItems.length },
    { id: "maincourse", label: "Main Course", count: mainCourseItems.length },
  ] as const;

  return (
    <section id="menu" style={{
      background: "var(--warm-white)",
      padding: "var(--section-pad) 0",
    }}>
      <div className="container">

        {/* ── Section Header ── */}
        <ScrollReveal anim="fadeUp">
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            alignItems: "flex-end",
            marginBottom: "3rem",
          }} className="menu-header-grid">
            <div>
              <span className="label">Our Menu</span>
              <h2 style={{
                fontFamily: "var(--font-display), serif",
                fontWeight: 300,
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                color: "var(--charcoal)",
                lineHeight: 1.05,
              }}>
                Crafted With<br />
                <em style={{ fontStyle: "italic", fontWeight: 400 }}>Intention</em>
              </h2>
            </div>
            <p style={{
              fontFamily: "var(--font-body), sans-serif",
              color: "var(--charcoal-dim)",
              fontSize: "0.95rem",
              lineHeight: 1.85,
              fontWeight: 300,
              maxWidth: "380px",
            }}>
              Setiap sajian dibuat dengan bahan pilihan dan teknik yang cermat —
              dari biji kopi single-origin hingga pastry buatan tangan setiap pagi.
            </p>
          </div>
        </ScrollReveal>

        {/* ── Tab Navigation ── */}
        <ScrollReveal anim="fadeIn" delay={100}>
          {/* Custom scroll indicator — sits ABOVE the tab text, only shown on mobile */}
          <div
            className="menu-scroll-track-wrap"
            aria-hidden="true"
          >
            <div
              className="menu-scroll-track"
              style={{
                position: "relative",
                height: "3px",
                borderRadius: "99px",
                overflow: "hidden",
                marginBottom: "2px",
              }}
            >
              {/* Track background */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "rgba(28,28,28,0.08)",
                borderRadius: "99px",
              }} />
              {/* Moving thumb */}
              <div
                className="menu-scroll-thumb"
                style={{
                  position: "absolute",
                  top: 0,
                  left: `${thumbLeft}%`,
                  width: `${thumbWidth}%`,
                  height: "100%",
                  borderRadius: "99px",
                  background: "var(--gold-dark)",
                  transition: "left 0.08s ease",
                }}
              />
            </div>
          </div>

          <div
            ref={tabNavRef}
            className="menu-tab-nav"
            style={{
              display: "flex",
              gap: "0",
              borderBottom: "1px solid rgba(28,28,28,0.1)",
              overflowX: "auto",
              maxWidth: "100%",
              width: "100%",
            }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: "none",
                  border: "none",
                  padding: "0.85rem 1.75rem",
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  color: activeTab === tab.id ? "var(--charcoal)" : "var(--charcoal-dim)",
                  borderBottom: activeTab === tab.id
                    ? "2px solid var(--charcoal)"
                    : "2px solid transparent",
                  marginBottom: "-1px",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {tab.label}
                <span style={{
                  fontSize: "0.62rem",
                  background: activeTab === tab.id ? "var(--charcoal)" : "rgba(28,28,28,0.12)",
                  color: activeTab === tab.id ? "var(--cream-light)" : "var(--charcoal-dim)",
                  padding: "1px 6px",
                  borderRadius: "10px",
                  transition: "all 0.2s ease",
                }}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* ── Coffee Tab ── */}
        {activeTab === "coffee" && (
          <div>
            <CharacterBanner
              src="/char-menu-1.png"
              alt="Manhattan barista character"
              quote="Setiap biji kopi punya cerita. Kami hanya membantu Anda mendengarnya."
              role="Barista Signature"
              headerEmoji="☕"
              headerLabel="Espresso Bar"
              headerTitle="Specialty Coffee"
              headerSubtitle="Biji kopi single-origin, dipilih dan diseduh dengan presisi"
            />

            {/* Coffee note */}
            <ScrollReveal anim="fadeUp">
              <div style={{
                background: "var(--cream-dark)",
                padding: "1.25rem 1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                marginBottom: "1.5rem",
              }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0, marginTop: "2px" }}>☛</span>
                <p style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.82rem",
                  color: "var(--charcoal-dim)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}>
                  Semua kopi kami menggunakan biji single-origin yang baru digiling setiap hari.
                  Tersedia pilihan <strong style={{ color: "var(--charcoal)" }}>susu oat, almond, dan soy</strong> tanpa biaya tambahan.
                  Minuman dingin tersedia untuk semua varian (+Rp 5.000).
                </p>
              </div>
            </ScrollReveal>

            {/* Coffee grid */}
            <MenuGrid
              items={coffeeItems}
              expanded={isExpanded("coffee")}
              onToggle={() => toggleShowAll("coffee")}
            />
          </div>
        )}

        {/* ── Snacks Tab ── */}
        {activeTab === "snacks" && (
          <div>
            <CharacterBanner
              src="/char-menu-2.png"
              alt="Manhattan kitchen character"
              quote="Nikmat bukan hanya soal rasa. Ia dimulai dari cara kita merawat setiap bahan."
              role="Kitchen Specialist"
              headerEmoji="🥗"
              headerLabel="Savory Selection"
              headerTitle="Snacks & Bites"
              headerSubtitle="Sajian ringan yang mengenyangkan — cocok untuk menemani kopi Anda"
            />
            <MenuGrid
              items={snacksItems}
              expanded={isExpanded("snacks")}
              onToggle={() => toggleShowAll("snacks")}
              defaultImage="/food-placeholder.png"
            />
          </div>
        )}

        {/* ── Pastries Tab ── */}
        {activeTab === "pastries" && (
          <div>
            <CharacterBanner
              src="/char-menu-2.png"
              alt="Manhattan kitchen character"
              quote="Pastry terbaik lahir dari kesabaran, presisi, dan cinta pada setiap lapisan."
              role="Pâtissier"
              headerEmoji="🥐"
              headerLabel="Pâtisserie"
              headerTitle="Pastries & Cakes"
              headerSubtitle="Dipanggang setiap pagi — dari resep tradisional Eropa dengan bahan terbaik"
            />
            <MenuGrid
              items={pastriesItems}
              expanded={isExpanded("pastries")}
              onToggle={() => toggleShowAll("pastries")}
              defaultImage="/food-placeholder.png"
            />
          </div>
        )}

        {/* ── Non-Coffee Tab ── */}
        {activeTab === "noncoffee" && (
          <div>
            <CharacterBanner
              src="/char-menu-1.png"
              alt="Manhattan beverage character"
              quote="Bukan hanya untuk para pecinta kopi — ada cangkir untuk setiap jiwa."
              role="Beverage Specialist"
              headerEmoji="🍵"
              headerLabel="Beverages"
              headerTitle="Non-Coffee Drinks"
              headerSubtitle="Minuman segar tanpa kafein — untuk semua selera"
            />
            <ScrollReveal anim="fadeUp">
              <div style={{
                background: "var(--cream-dark)",
                padding: "1.25rem 1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                marginBottom: "1.5rem",
              }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0, marginTop: "2px" }}>☛</span>
                <p style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.82rem",
                  color: "var(--charcoal-dim)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}>
                  Semua minuman non-coffee tersedia{" "}
                  <strong style={{ color: "var(--charcoal)" }}>panas atau dingin</strong>.
                  Kami menggunakan bahan segar dan alami — tanpa pewarna buatan.
                </p>
              </div>
            </ScrollReveal>
            <MenuGrid
              items={nonCoffeeItems}
              expanded={isExpanded("noncoffee")}
              onToggle={() => toggleShowAll("noncoffee")}
            />
          </div>
        )}

        {/* ── Main Course Tab ── */}
        {activeTab === "maincourse" && (
          <div>
            <CharacterBanner
              src="/char-menu-2.png"
              alt="Manhattan kitchen character"
              quote="Dari nasi goreng hingga steak — setiap piring adalah karya yang kami banggakan."
              role="Executive Chef"
              headerEmoji="🍽️"
              headerLabel="Main Course"
              headerTitle="Makanan Berat"
              headerSubtitle="Dari masakan lokal autentik hingga sajian internasional bergaya"
            />
            <ScrollReveal anim="fadeUp">
              <div style={{
                background: "var(--cream-dark)",
                padding: "1.25rem 1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                marginBottom: "1.5rem",
              }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0, marginTop: "2px" }}>☛</span>
                <p style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.82rem",
                  color: "var(--charcoal-dim)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}>
                  Semua makanan berat dibuat <strong style={{ color: "var(--charcoal)" }}>fresh to order</strong>.
                  Estimasi waktu penyajian 15–25 menit.
                  Tersedia pilihan <strong style={{ color: "var(--charcoal)" }}>vegetarian &amp; halal</strong> — tanyakan pada staf kami.
                </p>
              </div>
            </ScrollReveal>
            <MenuGrid
              items={mainCourseItems}
              expanded={isExpanded("maincourse")}
              onToggle={() => toggleShowAll("maincourse")}
              defaultImage="/food-placeholder.png"
            />
          </div>
        )}

        {/* ── Bottom CTA ── */}
        <ScrollReveal anim="fadeUp" delay={200}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "3rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(28,28,28,0.08)",
            flexWrap: "wrap",
            gap: "1rem",
          }}>
            <p style={{
              fontFamily: "var(--font-body), sans-serif",
              color: "var(--charcoal-dim)",
              fontSize: "0.85rem",
              fontWeight: 300,
            }}>
              Total {coffeeItems.length + nonCoffeeItems.length + snacksItems.length + pastriesItems.length + mainCourseItems.length} items tersedia
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button
                className="btn btn-outline-dark btn-gold-gradient-hover"
                onClick={() => document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" })}
              >
                Reserve a Table
              </button>
              <button className="btn btn-dark">
                Download Full Menu
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        .menu-card:hover { background: var(--cream-light) !important; }

        /* ── Tab nav: always hide native scrollbar ── */
        .menu-tab-nav {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .menu-tab-nav::-webkit-scrollbar { display: none; }

        /* ── Custom scroll indicator: HIDDEN on desktop ── */
        .menu-scroll-track-wrap { display: none; }

        /* ── Custom scroll indicator: VISIBLE on mobile ── */
        @media (max-width: 640px) {
          .menu-scroll-track-wrap {
            display: block;
            margin-bottom: 4px;
          }
          /* Animated thumb — gold gradient glow matching the Moments title */
          .menu-scroll-thumb {
            background: linear-gradient(
              270deg,
              #C4A45A,
              #E8D48B,
              #F5E6A3,
              #D4B870,
              #A08240,
              #C4A45A
            ) !important;
            background-size: 300% 100% !important;
            animation: goldShimmer 4s ease infinite !important;
            box-shadow: 0 0 8px rgba(196,164,90,0.5);
          }
        }

        /* ── Collapse/expand gradient fade ── */
        .menu-grid-wrapper {
          position: relative;
          transition: max-height 0.5s ease;
          overflow: hidden;
        }
        .menu-grid-fade::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 180px;
          background: linear-gradient(to bottom, transparent, var(--warm-white) 90%);
          pointer-events: none;
          z-index: 2;
        }
        .menu-show-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0 auto;
          padding: 0.7rem 1.8rem;
          background: none;
          border: 1px solid rgba(28,28,28,0.18);
          border-radius: 2rem;
          cursor: pointer;
          font-family: var(--font-body), sans-serif;
          font-size: 0.74rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--charcoal);
          transition: all 0.22s ease;
          position: relative;
          z-index: 3;
        }
        .menu-show-btn:hover {
          background: linear-gradient(
            120deg,
            #C4A45A,
            #E8D48B,
            #F5E6A3,
            #D4B870,
            #A08240,
            #C4A45A
          );
          background-size: 200% auto;
          color: #1A1816;
          border-color: #C4A45A;
          animation: goldShimmer 3s linear infinite;
          transform: translateY(-1px);
          box-shadow: 0 4px 15px rgba(196, 164, 90, 0.3);
        }
        .menu-show-btn svg {
          transition: transform 0.3s ease;
        }
        .menu-show-btn.expanded svg {
          transform: rotate(180deg);
        }

        /* ── CharacterBanner: tablet ── */
        @media (max-width: 900px) {
          .menu-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
          .menu-header-grid { grid-template-columns: 1fr !important; }

          .char-banner-grid { padding-top: 60px !important; }
          .char-banner-header,
          .char-banner-quote { padding-left: 220px !important; }
          .char-banner-img-wrap { width: 210px !important; height: 340px !important; }
          .char-banner-img-wrap .char-banner-img { width: 190px !important; }
        }

        /* ── CharacterBanner: mobile ── */
        @media (max-width: 640px) {
          .menu-grid-3 { grid-template-columns: 1fr !important; }

          /* Banner layout for mobile: character on left overlapping header box */
          .char-banner-grid {
            padding-top: 40px !important;
            display: block !important;
            min-height: 140px !important;
            margin-top: 2rem !important; /* space between course tabs and character layout */
            margin-bottom: 1.5rem !important; /* tight with the menu list below */
          }

          /* Hide the signature quote box entirely */
          .char-banner-quote { display: none !important; }

          /* Header box becomes the main visible box */
          .char-banner-header {
            background: var(--cream-dark) !important;
            padding: 1.5rem 1rem 1.5rem 140px !important;
            border-radius: 4px;
            min-height: 120px !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: flex-start !important;
            gap: 1rem !important;
          }

          /* Resize character for mobile */
          .char-banner-img-wrap {
            position: absolute !important;
            left: -20px !important;
            bottom: 0 !important;
            width: 170px !important;
            height: 220px !important;
            justify-content: flex-end !important;
            align-items: flex-end !important;
            z-index: 10 !important;
          }
          .char-banner-img-wrap .char-banner-img {
            width: 170px !important;
          }

          /* Hide spacer and subtitle to keep it clean */
          .char-banner-spacer,
          .char-banner-subtitle { display: none !important; }

          /* Tab navigation: touch-friendly */
          .menu-tab-nav { -webkit-overflow-scrolling: touch !important; }

          /* Gradient fade uses page background */
          .menu-grid-fade::after {
            background: linear-gradient(to bottom, transparent, var(--warm-white) 90%) !important;
          }

          /* On mobile, show only 3 items (1 col × 3 rows ≈ 690px) when collapsed */
          .menu-grid-wrapper:not([style*="maxHeight"]) {
            max-height: none;
          }
          /* Override the desktop 460px limit with mobile 3-item height */
          .menu-grid-fade {
            max-height: 690px !important;
          }
        }
      `}</style>
    </section>
  );
}
