"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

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
  Intense:       { color: "#8B0000" },
  Classic:       { color: "#7A5C3A" },
  Strong:        { color: "#2A4A4A" },
  Mild:          { color: "#6B6B6B" },
  Light:         { color: "#6B8E23" },
  Smooth:        { color: "#4682B4" },
  Balanced:      { color: "#C4A45A" },
  Favorite:      { color: "#A08240" },
  Creamy:        { color: "#B8860B" },
  Indulgent:     { color: "#8B008B" },
  Popular:       { color: "#C4A45A" },
  Filling:       { color: "#7A5C3A" },
  Fresh:         { color: "#6B8E23" },
  Crispy:        { color: "#A08240" },
  Savory:        { color: "#2A4A4A" },
  Buttery:       { color: "#C4A45A" },
  Warm:          { color: "#CD853F" },
  "Savory-Sweet":{ color: "#8B6914" },
  Nutty:         { color: "#8B4513" },
  Earthy:        { color: "#556B2F" },
  Caramel:       { color: "#D2691E" },
  "Gift-Worthy": { color: "#9370DB" },
  Signature:     { color: "#A08240" },
  // Non-coffee
  Sweet:         { color: "#E91E8C" },
  Magical:       { color: "#673AB7" },
  Fruity:        { color: "#E65100" },
  Tropical:      { color: "#F57F17" },
  Refreshing:    { color: "#0288D1" },
  Calming:       { color: "#558B2F" },
  // Main course
  Hearty:        { color: "#5D4037" },
  Brunch:        { color: "#AD1457" },
  Local:         { color: "#2E7D32" },
};

/* =============================================
   MENU CARD
   ============================================= */
function MenuCard({
  item,
  delay = 0,
}: {
  item: typeof coffeeItems[0];
  delay?: number;
}) {
  const color = tagColor[item.tag]?.color ?? "var(--gold-dark)";

  return (
    <ScrollReveal anim="fadeUp" delay={delay} threshold={0.05}>
      <div
        className="menu-card"
        style={{
          background: "var(--warm-white)",
          padding: "1.75rem",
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

        {/* Name */}
        <h3 style={{
          fontFamily: "var(--font-display), serif",
          fontSize: "1.35rem",
          fontWeight: 500,
          color: "var(--charcoal)",
          lineHeight: 1.2,
          marginBottom: "0.2rem",
        }}>
          {item.name}
        </h3>
        <div style={{
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "0.68rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--gold-dark)",
          marginBottom: "0.85rem",
          fontWeight: 500,
        }}>
          {item.sub}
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
            className="btn btn-outline-dark"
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
  side = "right",
}: {
  src: string;
  alt: string;
  quote: string;
  role: string;
  side?: "left" | "right";
}) {
  const isRight = side === "right";
  return (
    <ScrollReveal anim="fadeIn" delay={60}>
      {/* Wrapper reserves space above for the character overflow */}
      <div style={{
        position: "relative",
        paddingTop: "200px",   // character protrudes 200px above the panel
        marginBottom: "2rem",
        zIndex: 2,
      }}>

        {/* ── Cream-dark background panel ── */}
        <div style={{
          background: "var(--cream-dark)",
          minHeight: "220px",
          display: "flex",
          alignItems: "center",
          paddingTop: "2.5rem",
          paddingBottom: "2.5rem",
          paddingLeft: isRight ? "3rem" : "280px",
          paddingRight: isRight ? "280px" : "3rem",
        }}>
          <div>
            <div style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--gold-dark)",
              fontWeight: 700,
              marginBottom: "1rem",
            }}>
              {role}
            </div>
            <blockquote style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "var(--charcoal)",
              lineHeight: 1.45,
              maxWidth: "460px",
            }}>
              &ldquo;{quote}&rdquo;
            </blockquote>
            <div style={{
              width: "36px",
              height: "1.5px",
              background: "var(--gold)",
              marginTop: "1.5rem",
            }} />
          </div>
        </div>

        {/* ── Character — absolutely positioned, breaking through top ── */}
        <div style={{
          position: "absolute",
          [isRight ? "right" : "left"]: "2rem",
          top: 0,                    // starts from very top of the padded wrapper
          width: "260px",
          height: "420px",           // panel is 220px, so 200px sticks above
          pointerEvents: "none",
          zIndex: 10,
          filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.18))",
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
    </ScrollReveal>
  );
}

/* =============================================
   MAIN COMPONENT
   ============================================= */
export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<"coffee" | "noncoffee" | "snacks" | "pastries" | "maincourse">("coffee");

  const tabs = [
    { id: "coffee",    label: "Coffee",           count: coffeeItems.length },
    { id: "noncoffee", label: "Non-Coffee",         count: nonCoffeeItems.length },
    { id: "snacks",    label: "Snacks & Bites",    count: snacksItems.length },
    { id: "pastries",  label: "Pastries & Cakes",  count: pastriesItems.length },
    { id: "maincourse",label: "Main Course",        count: mainCourseItems.length },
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
          <div style={{
            display: "flex",
            gap: "0",
            marginBottom: "3rem",
            borderBottom: "1px solid rgba(28,28,28,0.1)",
            overflowX: "auto",
          }}>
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
            <CategoryHeader
              emoji="☕"
              label="Espresso Bar"
              title="Specialty Coffee"
              subtitle="Biji kopi single-origin, dipilih dan diseduh dengan presisi"
            />

            <CharacterBanner
              src="/char-coffee.png"
              alt="Manhattan barista character"
              quote="Setiap biji kopi punya cerita. Kami hanya membantu Anda mendengarnya."
              role="Barista Signature"
              side="right"
            />

            {/* Coffee grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "rgba(28,28,28,0.07)",
              marginTop: "1.5rem",
              marginBottom: "1.5rem",
            }} className="menu-grid-3">
              {coffeeItems.map((item, i) => (
                <MenuCard key={item.name} item={item} delay={i * 50} />
              ))}
            </div>

            {/* Coffee note */}
            <ScrollReveal anim="fadeUp">
              <div style={{
                background: "var(--cream-dark)",
                padding: "1.25rem 1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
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
          </div>
        )}

        {/* ── Snacks Tab ── */}
        {activeTab === "snacks" && (
          <div>
            <CategoryHeader
              emoji="🥗"
              label="Savory Selection"
              title="Snacks & Bites"
              subtitle="Sajian ringan yang mengenyangkan — cocok untuk menemani kopi Anda"
            />

            <CharacterBanner
              src="/char-stand.png"
              alt="Manhattan kitchen character"
              quote="Nikmat bukan hanya soal rasa. Ia dimulai dari cara kita merawat setiap bahan."
              role="Kitchen Specialist"
              side="left"
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "rgba(28,28,28,0.07)",
              marginTop: "1.5rem",
            }} className="menu-grid-3">
              {snacksItems.map((item, i) => (
                <MenuCard key={item.name} item={item} delay={i * 60} />
              ))}
            </div>
          </div>
        )}

        {/* ── Pastries Tab ── */}
        {activeTab === "pastries" && (
          <div>
            <CategoryHeader
              emoji="🥐"
              label="Pâtisserie"
              title="Pastries & Cakes"
              subtitle="Dipanggang setiap pagi — dari resep tradisional Eropa dengan bahan terbaik"
            />

            <CharacterBanner
              src="/char-stand.png"
              alt="Manhattan kitchen character"
              quote="Pastry terbaik lahir dari kesabaran, presisi, dan cinta pada setiap lapisan."
              role="Pâtissier"
              side="right"
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "rgba(28,28,28,0.07)",
              marginTop: "1.5rem",
            }} className="menu-grid-3">
              {pastriesItems.map((item, i) => (
                <MenuCard key={item.name} item={item} delay={i * 55} />
              ))}
            </div>
          </div>
        )}

        {/* ── Non-Coffee Tab ── */}
        {activeTab === "noncoffee" && (
          <div>
            <CategoryHeader
              emoji="🍵"
              label="Beverages"
              title="Non-Coffee Drinks"
              subtitle="Minuman segar tanpa kafein — untuk semua selera"
            />
            <CharacterBanner
              src="/char-coffee.png"
              alt="Manhattan beverage character"
              quote="Bukan hanya untuk para pecinta kopi — ada cangkir untuk setiap jiwa."
              role="Beverage Specialist"
              side="left"
            />
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "rgba(28,28,28,0.07)",
              marginTop: "1.5rem",
            }} className="menu-grid-3">
              {nonCoffeeItems.map((item, i) => (
                <MenuCard key={item.name} item={item} delay={i * 50} />
              ))}
            </div>
            <ScrollReveal anim="fadeUp">
              <div style={{
                background: "var(--cream-dark)",
                padding: "1.25rem 1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                marginTop: "1.5rem",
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
          </div>
        )}

        {/* ── Main Course Tab ── */}
        {activeTab === "maincourse" && (
          <div>
            <CategoryHeader
              emoji="🍽️"
              label="Main Course"
              title="Makanan Berat"
              subtitle="Dari masakan lokal autentik hingga sajian internasional bergaya"
            />
            <CharacterBanner
              src="/char-stand.png"
              alt="Manhattan kitchen character"
              quote="Dari nasi goreng hingga steak — setiap piring adalah karya yang kami banggakan."
              role="Executive Chef"
              side="right"
            />
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "rgba(28,28,28,0.07)",
              marginTop: "1.5rem",
            }} className="menu-grid-3">
              {mainCourseItems.map((item, i) => (
                <MenuCard key={item.name} item={item} delay={i * 50} />
              ))}
            </div>
            <ScrollReveal anim="fadeUp">
              <div style={{
                background: "var(--cream-dark)",
                padding: "1.25rem 1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                marginTop: "1.5rem",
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
                className="btn btn-outline-dark"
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
        @media (max-width: 900px) {
          .menu-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
          .menu-header-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .menu-grid-3 { grid-template-columns: 1fr !important; }
          .char-banner { grid-template-columns: 1fr !important; }
          .char-banner-img { width: 120px !important; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
