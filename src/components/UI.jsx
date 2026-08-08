import { T, productColor, productDim } from "../styles/theme.js";

export const net = (r) => +((r.gross || 0) - (r.tare || 0)).toFixed(2);
export const fmtN = (n) => (+n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
export const fmtD = (d) => d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
export const fmtDShort = (d) => d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—";

export const Badge = ({ label, type = "accent", small = false }) => {
  const map = {
    accent:  { bg: T.accentBg,  color: T.accentText,  border: T.accentBorder  },
    success: { bg: T.successBg, color: T.successText, border: T.successBorder },
    warning: { bg: T.warningBg, color: T.warningText, border: T.warningBorder },
    danger:  { bg: T.dangerBg,  color: T.dangerText,  border: T.dangerBorder  },
    muted:   { bg: "rgba(255,255,255,0.06)", color: T.t2, border: T.b2 },
  };
  const s = map[type] || map.accent;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      fontSize: small ? 10 : 11, fontWeight: 500,
      padding: small ? "1px 6px" : "2px 8px",
      borderRadius: 4,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      letterSpacing: "0.03em", whiteSpace: "nowrap",
    }}>{label}</span>
  );
};

export const ProdBadge = ({ p, small = false }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    fontSize: small ? 10 : 11, fontWeight: 600,
    padding: small ? "1px 6px" : "2px 8px", borderRadius: 4,
    background: productDim(p),
    color: productColor(p),
    letterSpacing: "0.04em",
    border: `1px solid ${productColor(p)}22`,
  }}>
    <span style={{ width: 5, height: 5, borderRadius: "50%", background: productColor(p), display: "inline-block" }} />
    {p}
  </span>
);

export const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: T.bg2, borderRadius: T.radiusLg,
    border: `1px solid ${T.b2}`, padding: "16px 18px",
    cursor: onClick ? "pointer" : "default",
    transition: "border-color 0.15s",
    ...style,
  }}>{children}</div>
);

export const Th = ({ children, right }) => (
  <th style={{
    textAlign: right ? "right" : "left",
    padding: "9px 12px",
    color: T.t3, fontWeight: 500, fontSize: 11,
    borderBottom: `1px solid ${T.b2}`,
    letterSpacing: "0.05em", textTransform: "uppercase",
    whiteSpace: "nowrap",
  }}>{children}</th>
);

export const Td = ({ children, style = {}, mono, right }) => (
  <td style={{
    padding: "9px 12px",
    borderBottom: `1px solid ${T.b1}`,
    color: T.t2, fontSize: 13,
    fontFamily: mono ? T.fontMono : T.fontSans,
    textAlign: right ? "right" : "left",
    ...style,
  }}>{children}</td>
);

export const Btn = ({ children, onClick, type = "default", disabled, small, full, icon }) => {
  const styles = {
    primary: { bg: T.accent,   color: "#fff",     border: T.accent },
    success: { bg: T.success,  color: "#0a1510",  border: T.success },
    danger:  { bg: T.dangerBg, color: T.dangerText, border: T.dangerBorder },
    default: { bg: "transparent", color: T.t1,    border: T.b3 },
    ghost:   { bg: "transparent", color: T.t2,    border: "transparent" },
  };
  const s = styles[type] || styles.default;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
      padding: small ? "6px 12px" : "9px 18px",
      fontSize: small ? 12 : 13, fontWeight: 500,
      background: s.bg, color: disabled ? T.t3 : s.color,
      border: `1px solid ${disabled ? T.b1 : s.border}`,
      borderRadius: T.radius, cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      transition: "all 0.15s",
      width: full ? "100%" : "auto",
      fontFamily: T.fontSans,
      whiteSpace: "nowrap",
    }}>
      {icon && <span style={{ fontSize: 15 }}>{icon}</span>}
      {children}
    </button>
  );
};

export const Input = ({ label, value, onChange, type = "text", placeholder, style = {} }) => (
  <div style={{ ...style }}>
    {label && <label style={{ fontSize: 11, color: T.t3, display: "block", marginBottom: 5, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</label>}
    <input
      type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={{
        width: "100%", height: 36, padding: "0 10px",
        background: T.bg3, border: `1px solid ${T.b2}`, borderRadius: T.radius,
        color: T.t1, fontSize: 13, fontFamily: T.fontSans, outline: "none",
        boxSizing: "border-box",
      }}
    />
  </div>
);

export const Select = ({ label, value, onChange, options, style = {} }) => (
  <div style={{ ...style }}>
    {label && <label style={{ fontSize: 11, color: T.t3, display: "block", marginBottom: 5, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</label>}
    <select value={value} onChange={onChange} style={{
      width: "100%", height: 36, padding: "0 10px",
      background: T.bg3, border: `1px solid ${T.b2}`, borderRadius: T.radius,
      color: T.t1, fontSize: 13, fontFamily: T.fontSans, outline: "none",
      boxSizing: "border-box", cursor: "pointer",
    }}>
      {options.map(([v, l]) => <option key={v} value={v} style={{ background: T.bg2 }}>{l}</option>)}
    </select>
  </div>
);

export const SectionHeader = ({ title, subtitle, action }) => (
  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 600, color: T.t1, margin: 0, letterSpacing: "-0.02em" }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 13, color: T.t3, margin: "4px 0 0", fontWeight: 400 }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const StatBox = ({ label, value, sub, color }) => (
  <div style={{ textAlign: "center" }}>
    <div style={{ fontSize: 22, fontWeight: 600, color: color || T.t1, letterSpacing: "-0.02em" }}>{value}</div>
    <div style={{ fontSize: 11, color: T.t3, marginTop: 1, fontWeight: 500 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: T.t2, marginTop: 1 }}>{sub}</div>}
  </div>
);

export const Divider = ({ style = {} }) => (
  <div style={{ borderTop: `1px solid ${T.b1}`, margin: "12px 0", ...style }} />
);

export const Sparkline = ({ data, color, height = 32, width = 80 }) => {
  if (!data || !data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <circle cx={pts.split(" ").pop().split(",")[0]} cy={pts.split(" ").pop().split(",")[1]} r="2.5" fill={color} />
    </svg>
  );
};

export const Toast = ({ toast }) => {
  if (!toast) return null;
  const map = {
    success: { bg: T.successBg, color: T.successText, border: T.successBorder, icon: "✓" },
    warning: { bg: T.warningBg, color: T.warningText, border: T.warningBorder, icon: "⚠" },
    danger:  { bg: T.dangerBg,  color: T.dangerText,  border: T.dangerBorder,  icon: "✕" },
  };
  const s = map[toast.type] || map.success;
  return (
    <div style={{
      position: "fixed", top: 20, right: 20, zIndex: 999,
      display: "flex", alignItems: "center", gap: 10,
      padding: "12px 18px", borderRadius: T.radiusLg,
      background: T.bg2, border: `1px solid ${s.border}`,
      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      fontSize: 13, fontWeight: 500, color: s.color,
      maxWidth: 360,
      animation: "slideIn 0.2s ease",
    }}>
      <span style={{ fontSize: 16 }}>{s.icon}</span>
      {toast.msg}
    </div>
  );
};
