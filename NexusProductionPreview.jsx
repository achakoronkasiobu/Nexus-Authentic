"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";

const P = {
  bg: "#08080F",
  text: "#fff",
  muted: "rgba(255,255,255,0.5)",
  neon: "#BF5FFF",
  border: "rgba(255,255,255,0.08)"
};

const HEROES = [
  { title: "Glass City", type: "SERIES", accent: "#38bdf8", desc: "A surveillance metropolis." },
  { title: "Neon Requiem", type: "ALBUM", accent: "#22d3ee", desc: "Synthetic grief." },
  { title: "Axiom", type: "GAME", accent: "#4ade80", desc: "Fractal civilizations." }
];

const VIDEOS = [
  { user: "@nexus", title: "Glass City teaser 🔥", likes: "92K", comments: "7K", accent: "#38bdf8" },
  { user: "@jay", title: "Axiom is insane", likes: "18K", comments: "2K", accent: "#4ade80" },
  { user: "@korvin", title: "Track 7 hits different", likes: "54K", comments: "11K", accent: "#22d3ee" }
];

function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % HEROES.length), 3500);
    return () => clearInterval(t);
  }, []);

  const h = HEROES[i];

  return (
    <div style={{
      height: 260,
      borderRadius: 24,
      padding: 20,
      background: `linear-gradient(135deg, ${h.accent}33, #111)`
    }}>
      <div style={{ fontSize: 12, color: h.accent }}>{h.type}</div>
      <div style={{ fontSize: 28, fontWeight: 900 }}>{h.title}</div>
      <div style={{ color: P.muted }}>{h.desc}</div>
    </div>
  );
}

function Feed() {
  const [i, setI] = useState(0);
  const startY = useRef(null);

  return (
    <div
      onTouchStart={(e) => startY.current = e.touches[0].clientY}
      onTouchEnd={(e) => {
        if (!startY.current) return;
        const dy = startY.current - e.changedTouches[0].clientY;
        if (Math.abs(dy) > 40) {
          setI(v => Math.max(0, Math.min(VIDEOS.length - 1, v + (dy > 0 ? 1 : -1))));
        }
      }}
      style={{ height: 400, overflow: 'hidden', borderRadius: 20 }}
    >
      <div style={{
        transform: `translateY(-${i * 100}%)`,
        transition: '0.3s'
      }}>
        {VIDEOS.map((v, idx) => (
          <div key={idx} style={{
            height: 400,
            padding: 20,
            background: v.accent + "22"
          }}>
            <div style={{ fontWeight: 800 }}>{v.user}</div>
            <div>{v.title}</div>
            <div style={{ color: P.muted }}>{v.likes} likes</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function NexusProductionPreview() {
  return (
    <div style={{
      width: 390,
      minHeight: '100vh',
      background: P.bg,
      padding: 20
    }}>
      <div style={{ fontSize: 32, fontWeight: 900 }}>NEXUS</div>
      <Hero />
      <Feed />
    </div>
  );
}
