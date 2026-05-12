"use client";

import { useState } from "react";

type Row = {
  id: number;
  name: string;
  email: string;
  phone: string;
  goal: string;
  message: string;
  created_at: string;
};

interface SubmissionsTableProps {
  rows: Row[];
  sortKey: keyof Row;
  sortDir: "asc" | "desc";
  onSort: (key: keyof Row) => void;
}

function goalBadgeClass(goal: string): string {
  const k = goal.toLowerCase().split(/[\s_-]/)[0];
  const map: Record<string, string> = {
    work: "badge-red", study: "badge-blue", language: "badge-green",
    culture: "badge-amber", visa: "badge-purple", career: "badge-amber",
    jlpt: "badge-green",
  };
  return map[k] ?? "badge-gray";
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
      stroke={active ? "#e60023" : "currentColor"} strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"
      style={{ marginLeft: 4, opacity: active ? 1 : 0.3 }}>
      {dir === "asc" ? <polyline points="18 15 12 9 6 15" /> : <polyline points="6 9 12 15 18 9" />}
    </svg>
  );
}

function MessageCell({ message }: { message: string }) {
  const [expanded, setExpanded] = useState(false);
  if (!message || message === "—") return <span style={{ color: "#d1d5db" }}>—</span>;
  const long = message.length > 80;
  return (
    <span>
      <span style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", color: "#6b7280", lineHeight: 1.55, fontSize: 12 }}>
        {!expanded && long ? message.slice(0, 80) + "…" : message}
      </span>
      {long && (
        <button type="button" onClick={() => setExpanded((p) => !p)}
          style={{ marginLeft: 6, background: "none", border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700, color: "#e60023", padding: 0, fontFamily: "inherit" }}>
          {expanded ? "Less" : "More"}
        </button>
      )}
    </span>
  );
}

const COLS: { key: keyof Row; label: string; sortable: boolean }[] = [
  { key: "created_at", label: "Date", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: false },
  { key: "phone", label: "Phone", sortable: false },
  { key: "goal", label: "Goal", sortable: true },
  { key: "message", label: "Message", sortable: false },
];

export default function SubmissionsTable({ rows, sortKey, sortDir, onSort }: SubmissionsTableProps) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="data-table">
        <thead>
          <tr>
            {COLS.map((col) => (
              <th key={col.key} className={sortKey === col.key ? "sort-active" : ""}
                onClick={() => col.sortable && onSort(col.key)}
                style={{ cursor: col.sortable ? "pointer" : "default" }}>
                <span style={{ display: "inline-flex", alignItems: "center" }}>
                  {col.label}
                  {col.sortable && <SortIcon active={sortKey === col.key} dir={sortKey === col.key ? sortDir : "desc"} />}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id} className="fade-in-up" style={{ animationDelay: `${i * 0.025}s` }}>
              {/* Date */}
              <td style={{ whiteSpace: "nowrap" }}>
                <div className="tooltip-wrap" style={{ display: "inline-block" }}>
                  <span style={{ fontSize: 12, color: "#9ca3af" }}>{timeAgo(r.created_at)}</span>
                  <span className="tooltip">
                    {new Date(r.created_at).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </td>
              {/* Name */}
              <td>
                <span style={{ fontWeight: 600, fontSize: 13, color: "#0f0f0f" }}>{r.name}</span>
              </td>
              {/* Email */}
              <td>
                <a href={`mailto:${r.email}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "#e60023", textDecoration: "none", fontWeight: 500 }}
                  onMouseOver={(e) => (e.currentTarget.style.textDecoration = "underline")}
                  onMouseOut={(e) => (e.currentTarget.style.textDecoration = "none")}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {r.email}
                </a>
              </td>
              {/* Phone */}
              <td>
                <span style={{ fontSize: 12, color: "#374151", whiteSpace: "nowrap" }}>{r.phone || "—"}</span>
              </td>
              {/* Goal */}
              <td>
                {r.goal
                  ? <span className={`badge ${goalBadgeClass(r.goal)}`}>{r.goal}</span>
                  : <span style={{ color: "#d1d5db" }}>—</span>
                }
              </td>
              {/* Message */}
              <td style={{ maxWidth: 280 }}>
                <MessageCell message={r.message || "—"} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
