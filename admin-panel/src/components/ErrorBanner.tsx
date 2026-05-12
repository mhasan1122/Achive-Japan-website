interface ErrorBannerProps {
  message: string;
}

export default function ErrorBanner({ message }: ErrorBannerProps) {
  return (
    <div role="alert" className="fade-in-up" style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      background: "#fff0f2", border: "1.5px solid #ffd6db",
      borderRadius: 8, padding: "13px 16px", marginBottom: 20,
    }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c00020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p style={{ fontSize: 13, color: "#c00020", margin: 0, lineHeight: 1.6, fontWeight: 500 }}>{message}</p>
    </div>
  );
}
