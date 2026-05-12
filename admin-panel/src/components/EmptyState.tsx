export default function EmptyState() {
  return (
    <div className="fade-in-up" style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "72px 24px", gap: 14,
      backgroundColor: "#ffffff",
    }}>
      <div style={{
        width: 68, height: 68, borderRadius: "50%",
        background: "#fff0f2", border: "1.5px solid #ffd6db",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#e60023" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: "#0f0f0f", margin: "0 0 6px" }}>
          No submissions found
        </p>
        <p style={{ fontSize: 13, color: "#6b7280", margin: 0, maxWidth: 290, lineHeight: 1.6 }}>
          Contact form submissions will appear here once visitors start sending messages.
        </p>
      </div>
    </div>
  );
}
