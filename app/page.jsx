"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const MENU_DATA = [
  {
    id: 1,
    category: "ayam",
    name: "Ayam Penyet Original",
    price: 25000,
    rating: 4.9,
    reviews: 1240,
    desc: "Ayam kampung crispy empuk dengan sambal bawang legendaris sejak 1995",
    badge: "Best Seller",
    spicy: true,
    emoji: "🍗",
    color: "#E8650A",
    calories: 420,
    heat: 2,
  },
  {
    id: 2,
    category: "ayam",
    name: "Ayam Geprek Super Pedas",
    price: 28000,
    rating: 4.8,
    reviews: 980,
    desc: "Level kepedasan ekstrem, tantangan untuk jiwa pemberani!",
    badge: "Pedas 🔥🔥🔥",
    spicy: true,
    emoji: "🔥",
    color: "#C0392B",
    calories: 390,
    heat: 5,
  },
  {
    id: 3,
    category: "ayam",
    name: "Ayam Penyet Keju Mozarella",
    price: 32000,
    rating: 4.7,
    reviews: 654,
    desc: "Crispy ayam bertemu lelehan keju mozarella premium yang menggoda",
    badge: "New ✨",
    spicy: false,
    emoji: "🧀",
    color: "#F39C12",
    calories: 510,
    heat: 0,
  },
  {
    id: 4,
    category: "paket",
    name: "Paket Hemat Keluarga",
    price: 95000,
    rating: 4.9,
    reviews: 432,
    desc: "4 ayam penyet + 4 nasi + 4 es teh + sambal ekstra berlimpah",
    badge: "Hemat 20%",
    spicy: false,
    emoji: "👨‍👩‍👧‍👦",
    color: "#27AE60",
    calories: 1680,
    heat: 1,
  },
  {
    id: 5,
    category: "paket",
    name: "Paket Duo Pedas",
    price: 52000,
    rating: 4.8,
    reviews: 321,
    desc: "2 ayam geprek + 2 nasi + 2 es jeruk + sambal level 5",
    badge: "Best Deal",
    spicy: true,
    emoji: "💑",
    color: "#8E44AD",
    calories: 840,
    heat: 4,
  },
  {
    id: 6,
    category: "minuman",
    name: "Es Teh Gula Aren Buk Indah",
    price: 8000,
    rating: 4.7,
    reviews: 2100,
    desc: "Teh pilihan dengan gula aren alami, segar dan menyejukkan jiwa",
    badge: null,
    spicy: false,
    emoji: "🍵",
    color: "#795548",
    calories: 80,
    heat: 0,
  },
  {
    id: 7,
    category: "minuman",
    name: "Jus Jeruk Peras Segar",
    price: 12000,
    rating: 4.8,
    reviews: 876,
    desc: "Jeruk peras murni tanpa pengawet, vitamin C alami berlimpah",
    badge: "Segar",
    spicy: false,
    emoji: "🍊",
    color: "#E67E22",
    calories: 110,
    heat: 0,
  },
  {
    id: 8,
    category: "sambal",
    name: "Sambal Bawang Legendaris",
    price: 5000,
    rating: 5.0,
    reviews: 3200,
    desc: "Resep rahasia turun temurun sejak 1995, pedas nampol bikin nagih!",
    badge: "Legendaris",
    spicy: true,
    emoji: "🌶️",
    color: "#C0392B",
    calories: 30,
    heat: 3,
  },
  {
    id: 9,
    category: "sambal",
    name: "Sambal Mangga Muda Segar",
    price: 7000,
    rating: 4.6,
    reviews: 543,
    desc: "Asam segar mangga muda berpadu cabai rawit, kombinasi sempurna",
    badge: "Seasonal",
    spicy: true,
    emoji: "🥭",
    color: "#F1C40F",
    calories: 45,
    heat: 2,
  },
  {
    id: 10,
    category: "dessert",
    name: "Es Campur Spesial Buk Indah",
    price: 15000,
    rating: 4.7,
    reviews: 765,
    desc: "Cendol, cincau, kelapa muda, dan sirup rose dalam balutan es serut",
    badge: "Favorit",
    spicy: false,
    emoji: "🍧",
    color: "#E91E63",
    calories: 220,
    heat: 0,
  },
  {
    id: 11,
    category: "dessert",
    name: "Pisang Goreng Crispy",
    price: 12000,
    rating: 4.8,
    reviews: 432,
    desc: "Pisang kepok crispy dengan topping coklat premium dan keju leleh",
    badge: "Crispy",
    spicy: false,
    emoji: "🍌",
    color: "#FF9800",
    calories: 310,
    heat: 0,
  },
  {
    id: 12,
    category: "ayam",
    name: "Ayam Penyet Bakar Madu",
    price: 30000,
    rating: 4.6,
    reviews: 234,
    desc: "Ayam bakar olesan madu asli dan rempah pilihan, manis gurih sempurna",
    badge: "Premium",
    spicy: false,
    emoji: "🍯",
    color: "#FF6F00",
    calories: 380,
    heat: 1,
  },
];

const TESTIMONIALS = [
  {
    name: "Sari Dewi",
    role: "Food Blogger Medan",
    rating: 5,
    text: "Sudah coba 50+ resto ayam penyet di Medan — Buk Indah tetap juara! Sambalnya bikin nagih dan ayamnya selalu crispy sempurna. Wajib coba!",
    avatar: "SD",
    verified: true,
  },
  {
    name: "Budi Santoso",
    role: "Pelanggan Setia 5 Tahun",
    rating: 5,
    text: "Setiap minggu pasti mampir! Porsi jumbo, harga bersahabat, rasa konsisten. Keluarga saya sudah jatuh cinta sejak pertama kali makan di sini.",
    avatar: "BS",
    verified: true,
  },
  {
    name: "Rina Marlina",
    role: "Ibu Rumah Tangga",
    rating: 5,
    text: "Delivery cepat, makanan masih panas dan fresh. Packaging rapi anti tumpah. Buk Indah adalah solusi makan siang terbaik untuk keluarga!",
    avatar: "RM",
    verified: true,
  },
  {
    name: "Ahmad Fauzi",
    role: "Mahasiswa USU",
    rating: 5,
    text: "Paket hemat keluarganya worth it banget buat kantong mahasiswa! Berempat kenyang bayar segitu. Sambal bawangnya the best se-Medan!",
    avatar: "AF",
    verified: true,
  },
  {
    name: "Yuni Pratiwi",
    role: "Karyawan Bank",
    rating: 5,
    text: "Lunch favorit seluruh kantor! Selalu pesan 10 porsi tiap hari Jumat. Selalu tepat waktu dan rasa tidak pernah mengecewakan. Love it!",
    avatar: "YP",
    verified: true,
  },
];

const CATEGORIES = [
  { id: "all", label: "Semua Menu", emoji: "🍽️" },
  { id: "ayam", label: "Ayam Penyet", emoji: "🍗" },
  { id: "paket", label: "Paket Hemat", emoji: "🎁" },
  { id: "minuman", label: "Minuman", emoji: "🥤" },
  { id: "sambal", label: "Sambal", emoji: "🌶️" },
  { id: "dessert", label: "Dessert", emoji: "🍧" },
];

const SPIN_PRIZES = [
  { label: "Diskon 30%", code: "SPIN30", color: "#E8650A", prob: 0.15 },
  { label: "Sambal Gratis", code: "SAMBAL", color: "#C0392B", prob: 0.25 },
  { label: "Es Teh Gratis", code: "ESTEH", color: "#27AE60", prob: 0.2 },
  { label: "Diskon 10%", code: "SPIN10", color: "#8E44AD", prob: 0.2 },
  { label: "Poin 2x", code: "POIN2X", color: "#F39C12", prob: 0.15 },
  { label: "Coba Lagi", code: "", color: "#95A5A6", prob: 0.05 },
];

const fmt = (n) => new Intl.NumberFormat("id-ID").format(n);

// ─── HOOKS ────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useCountdown(target) {
  const calc = () => {
    const now = new Date();
    const [h, m] = target.split(":").map(Number);
    const end = new Date();
    end.setHours(h, m, 0, 0);
    const diff = Math.max(0, end - now);
    return {
      h: Math.floor(diff / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

// ─── PARTICLES ───────────────────────────────────────────────────────────────

function Particles() {
  const emojis = ["🌶️", "🍗", "🔥", "⭐", "✨", "💫"];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${8 + ((i * 7.8) % 92)}%`,
            top: `${10 + ((i * 13.7) % 80)}%`,
            fontSize: `${14 + (i % 3) * 8}px`,
            opacity: 0.12 + (i % 4) * 0.04,
            animation: `floatP ${5 + (i % 4)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
            filter: "blur(0.5px)",
          }}
        >
          {emojis[i % emojis.length]}
        </div>
      ))}
    </div>
  );
}

// ─── SPIN WHEEL ───────────────────────────────────────────────────────────────

function SpinWheel({ onWin, onClose }) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState(null);
  const [hasSpun, setHasSpun] = useState(false);
  const canvasRef = useRef(null);
  const sliceAngle = (2 * Math.PI) / SPIN_PRIZES.length;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = 150,
      cy = 150,
      r = 140;
    ctx.clearRect(0, 0, 300, 300);
    SPIN_PRIZES.forEach((p, i) => {
      const start = i * sliceAngle - Math.PI / 2;
      const end = start + sliceAngle;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px Nunito, sans-serif";
      ctx.fillText(p.label, r - 10, 5);
      ctx.restore();
    });
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = "#E8650A";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#E8650A";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SPIN", cx, cy);
  }, []);

  const spin = () => {
    if (spinning || hasSpun) return;
    setSpinning(true);
    const r = Math.random();
    let cum = 0,
      prizeIdx = 0;
    for (let i = 0; i < SPIN_PRIZES.length; i++) {
      cum += SPIN_PRIZES[i].prob;
      if (r < cum) {
        prizeIdx = i;
        break;
      }
    }
    const targetAngle =
      360 * 8 +
      (360 -
        (prizeIdx * (360 / SPIN_PRIZES.length) + 360 / SPIN_PRIZES.length / 2));
    const newRot = rotation + targetAngle;
    setRotation(newRot);
    setTimeout(() => {
      setSpinning(false);
      setHasSpun(true);
      setPrize(SPIN_PRIZES[prizeIdx]);
      if (SPIN_PRIZES[prizeIdx].code) onWin(SPIN_PRIZES[prizeIdx]);
    }, 4500);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 3000,
        background: "rgba(0,0,0,0.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 28,
          padding: 36,
          maxWidth: 380,
          width: "100%",
          textAlign: "center",
          boxShadow: "0 32px 96px rgba(232,101,10,0.3)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            fontSize: 22,
            cursor: "pointer",
            color: "#888",
          }}
        >
          ✕
        </button>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 26,
            fontWeight: 700,
            color: "#2C1810",
            marginBottom: 4,
          }}
        >
          🎰 Spin & Menang!
        </div>
        <div style={{ fontSize: 13, color: "#999", marginBottom: 24 }}>
          Putar roda untuk dapatkan hadiah spesial
        </div>

        <div
          style={{
            position: "relative",
            display: "inline-block",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -16,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 28,
              zIndex: 2,
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
            }}
          >
            ▼
          </div>
          <canvas
            ref={canvasRef}
            width={300}
            height={300}
            style={{
              borderRadius: "50%",
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? "transform 4.5s cubic-bezier(0.17,0.67,0.12,0.99)"
                : "none",
              boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
              cursor: hasSpun ? "not-allowed" : "pointer",
              display: "block",
            }}
            onClick={spin}
          />
        </div>

        {prize ? (
          <div
            style={{
              background: prize.code ? "#EAF7F0" : "#f5f5f5",
              borderRadius: 16,
              padding: 20,
              border: `2px solid ${prize.code ? "#27AE60" : "#ddd"}`,
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>
              {prize.code ? "🎉" : "😅"}
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 18,
                color: prize.code ? "#27AE60" : "#888",
              }}
            >
              {prize.label}
            </div>
            {prize.code && (
              <div style={{ marginTop: 8, fontSize: 13, color: "#555" }}>
                Kode:{" "}
                <strong style={{ color: "#E8650A", letterSpacing: 2 }}>
                  {prize.code}
                </strong>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={spin}
            disabled={spinning || hasSpun}
            style={{
              padding: "14px 40px",
              background: spinning
                ? "#ccc"
                : "linear-gradient(135deg,#E8650A,#C0392B)",
              color: "#fff",
              border: "none",
              borderRadius: 50,
              fontSize: 16,
              fontWeight: 800,
              cursor: spinning || hasSpun ? "not-allowed" : "pointer",
              boxShadow: "0 8px 24px rgba(232,101,10,0.4)",
            }}
          >
            {spinning ? "Berputar... 🌀" : "PUTAR SEKARANG!"}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── AI RECOMMENDATION ────────────────────────────────────────────────────────

function AIRecommend({ onAdd, onClose }) {
  const [step, setStep] = useState("quiz");
  const [answers, setAnswers] = useState({});
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiText, setAiText] = useState("");

  const questions = [
    {
      key: "mood",
      q: "Suasana hatimu sekarang?",
      opts: [
        "😊 Happy & Lapar",
        "😤 Butuh Semangat",
        "😴 Santai Aja",
        "🤩 Mau Perayaan",
      ],
    },
    {
      key: "heat",
      q: "Seberapa kuat tahan pedas?",
      opts: [
        "🧊 Tidak Pedas",
        "🌶️ Sedikit Pedas",
        "🔥 Pedas Mantap",
        "💥 Level Dewa",
      ],
    },
    {
      key: "budget",
      q: "Budget makan siang?",
      opts: ["<Rp20rb", "Rp20-40rb", "Rp40-70rb", ">Rp70rb"],
    },
  ];

  const currentQ = questions[Object.keys(answers).length];

  const answer = (val) => {
    const newAns = { ...answers, [currentQ.key]: val };
    setAnswers(newAns);
    if (Object.keys(newAns).length === questions.length) {
      generateRecs(newAns);
    }
  };

  const generateRecs = async (ans) => {
    setStep("loading");
    setLoading(true);

    const heatMap = {
      "🧊 Tidak Pedas": 0,
      "🌶️ Sedikit Pedas": 1,
      "🔥 Pedas Mantap": 3,
      "💥 Level Dewa": 5,
    };
    const budgetMap = {
      "<Rp20rb": 20000,
      "Rp20-40rb": 40000,
      "Rp40-70rb": 70000,
      ">Rp70rb": 999999,
    };
    const userHeat = heatMap[ans.heat] || 2;
    const userBudget = budgetMap[ans.budget] || 50000;

    const scored = MENU_DATA.filter((m) => m.price <= userBudget)
      .map((m) => {
        let score = m.rating * 10;
        const heatDiff = Math.abs(m.heat - userHeat);
        score -= heatDiff * 8;
        if (ans.mood.includes("Perayaan") && m.category === "paket")
          score += 20;
        if (ans.mood.includes("Santai") && m.heat <= 1) score += 10;
        if (ans.mood.includes("Semangat") && m.spicy) score += 15;
        return { ...m, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    setRecs(scored);

    try {
      const prompt = `Kamu adalah asisten restoran "Ayam Penyet Buk Indah" yang ramah dan antusias. 
Pelanggan ini memilih: Mood="${ans.mood}", Pedas="${ans.heat}", Budget="${ans.budget}".
Rekomendasikan 3 menu ini dengan gaya yang warm, personal, dan menggiurkan dalam 3 kalimat singkat saja. 
Menu yang direkomendasikan: ${scored.map((m) => m.name).join(", ")}.
Gunakan bahasa Indonesia yang casual, dengan 1-2 emoji makanan. Jangan lebih dari 80 kata.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 150,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data?.content?.[0]?.text || "";
      setAiText(text);
    } catch (e) {
      setAiText(
        `Berdasarkan preferensimu, ${scored[0]?.name} adalah pilihan terbaik hari ini! 🍗 Dijamin puas dan nagih!`,
      );
    }

    setLoading(false);
    setStep("result");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 3000,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 28,
          width: "100%",
          maxWidth: 460,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 32px 96px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            padding: "28px 28px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#2C1810",
            }}
          >
            🤖 AI Menu Advisor
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 20,
              cursor: "pointer",
              color: "#888",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          {step === "quiz" && currentQ && (
            <div>
              <div
                style={{
                  fontSize: 14,
                  color: "#E8650A",
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                Pertanyaan {Object.keys(answers).length + 1} dari{" "}
                {questions.length}
              </div>
              <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                {questions.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 4,
                      borderRadius: 4,
                      background:
                        i < Object.keys(answers).length
                          ? "#E8650A"
                          : i === Object.keys(answers).length
                            ? "#F39C12"
                            : "#f0e8e0",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#2C1810",
                  marginBottom: 20,
                }}
              >
                {currentQ.q}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {currentQ.opts.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => answer(opt)}
                    style={{
                      padding: "14px 20px",
                      border: "2px solid #f0e8e0",
                      borderRadius: 14,
                      background: "#FFF8F0",
                      cursor: "pointer",
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#2C1810",
                      textAlign: "left",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = "#E8650A";
                      e.target.style.background = "#FFF3EB";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = "#f0e8e0";
                      e.target.style.background = "#FFF8F0";
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "loading" && (
            <div style={{ textAlign: "center", padding: "48px 0" }}>
              <div
                style={{
                  fontSize: 64,
                  marginBottom: 20,
                  animation: "spin 1s linear infinite",
                  display: "inline-block",
                }}
              >
                🤖
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#2C1810",
                  marginBottom: 8,
                }}
              >
                AI sedang menganalisis preferensimu...
              </div>
              <div style={{ fontSize: 13, color: "#999" }}>
                Memilih menu terbaik khusus untukmu ✨
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 6,
                  marginTop: 20,
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#E8650A",
                      animation: `bounce 1s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {step === "result" && (
            <div>
              {aiText && (
                <div
                  style={{
                    background: "linear-gradient(135deg,#FFF3EB,#FFF8F0)",
                    borderRadius: 16,
                    padding: 20,
                    marginBottom: 20,
                    border: "1px solid #F0E0D0",
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#E8650A",
                      letterSpacing: 1,
                      marginBottom: 8,
                    }}
                  >
                    🤖 REKOMENDASI AI UNTUK KAMU
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "#555",
                      lineHeight: 1.7,
                      fontStyle: "italic",
                    }}
                  >
                    "{aiText}"
                  </div>
                </div>
              )}
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {recs.map((item, i) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "14px 16px",
                      background: i === 0 ? "#FFF3EB" : "#FAFAFA",
                      borderRadius: 16,
                      border: `2px solid ${i === 0 ? "#E8650A" : "#f0e8e0"}`,
                    }}
                  >
                    {i === 0 && (
                      <div
                        style={{
                          position: "absolute",
                          marginTop: -40,
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#E8650A",
                        }}
                      >
                        ⭐ TOP PICK
                      </div>
                    )}
                    <div style={{ fontSize: 42, flexShrink: 0 }}>
                      {item.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#2C1810",
                        }}
                      >
                        {item.name}
                      </div>
                      <div
                        style={{ fontSize: 12, color: "#888", marginTop: 2 }}
                      >
                        {item.desc.slice(0, 50)}...
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 800,
                          color: "#E8650A",
                          marginTop: 4,
                        }}
                      >
                        Rp {fmt(item.price)}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onAdd(item);
                        onClose();
                      }}
                      style={{
                        padding: "10px 16px",
                        background: "linear-gradient(135deg,#E8650A,#C0392B)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 12,
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}
                    >
                      + Pesan
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  setStep("quiz");
                  setAnswers({});
                  setAiText("");
                  setRecs([]);
                }}
                style={{
                  marginTop: 16,
                  width: "100%",
                  padding: 12,
                  background: "#f5f0eb",
                  color: "#555",
                  border: "none",
                  borderRadius: 12,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                🔄 Ulangi Quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── LOYALTY CARD ─────────────────────────────────────────────────────────────

function LoyaltyCard({ points, orders }) {
  const level =
    points >= 5000 ? "🏆 Gold" : points >= 2000 ? "💎 Silver" : "⭐ Bronze";
  const nextLevel = points >= 5000 ? null : points >= 2000 ? 5000 : 2000;
  const progress = nextLevel ? Math.min(100, (points / nextLevel) * 100) : 100;

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg,#2C1810 0%,#E8650A 60%,#F39C12 100%)",
        borderRadius: 24,
        padding: 28,
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 16px 48px rgba(232,101,10,0.4)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -30,
          left: -10,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 24,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: 2,
              opacity: 0.8,
              marginBottom: 4,
            }}
          >
            BUK INDAH LOYALTY
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Member Card
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 22, marginBottom: 2 }}>{level}</div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>{orders} pesanan</div>
        </div>
      </div>
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13,
            marginBottom: 8,
          }}
        >
          <span style={{ opacity: 0.9 }}>Total Poin</span>
          {nextLevel && (
            <span style={{ opacity: 0.8 }}>
              {points}/{nextLevel} → level berikut
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          {points.toLocaleString()}
        </div>
        <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>
          ≈ Rp {fmt(points * 10)} cashback tersedia
        </div>
      </div>
      {nextLevel && (
        <div>
          <div
            style={{
              height: 6,
              background: "rgba(255,255,255,0.2)",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "#fff",
                borderRadius: 3,
                transition: "width 1s ease",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TOAST ────────────────────────────────────────────────────────────────────

function Toast({ msg, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [msg]);
  const colors = {
    success: "#27AE60",
    error: "#E74C3C",
    info: "#3498DB",
    promo: "#E8650A",
  };
  const icons = { success: "✅", error: "❌", info: "ℹ️", promo: "🎉" };
  return (
    <div
      style={{
        position: "fixed",
        bottom: 90,
        left: "50%",
        transform: "translateX(-50%)",
        background: colors[type] || "#1a1a1a",
        color: "#fff",
        padding: "14px 28px",
        borderRadius: 50,
        fontSize: 14,
        fontWeight: 700,
        zIndex: 9999,
        boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        animation: "slideUp 0.35s cubic-bezier(0.23,1,0.32,1)",
        whiteSpace: "nowrap",
        maxWidth: "90vw",
      }}
    >
      {icons[type]} {msg}
    </div>
  );
}

// ─── CART SIDEBAR ─────────────────────────────────────────────────────────────

function CartSidebar({
  cart,
  setCart,
  onClose,
  onCheckout,
  points,
  setPoints,
}) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [discountLabel, setDiscountLabel] = useState("");
  const [note, setNote] = useState("");
  const [usePoints, setUsePoints] = useState(false);

  const CODES = {
    SIANG30: 0.3,
    GRATIS: 0,
    SAMBAL: 0.1,
    SPIN30: 0.3,
    SPIN10: 0.1,
    ESTEH: 0,
    POIN2X: 0,
  };

  const applyVoucher = () => {
    const code = voucher.toUpperCase();
    if (CODES[code] !== undefined) {
      setDiscount(CODES[code]);
      setDiscountLabel(code);
    }
  };

  const update = (id, delta) =>
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i,
        )
        .filter((i) => i.qty > 0),
    );
  const pointsDiscount = usePoints ? Math.min(points * 10, total * 0.2) : 0;
  const finalTotal = Math.max(0, total * (1 - discount) - pointsDiscount);
  const ongkir = finalTotal >= 50000 ? 0 : 10000;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex" }}>
      <div
        style={{
          flex: 1,
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(4px)",
        }}
        onClick={onClose}
      />
      <div
        style={{
          width: Math.min(420, window.innerWidth),
          background: "#fff",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-16px 0 64px rgba(0,0,0,0.2)",
          animation: "slideInRight 0.35s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        <div
          style={{
            padding: "22px 24px 16px",
            borderBottom: "1px solid #f0e8e0",
            background: "linear-gradient(135deg,#FFF8F0,#FFF3EB)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#3D1C02",
              }}
            >
              🛒 Keranjang
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#E8650A",
                fontWeight: 600,
                marginTop: 2,
              }}
            >
              {cart.reduce((s, i) => s + i.qty, 0)} item · Rp {fmt(total)}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#f5ede6",
              border: "none",
              borderRadius: 10,
              width: 36,
              height: 36,
              cursor: "pointer",
              fontSize: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div
              style={{ textAlign: "center", padding: "60px 0", color: "#ddd" }}
            >
              <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
              <div style={{ fontSize: 15, color: "#bbb" }}>
                Keranjang masih kosong
              </div>
              <div style={{ fontSize: 13, color: "#ddd", marginTop: 4 }}>
                Yuk tambah menu favoritmu!
              </div>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 0",
                  borderBottom: "1px solid #FAF5F0",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: `linear-gradient(135deg,${item.color}20,${item.color}40)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    flexShrink: 0,
                  }}
                >
                  {item.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#2C1810",
                      lineHeight: 1.3,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#E8650A",
                      fontWeight: 700,
                      marginTop: 2,
                    }}
                  >
                    Rp {fmt(item.price)}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    flexShrink: 0,
                  }}
                >
                  <button
                    onClick={() => update(item.id, -1)}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: "2px solid #E8650A",
                      background: "#fff",
                      color: "#E8650A",
                      cursor: "pointer",
                      fontSize: 18,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      fontWeight: 800,
                      minWidth: 22,
                      textAlign: "center",
                      fontSize: 15,
                    }}
                  >
                    {item.qty}
                  </span>
                  <button
                    onClick={() => update(item.id, 1)}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: "#E8650A",
                      border: "none",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: 18,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div
              style={{ padding: "12px 24px", borderTop: "1px solid #f0e8e0" }}
            >
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                <input
                  value={voucher}
                  onChange={(e) => setVoucher(e.target.value)}
                  placeholder="Kode voucher / promo..."
                  style={{
                    flex: 1,
                    padding: "11px 14px",
                    border: "1.5px solid #f0e8e0",
                    borderRadius: 12,
                    fontSize: 13,
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  onClick={applyVoucher}
                  style={{
                    padding: "11px 16px",
                    background: "#E8650A",
                    color: "#fff",
                    border: "none",
                    borderRadius: 12,
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  Pakai
                </button>
              </div>
              {discountLabel && (
                <div
                  style={{
                    fontSize: 12,
                    color: "#27AE60",
                    fontWeight: 700,
                    marginBottom: 8,
                  }}
                >
                  ✅ Voucher {discountLabel} aktif!
                </div>
              )}
              {points >= 100 && (
                <div
                  onClick={() => setUsePoints(!usePoints)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    background: usePoints ? "#EAF7F0" : "#FFF8F0",
                    borderRadius: 12,
                    cursor: "pointer",
                    border: `1.5px solid ${usePoints ? "#27AE60" : "#f0e8e0"}`,
                  }}
                >
                  <div
                    style={{ fontSize: 13, fontWeight: 600, color: "#2C1810" }}
                  >
                    💰 Pakai {points.toLocaleString()} Poin (−Rp{" "}
                    {fmt(Math.min(points * 10, total * 0.2))})
                  </div>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: usePoints ? "#27AE60" : "#ddd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 12,
                    }}
                  >
                    ✓
                  </div>
                </div>
              )}
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Catatan pesanan... (misal: sambal extra, tidak pakai bawang)"
                rows={2}
                style={{
                  marginTop: 10,
                  width: "100%",
                  padding: "10px 14px",
                  border: "1.5px solid #f0e8e0",
                  borderRadius: 12,
                  fontSize: 13,
                  outline: "none",
                  resize: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div
              style={{
                padding: "16px 24px",
                borderTop: "1px solid #f0e8e0",
                background: "#FFF8F0",
              }}
            >
              {[
                ["Subtotal", `Rp ${fmt(total)}`],
                discount > 0 && [
                  "Diskon Voucher",
                  `−Rp ${fmt(total * discount)}`,
                ],
                usePoints && ["Poin Dipakai", `−Rp ${fmt(pointsDiscount)}`],
                ["Ongkir", ongkir === 0 ? "GRATIS 🎉" : `Rp ${fmt(ongkir)}`],
              ]
                .filter(Boolean)
                .map(([l, v]) => (
                  <div
                    key={l}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 13,
                      marginBottom: 7,
                      color:
                        l.includes("Diskon") || l.includes("Poin")
                          ? "#27AE60"
                          : l === "Ongkir" && ongkir === 0
                            ? "#27AE60"
                            : "#666",
                    }}
                  >
                    <span>{l}</span>
                    <span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 17,
                  fontWeight: 800,
                  color: "#2C1810",
                  marginBottom: 16,
                  paddingTop: 10,
                  borderTop: "1px solid #f0e8e0",
                }}
              >
                <span>Total Bayar</span>
                <span style={{ color: "#E8650A" }}>
                  Rp {fmt(finalTotal + ongkir)}
                </span>
              </div>
              <button
                onClick={() => onCheckout(finalTotal + ongkir)}
                style={{
                  width: "100%",
                  padding: "15px",
                  background: "linear-gradient(135deg,#E8650A,#C0392B)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 16,
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: "pointer",
                  letterSpacing: 0.5,
                  boxShadow: "0 8px 24px rgba(232,101,10,0.35)",
                }}
              >
                Checkout Sekarang →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── CHECKOUT ────────────────────────────────────────────────────────────────

function CheckoutModal({ cart, total, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    method: "delivery",
    payment: "qris",
  });
  const payments = [
    { id: "qris", label: "QRIS", emoji: "📱" },
    { id: "dana", label: "DANA", emoji: "💙" },
    { id: "ovo", label: "OVO", emoji: "💜" },
    { id: "gopay", label: "GoPay", emoji: "💚" },
    { id: "transfer", label: "Bank Transfer", emoji: "🏦" },
    { id: "cod", label: "COD", emoji: "💵" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 28,
          width: "100%",
          maxWidth: 500,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 32px 96px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            padding: "24px 28px 16px",
            background: "linear-gradient(135deg,#FFF8F0,#FFF3EB)",
            borderBottom: "1px solid #f0e8e0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            borderRadius: "28px 28px 0 0",
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 20,
              fontWeight: 700,
              color: "#3D1C02",
            }}
          >
            {
              ["", "📦 Data Pengiriman", "💳 Metode Bayar", "✅ Konfirmasi"][
                step
              ]
            }
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 20,
              cursor: "pointer",
              color: "#888",
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ display: "flex", padding: "16px 28px 0", gap: 8 }}>
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              style={{
                flex: 1,
                height: 5,
                borderRadius: 5,
                background: s <= step ? "#E8650A" : "#f0e8e0",
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
        <div style={{ padding: "20px 28px 32px" }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Nama Lengkap", "name", "text", "Nama kamu..."],
                ["Nomor HP", "phone", "tel", "08xxxxxxxxxx"],
              ].map(([l, k, t, ph]) => (
                <div key={k}>
                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#666",
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    {l}
                  </label>
                  <input
                    type={t}
                    value={form[k]}
                    onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                    placeholder={ph}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      border: "1.5px solid #f0e8e0",
                      borderRadius: 14,
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              ))}
              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#666",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Metode Penerimaan
                </label>
                <div style={{ display: "flex", gap: 10 }}>
                  {[
                    ["delivery", "🛵 Delivery"],
                    ["pickup", "🏪 Ambil Sendiri"],
                  ].map(([v, l]) => (
                    <button
                      key={v}
                      onClick={() => setForm({ ...form, method: v })}
                      style={{
                        flex: 1,
                        padding: "13px 8px",
                        border: `2px solid ${form.method === v ? "#E8650A" : "#f0e8e0"}`,
                        borderRadius: 14,
                        background: form.method === v ? "#FFF3EB" : "#fff",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                        color: form.method === v ? "#E8650A" : "#666",
                      }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              {form.method === "delivery" && (
                <div>
                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#666",
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    Alamat Lengkap
                  </label>
                  <textarea
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="Jl. Contoh No. 123, Kecamatan, Kota..."
                    rows={3}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      border: "1.5px solid #f0e8e0",
                      borderRadius: 14,
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      resize: "none",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              )}
              <button
                onClick={() => setStep(2)}
                style={{
                  width: "100%",
                  padding: 15,
                  background: "linear-gradient(135deg,#E8650A,#C0392B)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 16,
                  fontSize: 15,
                  fontWeight: 800,
                  cursor: "pointer",
                  marginTop: 4,
                }}
              >
                Pilih Pembayaran →
              </button>
            </div>
          )}
          {step === 2 && (
            <div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                {payments.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setForm({ ...form, payment: p.id })}
                    style={{
                      padding: "16px 10px",
                      border: `2px solid ${form.payment === p.id ? "#E8650A" : "#f0e8e0"}`,
                      borderRadius: 16,
                      background: form.payment === p.id ? "#FFF3EB" : "#fff",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ fontSize: 30, marginBottom: 4 }}>
                      {p.emoji}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: form.payment === p.id ? "#E8650A" : "#555",
                      }}
                    >
                      {p.label}
                    </div>
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => setStep(1)}
                  style={{
                    flex: 1,
                    padding: 14,
                    background: "#f5f0eb",
                    color: "#555",
                    border: "none",
                    borderRadius: 14,
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  ← Kembali
                </button>
                <button
                  onClick={() => setStep(3)}
                  style={{
                    flex: 2,
                    padding: 14,
                    background: "linear-gradient(135deg,#E8650A,#C0392B)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 14,
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Konfirmasi →
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <div
                style={{
                  background: "#FFF8F0",
                  borderRadius: 18,
                  padding: 20,
                  marginBottom: 20,
                  border: "1px solid #f0e8e0",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    color: "#2C1810",
                    marginBottom: 12,
                    fontSize: 15,
                  }}
                >
                  📋 Ringkasan Pesanan
                </div>
                {cart.map((i) => (
                  <div
                    key={i.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 13,
                      color: "#555",
                      marginBottom: 6,
                    }}
                  >
                    <span>
                      {i.emoji} {i.name} ×{i.qty}
                    </span>
                    <span style={{ fontWeight: 600 }}>
                      Rp {fmt(i.price * i.qty)}
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    borderTop: "1px solid #f0e8e0",
                    marginTop: 12,
                    paddingTop: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#E8650A",
                  }}
                >
                  <span>Total</span>
                  <span>Rp {fmt(total)}</span>
                </div>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#666",
                  lineHeight: 1.8,
                  marginBottom: 20,
                  background: "#FAFAFA",
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <div>
                  👤 {form.name || "—"} · 📱 {form.phone || "—"}
                </div>
                {form.method === "delivery" && (
                  <div>📍 {form.address || "—"}</div>
                )}
                <div>
                  💳 {payments.find((p) => p.id === form.payment)?.label}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => setStep(2)}
                  style={{
                    flex: 1,
                    padding: 14,
                    background: "#f5f0eb",
                    color: "#555",
                    border: "none",
                    borderRadius: 14,
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  ← Kembali
                </button>
                <button
                  onClick={onSuccess}
                  style={{
                    flex: 2,
                    padding: 14,
                    background: "linear-gradient(135deg,#27AE60,#1E8449)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 14,
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  ✅ Bayar Sekarang
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ORDER TRACKER ────────────────────────────────────────────────────────────

function OrderTracker({ onClose }) {
  const [step, setStep] = useState(0);
  const orderId = "BKI-" + Math.floor(Math.random() * 90000 + 10000);
  useEffect(() => {
    const t = setInterval(() => setStep((p) => (p < 4 ? p + 1 : p)), 2500);
    return () => clearInterval(t);
  }, []);
  const steps = [
    {
      label: "Pesanan Diterima",
      desc: "Pesananmu sedang kami terima",
      icon: "📋",
      color: "#3498DB",
    },
    {
      label: "Sedang Diproses",
      desc: "Pesananmu sedang kami siapkan",
      icon: "👨‍🍳",
      color: "#F39C12",
    },
    {
      label: "Lagi Dimasak",
      desc: "Ayam sedang digoreng crispy",
      icon: "🔥",
      color: "#C0392B",
    },
    {
      label: "Sedang Diantar",
      desc: "Driver sudah dalam perjalanan",
      icon: "🛵",
      color: "#8E44AD",
    },
    {
      label: "Pesanan Tiba!",
      desc: "Selamat menikmati hidangannya",
      icon: "✅",
      color: "#27AE60",
    },
  ];
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 28,
          width: "100%",
          maxWidth: 420,
          padding: 36,
          boxShadow: "0 32px 96px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 24,
              fontWeight: 700,
              color: "#2C1810",
            }}
          >
            🛵 Lacak Pesanan
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#E8650A",
              fontWeight: 700,
              marginTop: 4,
            }}
          >
            #{orderId}
          </div>
        </div>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 16,
              marginBottom: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: i <= step ? s.color : "#f0e8e0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  transition: "all 0.6s cubic-bezier(0.34,1.56,0.64,1)",
                  boxShadow: i === step ? `0 6px 20px ${s.color}60` : "none",
                  transform: i === step ? "scale(1.1)" : "scale(1)",
                }}
              >
                {i <= step ? (
                  s.icon
                ) : (
                  <span style={{ fontSize: 14, color: "#ccc" }}>●</span>
                )}
              </div>
              {i < 4 && (
                <div
                  style={{
                    width: 3,
                    height: 32,
                    background: i < step ? s.color : "#f0e8e0",
                    transition: "background 0.6s ease",
                    borderRadius: 2,
                    marginTop: 2,
                  }}
                />
              )}
            </div>
            <div style={{ paddingTop: 12, paddingBottom: i < 4 ? 16 : 0 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: i <= step ? "#2C1810" : "#ccc",
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: i === step ? s.color : i < step ? "#27AE60" : "#ddd",
                  marginTop: 2,
                  fontWeight: 600,
                }}
              >
                {i === step ? "● " + s.desc : i < step ? "✓ Selesai" : "—"}
              </div>
            </div>
          </div>
        ))}
        {step === 4 && (
          <div
            style={{
              marginTop: 16,
              background: "#EAF7F0",
              borderRadius: 16,
              padding: 20,
              textAlign: "center",
              border: "2px solid #27AE60",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
            <div style={{ fontWeight: 800, color: "#27AE60", fontSize: 17 }}>
              Makanan Sudah Tiba!
            </div>
            <div style={{ fontSize: 13, color: "#555", marginTop: 6 }}>
              Selamat menikmati Ayam Penyet Buk Indah yang lezat!
            </div>
            <div
              style={{
                fontSize: 13,
                color: "#E8650A",
                fontWeight: 700,
                marginTop: 8,
              }}
            >
              +250 poin loyalty ditambahkan! ⭐
            </div>
          </div>
        )}
        <button
          onClick={onClose}
          style={{
            marginTop: 24,
            width: "100%",
            padding: 14,
            background: "linear-gradient(135deg,#E8650A,#C0392B)",
            color: "#fff",
            border: "none",
            borderRadius: 16,
            fontSize: 15,
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          Tutup
        </button>
      </div>
    </div>
  );
}

// ─── MENU CARD ────────────────────────────────────────────────────────────────

function MenuCard({ item, onAdd, inCart }) {
  const [ref, visible] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: hovered
          ? "0 20px 60px rgba(232,101,10,0.2)"
          : "0 4px 20px rgba(0,0,0,0.07)",
        transform: visible
          ? hovered
            ? "translateY(-8px) scale(1.02)"
            : "translateY(0)"
          : "translateY(36px)",
        opacity: visible ? 1 : 0,
        transition: "all 0.55s cubic-bezier(0.23,1,0.32,1)",
        border: `1.5px solid ${hovered ? "#E8650A30" : "#f5ede6"}`,
      }}
    >
      <div
        style={{
          height: 170,
          background: `linear-gradient(135deg,${item.color}15,${item.color}35)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 70% 30%,${item.color}20,transparent 60%)`,
          }}
        />
        <span
          style={{
            fontSize: 88,
            filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.15))",
            transform: hovered
              ? "scale(1.15) rotate(-8deg)"
              : "scale(1) rotate(0deg)",
            transition: "transform 0.45s cubic-bezier(0.34,1.56,0.64,1)",
            display: "block",
          }}
        >
          {item.emoji}
        </span>
        {item.badge && (
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: item.badge.includes("New")
                ? "#8E44AD"
                : item.badge.includes("Best")
                  ? "#E8650A"
                  : item.badge.includes("Hemat")
                    ? "#27AE60"
                    : "#C0392B",
              color: "#fff",
              fontSize: 10,
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 20,
              letterSpacing: 0.5,
              textTransform: "uppercase",
            }}
          >
            {item.badge}
          </div>
        )}
        {item.spicy && (
          <div
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              fontSize: 18,
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
            }}
          >
            🌶️
          </div>
        )}
        {item.heat > 0 && (
          <div
            style={{
              position: "absolute",
              bottom: 10,
              right: 10,
              display: "flex",
              gap: 2,
            }}
          >
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background:
                    i < item.heat ? "#E8650A" : "rgba(255,255,255,0.4)",
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: "16px 18px" }}>
        <div
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: "#2C1810",
            marginBottom: 5,
            lineHeight: 1.3,
          }}
        >
          {item.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            marginBottom: 8,
          }}
        >
          <span style={{ color: "#F39C12", fontSize: 13 }}>
            {"★".repeat(Math.round(item.rating))}
            {"☆".repeat(5 - Math.round(item.rating))}
          </span>
          <span style={{ color: "#E8650A", fontWeight: 700, fontSize: 12 }}>
            {item.rating}
          </span>
          <span style={{ color: "#bbb", fontSize: 11 }}>
            ({item.reviews.toLocaleString()})
          </span>
        </div>
        <div
          style={{
            fontSize: 12,
            color: "#999",
            marginBottom: 14,
            lineHeight: 1.5,
          }}
        >
          {item.desc}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: "#E8650A" }}>
              Rp {fmt(item.price)}
            </div>
            <div style={{ fontSize: 10, color: "#bbb" }}>
              {item.calories} kal
            </div>
          </div>
          <button
            onClick={() => onAdd(item)}
            style={{
              padding: "10px 18px",
              background: inCart
                ? "linear-gradient(135deg,#27AE60,#1E8449)"
                : "linear-gradient(135deg,#E8650A,#C0392B)",
              color: "#fff",
              border: "none",
              borderRadius: 50,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.25s",
              boxShadow: inCart
                ? "0 4px 16px rgba(39,174,96,0.35)"
                : "0 4px 16px rgba(232,101,10,0.35)",
            }}
          >
            {inCart ? "✓ Ditambah" : "+ Tambah"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SECTION HELPERS ──────────────────────────────────────────────────────────

function Section({ children, id, style = {} }) {
  return (
    <section id={id} style={{ padding: "80px 24px", ...style }}>
      {children}
    </section>
  );
}

function SectionTitle({ tag, title, sub, light }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        textAlign: "center",
        marginBottom: 52,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: "all 0.65s ease",
      }}
    >
      {tag && (
        <div
          style={{
            display: "inline-block",
            background: light
              ? "rgba(255,255,255,0.15)"
              : "linear-gradient(135deg,#E8650A20,#C0392B20)",
            color: light ? "#fff" : "#E8650A",
            padding: "7px 20px",
            borderRadius: 50,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 1.5,
            marginBottom: 16,
            border: light
              ? "1px solid rgba(255,255,255,0.3)"
              : "1px solid #E8650A30",
            textTransform: "uppercase",
          }}
        >
          {tag}
        </div>
      )}
      <h2
        style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: "clamp(30px,5vw,48px)",
          fontWeight: 700,
          color: light ? "#fff" : "#2C1810",
          margin: "0 0 16px",
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>
      {sub && (
        <p
          style={{
            fontSize: 16,
            color: light ? "rgba(255,255,255,0.75)" : "#999",
            maxWidth: 520,
            margin: "0 auto",
            lineHeight: 1.75,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutTotal, setCheckoutTotal] = useState(0);
  const [showTracker, setShowTracker] = useState(false);
  const [showSpin, setShowSpin] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [mobileNav, setMobileNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [testiIdx, setTestiIdx] = useState(0);
  const [points, setPoints] = useState(750);
  const [orders, setOrders] = useState(12);
  const [showLoyalty, setShowLoyalty] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const countdown = useCountdown("20:00");

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 150);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const id = setInterval(
      () => setTestiIdx((p) => (p + 1) % TESTIMONIALS.length),
      4500,
    );
    return () => clearInterval(id);
  }, []);

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === item.id);
      return ex
        ? prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...item, qty: 1 }];
    });
    showToast(
      `${item.emoji} ${item.name} ditambahkan ke keranjang!`,
      "success",
    );
  }, []);

  const showToast = (msg, type = "success") =>
    setToast({ msg, type, key: Date.now() });

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const dm = darkMode;
  const bg = dm ? "#140a03" : "#FFF8F0";
  const cardBg = dm ? "#2C1810" : "#fff";
  const textMain = dm ? "#F5E6D3" : "#2C1810";

  const filteredMenu = MENU_DATA.filter((item) => {
    const matchCat =
      activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileNav(false);
  };

  const navLinks = [
    ["home", "🏠 Home"],
    ["menu", "🍽️ Menu"],
    ["promo", "🎁 Promo"],
    ["testimoni", "⭐ Testimoni"],
    ["kontak", "📍 Kontak"],
  ];

  return (
    <div
      style={{
        fontFamily: "'Nunito','Segoe UI',sans-serif",
        background: bg,
        color: textMain,
        minHeight: "100vh",
        transition: "background 0.4s,color 0.4s",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Nunito:wght@400;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:#f5ede6}
        ::-webkit-scrollbar-thumb{background:linear-gradient(#E8650A,#C0392B);border-radius:3px}
        @keyframes slideUp{from{transform:translate(-50%,24px);opacity:0}to{transform:translate(-50%,0);opacity:1}}
        @keyframes slideInRight{from{transform:translateX(105%)}to{transform:translateX(0)}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        @keyframes floatP{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-20px) rotate(10deg)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes bounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
        @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(232,101,10,0.4)}50%{box-shadow:0 0 40px rgba(232,101,10,0.8)}}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .nav-link{cursor:pointer;padding:9px 15px;border-radius:12px;transition:all 0.2s;font-size:14px;font-weight:700}
        .nav-link:hover{background:rgba(232,101,10,0.12);color:#E8650A}
        input,textarea,select,button{font-family:inherit}
      `}</style>

      {/* ANNOUNCEMENT BAR */}
      <div
        style={{
          background:
            "linear-gradient(90deg,#C0392B,#E8650A,#F39C12,#E8650A,#C0392B)",
          padding: "10px 0",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            animation: "marquee 18s linear infinite",
            width: "max-content",
            whiteSpace: "nowrap",
          }}
        >
          {[...Array(4)].map((_, idx) => (
            <span
              key={idx}
              style={{
                color: "#fff",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 0.5,
                paddingRight: 80,
              }}
            >
              🔥 Flash Sale Siang: Diskon 30%! &nbsp;·&nbsp; 🛵 Gratis Ongkir
              Min. Rp50rb! &nbsp;·&nbsp; ⭐ 10.000+ Pelanggan Puas!
              &nbsp;·&nbsp; 🎁 Spin Wheel Hadiah Menarik!
            </span>
          ))}
        </div>
      </div>

      {/* NAVBAR */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: scrolled
            ? dm
              ? "rgba(20,10,3,0.97)"
              : "rgba(255,248,240,0.97)"
            : dm
              ? "rgba(20,10,3,0.5)"
              : "rgba(255,248,240,0.6)",
          backdropFilter: "blur(16px)",
          borderBottom: scrolled
            ? `1px solid ${dm ? "#3D1C02" : "#f0e8e0"}`
            : "none",
          transition: "all 0.4s ease",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            height: 66,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            onClick={() => scrollTo("home")}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: "linear-gradient(135deg,#E8650A,#C0392B)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                boxShadow: "0 4px 16px rgba(232,101,10,0.45)",
                animation: "glow 3s ease-in-out infinite",
              }}
            >
              🍗
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 17,
                  fontWeight: 900,
                  color: "#E8650A",
                  lineHeight: 1,
                }}
              >
                Buk Indah
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: "#999",
                  letterSpacing: 2,
                  fontWeight: 700,
                }}
              >
                AYAM PENYET LEGENDARIS
              </div>
            </div>
          </div>

          <div
            style={{ display: "flex", alignItems: "center", gap: 2 }}
            className="desktop-nav"
          >
            {navLinks.map(([id, label]) => (
              <span
                key={id}
                className="nav-link"
                onClick={() => scrollTo(id)}
                style={{ color: textMain }}
              >
                {label}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={() => setShowSpin(true)}
              style={{
                padding: "8px 14px",
                background: "linear-gradient(135deg,#F39C12,#E67E22)",
                color: "#fff",
                border: "none",
                borderRadius: 12,
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: 5,
                whiteSpace: "nowrap",
              }}
            >
              🎰 Spin
            </button>
            <button
              onClick={() => setShowAI(true)}
              style={{
                padding: "8px 14px",
                background: "linear-gradient(135deg,#8E44AD,#6C3483)",
                color: "#fff",
                border: "none",
                borderRadius: 12,
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: 5,
                whiteSpace: "nowrap",
              }}
            >
              🤖 AI
            </button>
            <button
              onClick={() => setDarkMode(!dm)}
              style={{
                background: dm ? "#3D1C02" : "#f5ede6",
                border: "none",
                borderRadius: 10,
                padding: "9px 13px",
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              {dm ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => setShowCart(true)}
              style={{
                position: "relative",
                background: "linear-gradient(135deg,#E8650A,#C0392B)",
                border: "none",
                borderRadius: 12,
                padding: "9px 16px",
                cursor: "pointer",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontWeight: 800,
                fontSize: 13,
                boxShadow: "0 4px 16px rgba(232,101,10,0.4)",
              }}
            >
              🛒{" "}
              {cartCount > 0 && (
                <span
                  style={{
                    background: "#fff",
                    color: "#E8650A",
                    borderRadius: "50%",
                    width: 20,
                    height: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 900,
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        {mobileNav && (
          <div
            style={{
              background: dm ? "#2C1810" : "#fff",
              borderTop: "1px solid #f0e8e0",
              padding: "12px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {navLinks.map(([id, label]) => (
              <span
                key={id}
                className="nav-link"
                onClick={() => scrollTo(id)}
                style={{ color: textMain, display: "block" }}
              >
                {label}
              </span>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="home"
        style={{
          minHeight: "92vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: dm
            ? "linear-gradient(135deg,#140a03,#2C1810,#3D1C02)"
            : "linear-gradient(135deg,#FFF3E8,#FFE5CC,#FFF8F0,#FFEEDD)",
        }}
      >
        <Particles />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "30%",
            background: dm
              ? "linear-gradient(transparent,#140a03)"
              : "linear-gradient(transparent,#FFF8F0)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1100,
            width: "100%",
            margin: "0 auto",
            padding: "80px 24px 60px",
            display: "flex",
            alignItems: "center",
            gap: 48,
            flexWrap: "wrap",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              flex: "1 1 400px",
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateX(0)" : "translateX(-48px)",
              transition: "all 1s cubic-bezier(0.23,1,0.32,1)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: dm
                  ? "rgba(232,101,10,0.15)"
                  : "rgba(232,101,10,0.1)",
                border: "1px solid rgba(232,101,10,0.3)",
                borderRadius: 50,
                padding: "9px 20px",
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  animation: "pulse 2s ease-in-out infinite",
                  display: "inline-block",
                }}
              >
                🔥
              </span>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#E8650A",
                  letterSpacing: 1,
                }}
              >
                LEGENDARIS SEJAK 1995 · MEDAN
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(38px,6vw,72px)",
                fontWeight: 900,
                color: textMain,
                lineHeight: 1.08,
                marginBottom: 22,
              }}
            >
              Ayam Penyet
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg,#E8650A,#C0392B,#F39C12)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Buk Indah
              </span>
            </h1>
            <p
              style={{
                fontSize: "clamp(15px,2vw,19px)",
                color: dm ? "#C49A6C" : "#8B5E3C",
                lineHeight: 1.8,
                marginBottom: 36,
                maxWidth: 480,
              }}
            >
              Nikmati cita rasa ayam penyet crispy{" "}
              <strong>paling autentik di Medan</strong> dengan sambal legendaris
              turun temurun. Setiap gigitan adalah pengalaman yang tak
              terlupakan. 🌶️
            </p>
            <div
              style={{
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                marginBottom: 40,
              }}
            >
              <button
                onClick={() => scrollTo("menu")}
                style={{
                  padding: "16px 36px",
                  background: "linear-gradient(135deg,#E8650A,#C0392B)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 50,
                  fontSize: 16,
                  fontWeight: 900,
                  cursor: "pointer",
                  boxShadow: "0 12px 40px rgba(232,101,10,0.45)",
                  letterSpacing: 0.5,
                  transition: "all 0.3s",
                }}
              >
                🍽️ Lihat Menu
              </button>
              <button
                onClick={() => {
                  addToCart(MENU_DATA[0]);
                  setTimeout(() => setShowCart(true), 500);
                }}
                style={{
                  padding: "16px 36px",
                  background: "transparent",
                  color: "#E8650A",
                  border: "2.5px solid #E8650A",
                  borderRadius: 50,
                  fontSize: 16,
                  fontWeight: 900,
                  cursor: "pointer",
                  letterSpacing: 0.5,
                  transition: "all 0.3s",
                }}
              >
                🛒 Pesan Sekarang
              </button>
            </div>
            <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
              {[
                ["10K+", "Pelanggan Setia"],
                ["4.9 ⭐", "Rating Tertinggi"],
                ["30+", "Menu Pilihan"],
                ["<30m", "Estimasi Antar"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      fontSize: "clamp(24px,3vw,32px)",
                      fontWeight: 900,
                      color: "#E8650A",
                      lineHeight: 1,
                    }}
                  >
                    {n}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: dm ? "#C49A6C" : "#999",
                      marginTop: 3,
                      fontWeight: 600,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              flex: "0 0 auto",
              display: "flex",
              justifyContent: "center",
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateX(0)" : "translateX(48px)",
              transition: "all 1.1s cubic-bezier(0.23,1,0.32,1) 0.25s",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "clamp(260px,38vw,420px)",
                height: "clamp(260px,38vw,420px)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg,rgba(232,101,10,0.15),rgba(192,57,43,0.1))",
                  animation: "pulse 4s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "8%",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg,rgba(232,101,10,0.1),rgba(243,156,18,0.1))",
                  animation: "pulse 4s ease-in-out infinite",
                  animationDelay: "0.5s",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "16%",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(110px,18vw,200px)",
                  animation: "float 5s ease-in-out infinite",
                  filter: "drop-shadow(0 32px 48px rgba(232,101,10,0.25))",
                }}
              >
                🍗
              </div>
              {[
                {
                  t: "🌶️ Sambal Legendaris",
                  pos: { top: "-24px", left: "5%" },
                  d: "0s",
                },
                {
                  t: "⭐ 4.9 Rating",
                  pos: { top: "15%", right: "-24px" },
                  d: "1s",
                },
                {
                  t: "🔥 #1 di Medan",
                  pos: { bottom: "15%", right: "-20px" },
                  d: "0.5s",
                },
                {
                  t: "🛵 <30 Menit",
                  pos: { bottom: "-20px", left: "10%" },
                  d: "1.5s",
                },
              ].map(({ t, pos, d }) => (
                <div
                  key={t}
                  style={{
                    position: "absolute",
                    ...pos,
                    background: "rgba(255,255,255,0.92)",
                    backdropFilter: "blur(12px)",
                    borderRadius: 14,
                    padding: "9px 16px",
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#2C1810",
                    boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
                    animation: `float ${3.5}s ease-in-out infinite`,
                    animationDelay: d,
                    whiteSpace: "nowrap",
                    border: "1px solid rgba(232,101,10,0.15)",
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LOYALTY STRIP ── */}
      <div
        style={{
          background: "linear-gradient(135deg,#2C1810,#3D1C02)",
          padding: "24px",
          cursor: "pointer",
        }}
        onClick={() => setShowLoyalty(!showLoyalty)}
      >
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 40 }}>👑</div>
            <div>
              <div style={{ color: "#F39C12", fontWeight: 800, fontSize: 16 }}>
                Program Loyalty Buk Indah
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 13,
                  marginTop: 2,
                }}
              >
                Kamu punya {points.toLocaleString()} poin · Senilai Rp{" "}
                {fmt(points * 10)}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div
              style={{
                textAlign: "center",
                background: "rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "10px 18px",
              }}
            >
              <div style={{ color: "#F39C12", fontWeight: 900, fontSize: 18 }}>
                {points < 2000
                  ? "⭐ Bronze"
                  : points < 5000
                    ? "💎 Silver"
                    : "🏆 Gold"}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 11,
                  marginTop: 2,
                }}
              >
                Level saat ini
              </div>
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }}>
              {showLoyalty ? "▲" : "▼"}
            </div>
          </div>
        </div>
        {showLoyalty && (
          <div style={{ maxWidth: 800, margin: "20px auto 0" }}>
            <LoyaltyCard points={points} orders={orders} />
          </div>
        )}
      </div>

      {/* ── PROMO ── */}
      <Section id="promo" style={{ background: dm ? "#1a0d05" : "#FFF3EB" }}>
        <SectionTitle
          tag="🎁 Promo & Diskon"
          title="Penawaran Spesial Hari Ini"
          sub="Promo terbatas hanya untuk kamu — jangan sampai kehabisan!"
        />
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: 20,
            marginBottom: 40,
          }}
        >
          {[
            {
              emoji: "🔥",
              title: "Flash Sale Siang",
              desc: "Diskon 30% semua menu utama",
              code: "SIANG30",
              expires: "20:00",
              color: "#E8650A",
            },
            {
              emoji: "🛵",
              title: "Gratis Ongkir!",
              desc: "Order min. Rp50.000 gratis ongkos kirim",
              code: "GRATIS",
              expires: "23:59",
              color: "#27AE60",
            },
            {
              emoji: "🌶️",
              title: "Sambal Extra Gratis",
              desc: "Beli 2 ayam penyet, gratis 1 sambal",
              code: "SAMBAL",
              expires: "20:00",
              color: "#C0392B",
            },
          ].map((promo) => (
            <div
              key={promo.code}
              style={{
                background: `linear-gradient(135deg,${promo.color},${promo.color}CC)`,
                borderRadius: 22,
                padding: 24,
                color: "#fff",
                boxShadow: `0 12px 40px ${promo.color}40`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.07)",
                }}
              />
              <div style={{ fontSize: 36, marginBottom: 12 }}>
                {promo.emoji}
              </div>
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 20,
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                {promo.title}
              </div>
              <div
                style={{
                  fontSize: 13,
                  opacity: 0.9,
                  marginBottom: 16,
                  lineHeight: 1.5,
                }}
              >
                {promo.desc}
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: 10,
                  padding: "10px 16px",
                  border: "2px dashed rgba(255,255,255,0.4)",
                  display: "inline-block",
                  letterSpacing: 3,
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {promo.code}
              </div>
              <div style={{ marginTop: 12, fontSize: 12, opacity: 0.8 }}>
                ⏰ Berakhir pukul {promo.expires} WIB
              </div>
            </div>
          ))}
        </div>

        {/* Countdown + Spin CTA */}
        <div
          style={{
            maxWidth: 600,
            margin: "0 auto",
            background: dm ? "#2C1810" : "#fff",
            borderRadius: 24,
            padding: 32,
            textAlign: "center",
            boxShadow: "0 12px 48px rgba(232,101,10,0.12)",
            border: "2px solid rgba(232,101,10,0.15)",
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: "#E8650A",
              fontWeight: 800,
              letterSpacing: 1.5,
              marginBottom: 12,
            }}
          >
            ⏱ FLASH SALE BERAKHIR DALAM
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginBottom: 24,
            }}
          >
            {[
              [countdown.h, "Jam"],
              [countdown.m, "Menit"],
              [countdown.s, "Detik"],
            ].map(([v, l]) => (
              <div
                key={l}
                style={{
                  background: "linear-gradient(135deg,#E8650A,#C0392B)",
                  borderRadius: 16,
                  padding: "16px 20px",
                  textAlign: "center",
                  minWidth: 72,
                  boxShadow: "0 8px 24px rgba(232,101,10,0.35)",
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: "#fff",
                    fontFamily: "monospace",
                  }}
                >
                  {String(v).padStart(2, "0")}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,0.8)",
                    marginTop: 2,
                    fontWeight: 700,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowSpin(true)}
            style={{
              padding: "14px 40px",
              background: "linear-gradient(135deg,#F39C12,#E67E22)",
              color: "#fff",
              border: "none",
              borderRadius: 50,
              fontSize: 16,
              fontWeight: 900,
              cursor: "pointer",
              boxShadow: "0 8px 28px rgba(243,156,18,0.45)",
              animation: "pulse 2.5s ease-in-out infinite",
            }}
          >
            🎰 Putar Roda Hadiah!
          </button>
        </div>
      </Section>

      {/* ── MENU ── */}
      <Section id="menu" style={{ background: dm ? "#140a03" : "#FFF8F0" }}>
        <SectionTitle
          tag="🍽️ Menu Kami"
          title="Pilihan Menu Lezat"
          sub="Dimasak dengan cinta, disajikan dengan bangga — setiap hari selalu segar!"
        />

        <div style={{ maxWidth: 960, margin: "0 auto 36px" }}>
          <div style={{ position: "relative", marginBottom: 20 }}>
            <span
              style={{
                position: "absolute",
                left: 18,
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: 20,
              }}
            >
              🔍
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari menu favorit kamu..."
              style={{
                width: "100%",
                padding: "15px 18px 15px 52px",
                border: "2px solid #f0e8e0",
                borderRadius: 18,
                fontSize: 15,
                outline: "none",
                background: cardBg,
                color: textMain,
                boxSizing: "border-box",
                transition: "border 0.25s",
                fontWeight: 600,
              }}
              onFocus={(e) => (e.target.style.borderColor = "#E8650A")}
              onBlur={(e) => (e.target.style.borderColor = "#f0e8e0")}
            />
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              overflowX: "auto",
              paddingBottom: 4,
            }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: "11px 22px",
                  borderRadius: 50,
                  border: "2px solid",
                  borderColor:
                    activeCategory === cat.id ? "#E8650A" : "#f0e8e0",
                  background:
                    activeCategory === cat.id
                      ? "linear-gradient(135deg,#E8650A,#C0392B)"
                      : cardBg,
                  color: activeCategory === cat.id ? "#fff" : textMain,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                  transition: "all 0.25s",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* AI Prompt Banner */}
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto 32px",
            background: "linear-gradient(135deg,#8E44AD20,#6C348320)",
            borderRadius: 18,
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            border: "1.5px solid rgba(142,68,173,0.2)",
            cursor: "pointer",
          }}
          onClick={() => setShowAI(true)}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                fontSize: 36,
                animation: "float 3s ease-in-out infinite",
              }}
            >
              🤖
            </div>
            <div>
              <div style={{ fontWeight: 800, color: textMain, fontSize: 15 }}>
                Bingung mau order apa?
              </div>
              <div style={{ fontSize: 13, color: "#8E44AD", marginTop: 2 }}>
                Tanya AI Advisor kami — rekomendasi personal dalam 30 detik!
              </div>
            </div>
          </div>
          <button
            style={{
              padding: "11px 22px",
              background: "linear-gradient(135deg,#8E44AD,#6C3483)",
              color: "#fff",
              border: "none",
              borderRadius: 50,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            🤖 Tanya AI →
          </button>
        </div>

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))",
            gap: 26,
          }}
        >
          {filteredMenu.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              onAdd={addToCart}
              inCart={cart.some((c) => c.id === item.id)}
            />
          ))}
        </div>
        {filteredMenu.length === 0 && (
          <div
            style={{ textAlign: "center", padding: "72px 0", color: "#ccc" }}
          >
            <div style={{ fontSize: 72, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16 }}>Tidak ada menu yang sesuai</div>
          </div>
        )}
      </Section>

      {/* ── WHY US ── */}
      <Section
        style={{
          background: dm
            ? "#1a0d05"
            : "linear-gradient(135deg,#2C1810,#3D1C02,#E8650A)",
        }}
      >
        <SectionTitle
          tag="✨ Kenapa Buk Indah?"
          title="Kualitas yang Tak Tertandingi"
          sub="Kami berkomitmen menghadirkan pengalaman kuliner terbaik untuk Anda"
          light
        />
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: 20,
          }}
        >
          {[
            {
              icon: "🍗",
              title: "Ayam Kampung Pilihan",
              desc: "Ayam kampung segar pilihan, diproses higienis setiap hari",
            },
            {
              icon: "🌶️",
              title: "Sambal Rahasia 1995",
              desc: "Resep turun temurun, belum ada yang bisa meniru rasanya",
            },
            {
              icon: "🔥",
              title: "Digoreng Saat Order",
              desc: "Fresh from the pan! Dijamin crispy dan panas saat tiba",
            },
            {
              icon: "🛵",
              title: "Delivery < 30 Menit",
              desc: "Armada kurir terlatih, makanan tiba dalam kondisi terbaik",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: 20,
                padding: "28px 24px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-6px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <div
                style={{
                  fontSize: 44,
                  marginBottom: 16,
                  animation: "float 4s ease-in-out infinite",
                }}
              >
                {icon}
              </div>
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                {title}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.7,
                }}
              >
                {desc}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── TESTIMONI ── */}
      <Section
        id="testimoni"
        style={{ background: dm ? "#140a03" : "#FFF8F0" }}
      >
        <SectionTitle
          tag="⭐ Testimoni"
          title="Kata Pelanggan Setia Kami"
          sub="10.000+ pelanggan sudah merasakan kelezatan — bergabunglah bersama mereka!"
        />

        <div style={{ maxWidth: 720, margin: "0 auto 40px" }}>
          <div
            style={{
              background: cardBg,
              borderRadius: 28,
              padding: "40px 36px",
              textAlign: "center",
              boxShadow: "0 16px 60px rgba(232,101,10,0.1)",
              border: "1.5px solid rgba(232,101,10,0.1)",
              transition: "all 0.5s ease",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: "linear-gradient(90deg,#E8650A,#C0392B,#F39C12)",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: -8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#E8650A,#C0392B)",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: 26,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 24px rgba(232,101,10,0.35)",
                  border: "4px solid #fff",
                }}
              >
                {TESTIMONIALS[testiIdx].avatar}
              </div>
            </div>
            {TESTIMONIALS[testiIdx].verified && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  background: "#EAF7F0",
                  borderRadius: 20,
                  padding: "4px 12px",
                  fontSize: 11,
                  color: "#27AE60",
                  fontWeight: 800,
                  marginBottom: 16,
                }}
              >
                ✅ Verified Buyer
              </div>
            )}
            <div
              style={{
                fontSize: 24,
                color: "#F39C12",
                marginBottom: 16,
                letterSpacing: 2,
              }}
            >
              {"★".repeat(TESTIMONIALS[testiIdx].rating)}
            </div>
            <p
              style={{
                fontSize: 18,
                color: dm ? "#C49A6C" : "#555",
                lineHeight: 1.8,
                marginBottom: 24,
                fontStyle: "italic",
                fontFamily: "'Playfair Display',serif",
              }}
            >
              "{TESTIMONIALS[testiIdx].text}"
            </p>
            <div style={{ fontWeight: 800, color: textMain, fontSize: 16 }}>
              {TESTIMONIALS[testiIdx].name}
            </div>
            <div
              style={{
                fontSize: 13,
                color: "#E8650A",
                marginTop: 4,
                fontWeight: 600,
              }}
            >
              {TESTIMONIALS[testiIdx].role}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginTop: 20,
            }}
          >
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestiIdx(i)}
                style={{
                  width: i === testiIdx ? 28 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === testiIdx ? "#E8650A" : "#f0e8e0",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.35s",
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
            gap: 16,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              onClick={() => setTestiIdx(i)}
              style={{
                background: cardBg,
                borderRadius: 18,
                padding: "18px 16px",
                cursor: "pointer",
                border: `2px solid ${i === testiIdx ? "#E8650A" : "#f0e8e0"}`,
                transition: "all 0.25s",
                opacity: i === testiIdx ? 1 : 0.75,
                transform: i === testiIdx ? "scale(1.02)" : "scale(1)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#E8650A,#C0392B)",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 13,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    style={{ fontSize: 13, fontWeight: 800, color: textMain }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: 12, color: "#F39C12" }}>
                    {"★".repeat(t.rating)}
                  </div>
                </div>
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: dm ? "#C49A6C" : "#888",
                  lineHeight: 1.6,
                }}
              >
                {t.text.slice(0, 72)}...
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── TRACKING CTA ── */}
      <Section
        style={{
          background: "linear-gradient(135deg,#E8650A,#C0392B,#8B1A1A)",
          textAlign: "center",
          padding: "64px 24px",
        }}
      >
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div
            style={{
              fontSize: 72,
              marginBottom: 16,
              animation: "float 3s ease-in-out infinite",
              filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.3))",
            }}
          >
            🛵
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(26px,5vw,42px)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: 14,
            }}
          >
            Lacak Pesananmu Realtime!
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "rgba(255,255,255,0.85)",
              marginBottom: 32,
              lineHeight: 1.7,
            }}
          >
            Pantau status pesananmu dari dapur hingga pintu rumahmu — transparan
            dan tepat waktu selalu.
          </p>
          <button
            onClick={() => setShowTracker(true)}
            style={{
              padding: "16px 44px",
              background: "#fff",
              color: "#E8650A",
              border: "none",
              borderRadius: 50,
              fontSize: 16,
              fontWeight: 900,
              cursor: "pointer",
              boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
              transition: "all 0.3s",
            }}
          >
            🔍 Lacak Pesanan
          </button>
        </div>
      </Section>

      {/* ── KONTAK ── */}
      <Section id="kontak" style={{ background: dm ? "#1a0d05" : "#FFF8F0" }}>
        <SectionTitle
          tag="📍 Lokasi & Kontak"
          title="Temukan & Hubungi Kami"
          sub="Tim kami siap melayani dengan sepenuh hati, setiap hari!"
        />
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: 28,
          }}
        >
          <div
            style={{
              background: cardBg,
              borderRadius: 24,
              padding: 32,
              border: "1px solid #f0e8e0",
            }}
          >
            <h3
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#E8650A",
                marginBottom: 24,
              }}
            >
              Info Restoran
            </h3>
            {[
              ["📍", "Alamat", "Jl. Ayam Penyet No. 99, Medan, Sumatera Utara"],
              ["📱", "WhatsApp", "+62 812-3456-7890"],
              ["🕐", "Jam Buka", "Setiap Hari: 10.00 – 22.00 WIB"],
              ["📧", "Email", "info@bukindah.id"],
              ["📸", "Instagram", "@ayampenyet_bukindah"],
            ].map(([icon, label, val]) => (
              <div
                key={label}
                style={{ display: "flex", gap: 16, marginBottom: 20 }}
              >
                <span style={{ fontSize: 24, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#999",
                      fontWeight: 700,
                      letterSpacing: 0.5,
                      marginBottom: 2,
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{ fontSize: 14, color: textMain, fontWeight: 700 }}
                  >
                    {val}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div
              style={{
                borderRadius: 22,
                overflow: "hidden",
                marginBottom: 20,
                height: 200,
                background: "linear-gradient(135deg,#f0e8e0,#ffe5cc)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 10,
                border: "1px solid #f0e8e0",
              }}
            >
              <div style={{ fontSize: 48 }}>🗺️</div>
              <div style={{ fontSize: 14, color: "#888", fontWeight: 700 }}>
                Klik untuk Buka Peta
              </div>
              <button
                style={{
                  padding: "9px 22px",
                  background: "#E8650A",
                  color: "#fff",
                  border: "none",
                  borderRadius: 50,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                📍 Petunjuk Arah
              </button>
            </div>
            <div
              style={{
                background: cardBg,
                borderRadius: 22,
                padding: 24,
                border: "1px solid #f0e8e0",
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: textMain,
                  marginBottom: 16,
                }}
              >
                💬 Kirim Pesan Cepat
              </div>
              <input
                placeholder="Nama kamu..."
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1.5px solid #f0e8e0",
                  borderRadius: 12,
                  fontSize: 14,
                  marginBottom: 12,
                  background: bg,
                  color: textMain,
                  boxSizing: "border-box",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
              <textarea
                placeholder="Pertanyaan atau pesanan spesial..."
                rows={3}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1.5px solid #f0e8e0",
                  borderRadius: 12,
                  fontSize: 14,
                  marginBottom: 12,
                  background: bg,
                  color: textMain,
                  boxSizing: "border-box",
                  outline: "none",
                  resize: "none",
                  fontFamily: "inherit",
                }}
              />
              <button
                onClick={() =>
                  showToast(
                    "Pesan terkirim! Tim kami segera menghubungi kamu 😊",
                    "success",
                  )
                }
                style={{
                  width: "100%",
                  padding: 13,
                  background: "linear-gradient(135deg,#E8650A,#C0392B)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 14,
                  cursor: "pointer",
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                Kirim Pesan →
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: dm ? "#0a0401" : "#1a0d05",
          padding: "56px 24px 28px",
          color: "#C49A6C",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: 40,
              marginBottom: 48,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 18,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "linear-gradient(135deg,#E8650A,#C0392B)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    boxShadow: "0 4px 16px rgba(232,101,10,0.4)",
                  }}
                >
                  🍗
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      fontSize: 19,
                      fontWeight: 900,
                      color: "#F5E6D3",
                    }}
                  >
                    Buk Indah
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: 2,
                      color: "#C49A6C",
                      fontWeight: 700,
                    }}
                  >
                    AYAM PENYET LEGENDARIS
                  </div>
                </div>
              </div>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.85,
                  color: "#8B6547",
                  maxWidth: 230,
                }}
              >
                Cita rasa autentik yang telah menemani lidah warga Medan sejak
                1995. Dimasak dengan cinta, disajikan dengan bangga.
              </p>
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                {["📘", "📸", "🎵", "▶️"].map((icon, i) => (
                  <div
                    key={i}
                    style={{
                      width: 38,
                      height: 38,
                      background: "rgba(255,255,255,0.06)",
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: 18,
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(232,101,10,0.2)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(255,255,255,0.06)")
                    }
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>
            {[
              [
                "Menu Pilihan",
                [
                  "Ayam Penyet Original",
                  "Ayam Geprek Pedas",
                  "Paket Hemat Keluarga",
                  "Sambal Legendaris",
                  "Es Campur Spesial",
                ],
              ],
              [
                "Layanan Kami",
                [
                  "Pesan Antar",
                  "Ambil di Tempat",
                  "Catering Event",
                  "Franchise Inquiry",
                ],
              ],
              [
                "Informasi",
                [
                  "Tentang Buk Indah",
                  "Program Loyalty",
                  "Blog Kuliner",
                  "Karier",
                ],
              ],
            ].map(([title, links]) => (
              <div key={title}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#F5E6D3",
                    marginBottom: 18,
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  {title}
                </div>
                {links.map((l) => (
                  <div
                    key={l}
                    style={{
                      fontSize: 13,
                      color: "#8B6547",
                      marginBottom: 11,
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#E8650A")}
                    onMouseLeave={(e) => (e.target.style.color = "#8B6547")}
                  >
                    {l}
                  </div>
                ))}
              </div>
            ))}
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#F5E6D3",
                  marginBottom: 18,
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                }}
              >
                Newsletter
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "#8B6547",
                  marginBottom: 16,
                  lineHeight: 1.75,
                }}
              >
                Dapatkan promo eksklusif dan info menu baru langsung di emailmu!
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  placeholder="Email kamu..."
                  style={{
                    flex: 1,
                    padding: "11px 14px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "#F5E6D3",
                    fontSize: 13,
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  onClick={() =>
                    showToast(
                      "Subscribe berhasil! Pantau email kamu 🎉",
                      "promo",
                    )
                  }
                  style={{
                    padding: "11px 16px",
                    background: "#E8650A",
                    border: "none",
                    borderRadius: 12,
                    cursor: "pointer",
                    color: "#fff",
                    fontSize: 18,
                  }}
                >
                  →
                </button>
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.05)",
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div style={{ fontSize: 12, color: "#6B4A2E" }}>
              © 2024 Ayam Penyet Buk Indah. Semua hak dilindungi. Made with ❤️
              in Medan, Sumatera Utara.
            </div>
            <div
              style={{
                display: "flex",
                gap: 16,
                fontSize: 12,
                color: "#6B4A2E",
              }}
            >
              {["Kebijakan Privasi", "Syarat & Ketentuan", "Sitemap"].map(
                (l) => (
                  <span
                    key={l}
                    style={{ cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#E8650A")}
                    onMouseLeave={(e) => (e.target.style.color = "#6B4A2E")}
                  >
                    {l}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* ── FLOATING BUTTONS ── */}
      <div
        style={{
          position: "fixed",
          bottom: 24,
          right: 20,
          zIndex: 500,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setShowSpin(true)}
          title="Spin Wheel"
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#F39C12,#E67E22)",
            border: "none",
            cursor: "pointer",
            fontSize: 22,
            boxShadow: "0 8px 24px rgba(243,156,18,0.5)",
            animation: "glow 3s ease-in-out infinite",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          🎰
        </button>
        <button
          onClick={() => setShowCart(true)}
          title="Keranjang"
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#E8650A,#C0392B)",
            border: "none",
            cursor: "pointer",
            fontSize: 22,
            boxShadow: "0 8px 28px rgba(232,101,10,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          🛒
          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: -4,
                right: -4,
                background: "#27AE60",
                color: "#fff",
                borderRadius: "50%",
                width: 22,
                height: 22,
                fontSize: 12,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #fff",
              }}
            >
              {cartCount}
            </span>
          )}
        </button>
        <a
          href="https://wa.me/6281234567890"
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "#25D366",
            border: "none",
            cursor: "pointer",
            fontSize: 24,
            boxShadow: "0 8px 24px rgba(37,211,102,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textDecoration: "none",
          }}
        >
          💬
        </a>
      </div>

      {/* ── MODALS ── */}
      {showCart && (
        <CartSidebar
          cart={cart}
          setCart={setCart}
          points={points}
          setPoints={setPoints}
          onClose={() => setShowCart(false)}
          onCheckout={(total) => {
            setCheckoutTotal(total);
            setShowCart(false);
            setShowCheckout(true);
          }}
        />
      )}
      {showCheckout && (
        <CheckoutModal
          cart={cart}
          total={checkoutTotal}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => {
            setShowCheckout(false);
            setCart([]);
            setOrders((o) => o + 1);
            setPoints((p) => p + 250);
            setShowTracker(true);
            showToast("🎉 Pesanan dikonfirmasi! +250 poin loyalty!", "promo");
          }}
        />
      )}
      {showTracker && <OrderTracker onClose={() => setShowTracker(false)} />}
      {showSpin && (
        <SpinWheel
          onWin={(prize) => {
            showToast(
              `🎉 Kamu menang: ${prize.label}! Kode: ${prize.code}`,
              "promo",
            );
          }}
          onClose={() => setShowSpin(false)}
        />
      )}
      {showAI && (
        <AIRecommend onAdd={addToCart} onClose={() => setShowAI(false)} />
      )}
      {toast && (
        <Toast
          key={toast.key}
          msg={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
