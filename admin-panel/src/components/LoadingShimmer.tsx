export default function LoadingShimmer() {
  return (
    <div style={{ padding: 0, backgroundColor: "#ffffff" }}>
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="fade-in-up" style={{
          display: "flex", gap: 16,
          borderBottom: "1px solid #f3f4f6",
          padding: "15px 16px",
          animationDelay: `${i * 0.06}s`,
        }}>
          {[90, 110, 160, 75, 65, 130].map((w, j) => (
            <div key={j} className="shimmer" style={{ width: w, height: 13, flexShrink: 0 }} />
          ))}
        </div>
      ))}
    </div>
  );
}
