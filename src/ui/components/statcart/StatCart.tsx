"use client";

import { useState, useEffect } from "react";
import "./statcart.scss";

/* ─────────────────────────────────────────────
   CountUp Hook
───────────────────────────────────────────── */
function useCountUp(end: number, duration: number, start: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      setValue(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return value;
}

/* ─────────────────────────────────────────────
   Stats Data
───────────────────────────────────────────── */
const STATS = [
  {
    label: "Ümumi Filiallar",
    value: 38,
    delta: "↑2",
    deltaText: "bu ay artdı",
    positive: true,
    suffix: "",
    sparkline: [20, 22, 25, 23, 28, 30, 32, 35, 34, 38],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    label: "Aktiv Filiallar",
    value: 34,
    delta: "↑1",
    deltaText: "bu ay artdı",
    positive: true,
    suffix: "",
    sparkline: [28, 29, 30, 29, 31, 31, 32, 33, 33, 34],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "Texniki Fasilə",
    value: 3,
    delta: "↓1",
    deltaText: "bu ay azaldı",
    positive: false,
    suffix: "",
    sparkline: [8, 7, 6, 7, 5, 6, 4, 5, 4, 3],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    label: "Müştəri Məmnuniyyəti",
    value: 91,
    delta: "↑3%",
    deltaText: "bu ay artdı",
    positive: true,
    suffix: "%",
    sparkline: [80, 82, 83, 85, 84, 87, 88, 89, 90, 91],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────────
   Sparkline
───────────────────────────────────────────── */
function Sparkline({
  data,
  positive,
  animate,
  uid,
}: {
  data: number[];
  positive: boolean;
  animate: boolean;
  uid: string;
}) {
  const width = 80;
  const height = 36;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const lineColor = positive ? "#16a06a" : "#E30613";

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 6) - 3;
    return `${x},${y}`;
  });

  const polyline = points.join(" ");
  const fillPoints = `0,${height} ${polyline} ${width},${height}`;
  const [lastX, lastY] = points[points.length - 1].split(",");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lineColor} stopOpacity="0.15" />
          <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill={`url(#fill-${uid})`} />
      <polyline
        points={polyline}
        fill="none"
        stroke={lineColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={lastX}
        cy={lastY}
        r="3.5"
        fill={lineColor}
        style={{ opacity: animate ? 1 : 0, transition: "opacity 0.3s ease 0.8s" }}
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Stat Card
───────────────────────────────────────────── */
function StatCard({ stat, index }: { stat: (typeof STATS)[0]; index: number }) {
  const [show, setShow] = useState(false);
  const count = useCountUp(stat.value, 1000, show);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100 + index * 100);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div
      className="stat-card"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
        transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s`,
      }}
    >
      {/* Top row: icon + delta badge */}
      <div className="stat-card__top">
        <div className="stat-card__icon">{stat.icon}</div>
        <div className={`stat-card__badge stat-card__badge--${stat.positive ? "positive" : "negative"}`}>
          {stat.delta}
        </div>
      </div>

      {/* Middle row: value + sparkline */}
      <div className="stat-card__main">
        <div className="stat-card__value">
          {count}
          <span className="stat-card__suffix">{stat.suffix}</span>
        </div>
        <Sparkline data={stat.sparkline} positive={stat.positive} animate={show} uid={`card-${index}`} />
      </div>

      {/* Bottom: label + subtitle */}
      <div className="stat-card__foot">
        <div className="stat-card__label">{stat.label}</div>
        <div className="stat-card__sub">{stat.deltaText}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Component
───────────────────────────────────────────── */
export default function StatsCards() {
  return (
    <div className="stats-grid">
      {STATS.map((stat, index) => (
        <StatCard key={stat.label} stat={stat} index={index} />
      ))}
    </div>
  );
}