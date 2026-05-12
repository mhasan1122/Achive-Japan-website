"use client";

import { useEffect, useState } from "react";

interface DashboardHeaderProps {
  loading: boolean;
  onRefresh: () => void;
  onLogout: () => void;
  mainSiteUrl: string;
}

export default function DashboardHeader({ loading, onRefresh, onLogout, mainSiteUrl }: DashboardHeaderProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 40,
      backgroundColor: "#ffffff",
      borderBottom: "1.5px solid #e5e7eb",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    }}>
      {/* Red top accent */}
      <div style={{ height: 3, background: "#e60023" }} />

      <div style={{
        maxWidth: 1400, margin: "0 auto",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap",
        gap: 12, padding: "12px 24px",
      }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 9,
            background: "#e60023",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 2px 8px rgba(230,0,35,0.25)", flexShrink: 0,
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 10, fontWeight: 700, color: "#e60023", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Achieve Japan
            </p>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f0f0f", letterSpacing: "-0.01em", lineHeight: 1.2 }}>
              Admin Dashboard
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {time && (
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              fontSize: 12, color: "#6b7280",
              background: "#f9fafb", border: "1.5px solid #e5e7eb",
              borderRadius: 8, padding: "5px 11px",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
              {time}
            </div>
          )}

          <button type="button" onClick={onRefresh} disabled={loading} className="btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              style={{ animation: loading ? "spin 0.8s linear infinite" : "none" }}>
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            {loading ? "Loading…" : "Refresh"}
          </button>

          <button type="button" onClick={onLogout} className="btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign out
          </button>

          <a href={mainSiteUrl} className="btn-primary" style={{ padding: "8px 16px", fontSize: 13, textDecoration: "none" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Main site
          </a>
        </div>
      </div>
    </header>
  );
}
