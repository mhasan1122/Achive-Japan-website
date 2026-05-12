"use client";

import { useEffect, useState } from "react";

type Row = {
  id: number;
  name: string;
  email: string;
  phone: string;
  goal: string;
  message: string;
  created_at: string;
};

interface StatsRowProps {
  rows: Row[];
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (value === 0) { setDisplay(0); return; }
    let curr = 0;
    const step = Math.ceil(value / 22);
    const t = setInterval(() => {
      curr += step;
      if (curr >= value) { setDisplay(value); clearInterval(t); }
      else setDisplay(curr);
    }, 38);
    return () => clearInterval(t);
  }, [value]);
  return <>{display}</>;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function StatsRow({ rows }: StatsRowProps) {
  const total = rows.length;
  const today = rows.filter((r) => {
    const d = new Date(r.created_at);
    return d.toDateString() === new Date().toDateString();
  }).length;

  const goalCounts: Record<string, number> = {};
  rows.forEach((r) => { if (r.goal) goalCounts[r.goal] = (goalCounts[r.goal] ?? 0) + 1; });
  const topGoal = Object.entries(goalCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  const sorted = [...rows].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const latestTime = sorted[0] ? timeAgo(sorted[0].created_at) : "—";

  const stats = [
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
      label: "Total Submissions", valueNum: total, valueStr: String(total), animated: true,
      color: "#e60023", colorBg: "#fff0f2",
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
      label: "Today", valueNum: today, valueStr: String(today), animated: true,
      color: "#0f0f0f", colorBg: "#f3f4f6",
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
      label: "Top Goal", valueNum: 0, valueStr: topGoal.length > 14 ? topGoal.slice(0, 14) + "…" : topGoal, animated: false,
      color: "#b8001c", colorBg: "#fff0f2",
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
      label: "Latest", valueNum: 0, valueStr: latestTime, animated: false,
      color: "#374151", colorBg: "#f9fafb",
    },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14, marginBottom: 24 }}>
      {stats.map((s, i) => (
        <div key={i} className="stat-card fade-in-up" style={{ animationDelay: `${i * 0.07}s` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#6b7280" }}>
              {s.label}
            </span>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: s.colorBg, display: "flex", alignItems: "center", justifyContent: "center", color: s.color, flexShrink: 0 }}>
              {s.icon}
            </div>
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#0f0f0f", letterSpacing: "-0.03em", lineHeight: 1 }}>
            {s.animated ? <AnimatedNumber value={s.valueNum} /> : s.valueStr}
          </div>
        </div>
      ))}
    </div>
  );
}
