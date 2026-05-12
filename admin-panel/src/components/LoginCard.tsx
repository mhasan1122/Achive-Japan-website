"use client";

import { useState } from "react";

interface LoginCardProps {
  username: string;
  password: string;
  loginError: string | null;
  loginSubmitting: boolean;
  onUsernameChange: (v: string) => void;
  onPasswordChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  mainSiteUrl: string;
}

export default function LoginCard({
  username, password, loginError, loginSubmitting,
  onUsernameChange, onPasswordChange, onSubmit, mainSiteUrl,
}: LoginCardProps) {
  const [showPass, setShowPass] = useState(false);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      backgroundColor: "#f3f4f6",
    }}>
      {/* Left red panel */}
      <div style={{
        width: 420,
        flexShrink: 0,
        background: "#e60023",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "52px 48px",
      }} className="hide-mobile">
        {/* Brand mark */}
        <div>
          <div style={{
            width: 46, height: 46,
            background: "rgba(255,255,255,0.15)",
            borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 32,
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h2 style={{ fontSize: 30, fontWeight: 800, color: "#fff", letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 14 }}>
            Achieve Japan<br />Admin Portal
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>
            Manage contact form submissions, track inquiries, and stay connected with prospective students.
          </p>
        </div>

        {/* Stats teaser */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 28 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 16 }}>
            Submission management
          </p>
          {[
            "Search & filter by goal or date",
            "One-click CSV export",
            "Instant refresh & live clock",
          ].map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right white panel */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        backgroundColor: "#ffffff",
      }}>
        {/* Mobile logo */}
        <div style={{ display: "none", textAlign: "center", marginBottom: 32 }} className="show-mobile">
          <div style={{ width: 44, height: 44, background: "#e60023", borderRadius: 10, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#1a1a1a" }}>Achieve Japan Admin</h1>
        </div>

        <div style={{ width: "100%", maxWidth: 380 }} className="fade-in-up">
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.025em", color: "#0f0f0f", marginBottom: 6 }}>
              Sign in
            </h1>
            <p style={{ fontSize: 14, color: "#6b7280" }}>
              Enter your admin credentials to continue.
            </p>
          </div>

          {/* Error */}
          {loginError && (
            <div role="alert" style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "#fff0f2", border: "1.5px solid #ffd6db",
              borderRadius: 8, padding: "11px 14px", marginBottom: 20,
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c00020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span style={{ fontSize: 13, color: "#c00020", fontWeight: 500 }}>{loginError}</span>
            </div>
          )}

          <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Username */}
            <div>
              <label htmlFor="admin-username" style={{
                display: "block", fontSize: 12, fontWeight: 700,
                color: "#374151", letterSpacing: "0.06em",
                textTransform: "uppercase", marginBottom: 7,
              }}>
                Username
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#9ca3af", display: "flex" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => onUsernameChange(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: 40 }}
                  placeholder="your-username"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="admin-password" style={{
                display: "block", fontSize: 12, fontWeight: 700,
                color: "#374151", letterSpacing: "0.06em",
                textTransform: "uppercase", marginBottom: 7,
              }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#9ca3af", display: "flex" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="admin-password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: 40, paddingRight: 44 }}
                  placeholder="••••••••"
                  required
                />
                <button type="button" tabIndex={-1} onClick={() => setShowPass((p) => !p)}
                  style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9ca3af", display: "flex", padding: 3, transition: "color 0.15s" }}
                  onMouseOver={(e) => (e.currentTarget.style.color = "#374151")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#9ca3af")}
                >
                  {showPass
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                  }
                </button>
              </div>
            </div>

            <button type="submit" disabled={loginSubmitting} className="btn-primary"
              style={{ width: "100%", padding: "13px 24px", fontSize: 15, marginTop: 4 }}>
              {loginSubmitting ? (
                <><span className="spinner" />&nbsp;Signing in…</>
              ) : (
                <>Sign in <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></>
              )}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: 24 }}>
            <a href={mainSiteUrl} style={{
              fontSize: 13, color: "#6b7280", textDecoration: "none",
              display: "inline-flex", alignItems: "center", gap: 5, transition: "color 0.15s",
            }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#e60023")}
              onMouseOut={(e) => (e.currentTarget.style.color = "#6b7280")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
              </svg>
              Back to main site
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
