"use client";

import "./wavechart.scss";
import {
  ResponsiveContainer,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ComposedChart,
} from "recharts";



const lineData = [
  { name: "Yan", value: 400, prev: 320 },
  { name: "Fev", value: 600, prev: 480 },
  { name: "Mar", value: 500, prev: 510 },
  { name: "Apr", value: 800, prev: 620 },
  { name: "May", value: 750, prev: 700 },
  { name: "İyn", value: 900, prev: 760 },
  { name: "İyl", value: 800, prev: 780 },
  { name: "Avq", value: 700, prev: 800 },
  { name: "Sen", value: 700, prev: 820 },
  { name: "Noy", value:900, prev: 840 },
  { name: "Dek", value: 900, prev: 860 },
];

const stats = [
  { label: "Cəmi", value: "3,950", delta: "14.2%", up: true },
  { label: "Ortalama", value: "658", delta: "8.7%", up: true },
  { label: "Pik", value: "900", delta: "İyn", up: null },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#fff",
        border: "1px solid #E5E7EB",
        borderRadius: "12px",
        padding: "12px 16px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
      }}>
        <p style={{ color: "#9CA3AF", fontSize: "11px", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 6px" }}>{label}</p>
        <p style={{ color: "#111827", fontSize: "20px", fontWeight: "700", fontFamily: "'DM Mono', monospace", margin: 0 }}>
          {payload[0].value.toLocaleString()}
        </p>
        {payload[1] && (
          <p style={{ color: "#9CA3AF", fontSize: "12px", margin: "4px 0 0", fontFamily: "'DM Mono', monospace" }}>
            əvv. {payload[1].value.toLocaleString()}
          </p>
        )}
      </div>
    );
  }
  return null;
};

export default function WaveChart() {
  return (
    <>
     

      <div className="chart-card">
        <div className="header-row">
          <div>
            <div className="badges">
              <span className="badge-dot"></span>
              Canlı
            </div>
            <h3 className="chart-title">Ümumi Performans</h3>
            <p className="subtitle">2026 · İlk yarı · Aylıq dinamika</p>
          </div>
        </div>

        <div className="stats-row">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className={`stat-delta ${s.up === true ? "delta-up" : "delta-neutral"}`}>
                {s.up === true ? "↑ " : ""}{s.delta}
              </div>
            </div>
          ))}
        </div>

        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={lineData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E30613" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#E30613" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="prevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D1D5DB" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#D1D5DB" stopOpacity={0.0} />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <CartesianGrid stroke="#F3F4F6" vertical={false} strokeDasharray="4 4" />

              <XAxis
                dataKey="name"
                tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "'DM Mono', monospace" }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "'DM Mono', monospace" }}
                axisLine={false}
                tickLine={false}
                domain={[200, 1000]}
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "rgba(227,6,19,0.15)", strokeWidth: 1, strokeDasharray: "4 4" }}
              />

              <Area
                type="monotone"
                dataKey="prev"
                stroke="#D1D5DB"
                strokeWidth={1.5}
                strokeDasharray="5 4"
                fill="url(#prevGrad)"
                dot={false}
                activeDot={false}
              />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#E30613"
                strokeWidth={2.5}
                fill="url(#fillGrad)"
                dot={{ r: 4, fill: "#E30613", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#E30613", stroke: "#fff", strokeWidth: 2, filter: "url(#glow)" }}
              />
            </ComposedChart>
          </ResponsiveContainer>

          <div className="legend-row">
            <div className="legend-item">
              <div style={{ width: "24px", height: "2.5px", background: "#E30613", borderRadius: "2px" }}></div>
              <span style={{ color: "#6B7280", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>2026</span>
            </div>
            <div className="legend-item">
              <div style={{ width: "24px", height: "0", borderTop: "2px dashed #D1D5DB" }}></div>
              <span style={{ color: "#9CA3AF", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>2025</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}