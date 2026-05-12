"use client";

const ChevronDown = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

interface SearchBarProps {
  search: string;
  goalFilter: string;
  dateFilter: string;
  goals: string[];
  totalCount: number;
  filteredCount: number;
  onSearchChange: (v: string) => void;
  onGoalChange: (v: string) => void;
  onDateChange: (v: string) => void;
  onExport: () => void;
}

export default function SearchBar({
  search, goalFilter, dateFilter, goals,
  totalCount, filteredCount,
  onSearchChange, onGoalChange, onDateChange, onExport,
}: SearchBarProps) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
      {/* Search */}
      <div style={{ position: "relative", flex: "1 1 240px" }}>
        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#9ca3af", display: "flex" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-field"
          style={{ paddingLeft: 38, paddingTop: 9, paddingBottom: 9, fontSize: 13 }}
          placeholder="Search name, email, message…"
        />
        {search && (
          <button type="button" onClick={() => onSearchChange("")}
            style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9ca3af", display: "flex", padding: 3 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Goal filter */}
      <div style={{ position: "relative" }}>
        <select value={goalFilter} onChange={(e) => onGoalChange(e.target.value)} className="select-field" style={{ paddingRight: 30, minWidth: 130 }}>
          <option value="">All Goals</option>
          {goals.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <span style={{ position: "absolute", right: 9, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#9ca3af", display: "flex" }}>
          <ChevronDown />
        </span>
      </div>

      {/* Date filter */}
      <div style={{ position: "relative" }}>
        <select value={dateFilter} onChange={(e) => onDateChange(e.target.value)} className="select-field" style={{ paddingRight: 30, minWidth: 120 }}>
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
        <span style={{ position: "absolute", right: 9, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#9ca3af", display: "flex" }}>
          <ChevronDown />
        </span>
      </div>

      {/* Count */}
      <span style={{ fontSize: 12, color: "#9ca3af", whiteSpace: "nowrap" }}>
        {filteredCount === totalCount
          ? `${totalCount} submission${totalCount !== 1 ? "s" : ""}`
          : `${filteredCount} of ${totalCount}`}
      </span>

      <div style={{ flex: 1 }} />

      {/* Export */}
      <button type="button" onClick={onExport} className="btn-secondary">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Export CSV
      </button>
    </div>
  );
}
