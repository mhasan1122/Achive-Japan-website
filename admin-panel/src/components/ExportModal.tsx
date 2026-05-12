"use client";

import { useEffect, useRef } from "react";

type Row = {
  id: number;
  name: string;
  email: string;
  phone: string;
  goal: string;
  message: string;
  created_at: string;
};

interface ExportModalProps {
  rows: Row[];
  totalRows: number;
  onConfirm: () => void;
  onCancel: () => void;
}

function StatChip({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      background: "#f9fafb", border: "1.5px solid #e5e7eb",
      borderRadius: 10, padding: "14px 20px", flex: "1 1 0", minWidth: 0,
    }}>
      <span style={{ fontSize: 22, fontWeight: 800, color, letterSpacing: "-0.02em" }}>{value}</span>
      <span style={{ fontSize: 11, fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 3 }}>{label}</span>
    </div>
  );
}

export default function ExportModal({ rows, totalRows, onConfirm, onCancel }: ExportModalProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  // Focus trap & ESC close
  useEffect(() => {
    cancelBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCancel(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const today = rows.filter((r) => new Date(r.created_at).toDateString() === new Date().toDateString()).length;
  const goalCounts: Record<string, number> = {};
  rows.forEach((r) => { if (r.goal) goalCounts[r.goal] = (goalCounts[r.goal] ?? 0) + 1; });
  const goalList = Object.entries(goalCounts).sort((a, b) => b[1] - a[1]);
  const exportDate = new Date().toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "long", day: "numeric" });
  const fileName = `achieve-japan-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
  const isFiltered = rows.length < totalRows;

  return (
    /* Backdrop */
    <div
      onClick={onCancel}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(15,15,15,0.45)",
        backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.18s ease",
      }}
    >
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}} @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Modal card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#ffffff",
          border: "1.5px solid #e5e7eb",
          borderRadius: 16,
          width: "100%", maxWidth: 480,
          boxShadow: "0 24px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)",
          animation: "slideUp 0.22s ease",
          overflow: "hidden",
        }}
      >
        {/* Red top bar */}
        <div style={{ height: 4, background: "#e60023" }} />

        {/* Header */}
        <div style={{ padding: "24px 28px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 11,
                background: "#fff0f2", border: "1.5px solid #ffd6db",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e60023" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#0f0f0f", letterSpacing: "-0.02em" }}>
                  Export Submissions
                </h2>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: "#9ca3af" }}>
                  CSV · Excel compatible · UTF-8
                </p>
              </div>
            </div>
            <button
              onClick={onCancel}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", padding: 4, display: "flex", borderRadius: 6, transition: "color 0.15s, background 0.15s" }}
              onMouseOver={(e) => { e.currentTarget.style.color = "#374151"; e.currentTarget.style.background = "#f3f4f6"; }}
              onMouseOut={(e) => { e.currentTarget.style.color = "#9ca3af"; e.currentTarget.style.background = "none"; }}
              aria-label="Close"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 10, padding: "20px 28px 0" }}>
          <StatChip label="Rows" value={rows.length} color="#e60023" />
          <StatChip label="Today" value={today} color="#0f0f0f" />
          <StatChip label="Goals" value={goalList.length} color="#374151" />
        </div>

        {/* File info */}
        <div style={{ margin: "18px 28px 0", background: "#f9fafb", border: "1.5px solid #e5e7eb", borderRadius: 10, padding: "14px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#374151", fontFamily: "monospace" }}>{fileName}</span>
          </div>
          {[
            ["Columns", "ID · Date · Name · Email · Phone · Goal · Message"],
            ["Export date", exportDate],
            ["Encoding", "UTF-8 with BOM (Excel ready)"],
            isFiltered ? ["Scope", `Filtered — ${rows.length} of ${totalRows} total`] : ["Scope", "All submissions"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", gap: 8, marginBottom: 5, fontSize: 12 }}>
              <span style={{ color: "#9ca3af", width: 82, flexShrink: 0 }}>{k}</span>
              <span style={{ color: "#374151", fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Goal breakdown */}
        {goalList.length > 0 && (
          <div style={{ margin: "14px 28px 0" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>
              Goal breakdown
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {goalList.map(([goal, count]) => (
                <span key={goal} style={{
                  fontSize: 11, fontWeight: 600, padding: "3px 10px",
                  borderRadius: 999, background: "#fff0f2", color: "#c00020",
                  border: "1px solid #ffd6db",
                }}>
                  {goal} <span style={{ opacity: 0.65 }}>({count})</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Filtered warning */}
        {isFiltered && (
          <div style={{ margin: "14px 28px 0", display: "flex", alignItems: "center", gap: 8, background: "#fffbeb", border: "1.5px solid #fde68a", borderRadius: 8, padding: "10px 14px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#92400e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span style={{ fontSize: 12, color: "#92400e", fontWeight: 500 }}>
              Active filters applied — only {rows.length} of {totalRows} submissions will be exported.
            </span>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, padding: "20px 28px 24px", justifyContent: "flex-end" }}>
          <button
            ref={cancelBtnRef}
            onClick={onCancel}
            style={{
              background: "#ffffff", border: "1.5px solid #e5e7eb", borderRadius: 8,
              padding: "10px 20px", fontSize: 14, fontWeight: 600, color: "#374151",
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = "#f3f4f6"; }}
            onMouseOut={(e) => { e.currentTarget.style.background = "#ffffff"; }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="btn-primary"
            style={{ padding: "10px 22px", fontSize: 14 }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CSV
          </button>
        </div>
      </div>
    </div>
  );
}
