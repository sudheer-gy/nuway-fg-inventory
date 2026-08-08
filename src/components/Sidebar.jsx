import { T, productColor } from "../styles/theme.js";
import { PRODUCTS, PRODUCT_META, TREND_DATA } from "../data/mock.js";
import { fmtN, Sparkline } from "./UI.jsx";

const NAV = [
  { id: "dashboard", label: "Dashboard",  icon: "▦" },
  { id: "post",      label: "Post",        icon: "⬆" },
  { id: "shipping",  label: "Shipping",    icon: "⊡" },
  { id: "invoice",   label: "Invoice",     icon: "◈" },
  { id: "inventory", label: "Inventory",   icon: "≡" },
  { id: "reports",   label: "Reports",     icon: "⊞" },
  { id: "scrap",     label: "Scrap",       icon: "⊗" },
];

export default function Sidebar({ tab, setTab, stats, pendingCount }) {
  const totalInventory = PRODUCTS.reduce((s, p) => s + (stats[p]?.count || 0), 0);

  return (
    <div style={{
      width: 220, minHeight: "100vh", flexShrink: 0,
      background: T.bg1, borderRight: `1px solid ${T.b2}`,
      display: "flex", flexDirection: "column",
      position: "sticky", top: 0, height: "100vh", overflowY: "auto",
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 18px 16px", borderBottom: `1px solid ${T.b1}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: "linear-gradient(135deg, #4F8EF7 0%, #1d4ed8 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 15, flexShrink: 0,
          }}>⬡</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.t1, letterSpacing: "-0.01em", lineHeight: 1.2 }}>NuWay FG</div>
            <div style={{ fontSize: 10, color: T.t3, letterSpacing: "0.02em" }}>Inventory System</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, padding: "6px 8px", background: T.bg2, borderRadius: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#2DD4A8", boxShadow: "0 0 6px #2DD4A8" }} />
          <span style={{ fontSize: 11, color: T.t3 }}>SQL Server</span>
          <span style={{ marginLeft: "auto", fontSize: 11, color: T.t2, fontWeight: 500 }}>{totalInventory.toLocaleString()} ctns</span>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: "10px 10px 0" }}>
        {NAV.map(n => {
          const active = tab === n.id;
          return (
            <button key={n.id} onClick={() => setTab(n.id)} style={{
              display: "flex", alignItems: "center", gap: 9, width: "100%",
              padding: "8px 10px", marginBottom: 2,
              background: active ? T.accentBg : "transparent",
              border: `1px solid ${active ? T.accentBorder : "transparent"}`,
              borderRadius: 7, cursor: "pointer", textAlign: "left",
              color: active ? T.accentText : T.t3,
              fontSize: 13, fontWeight: active ? 500 : 400,
              transition: "all 0.12s", position: "relative",
              fontFamily: T.fontSans,
            }}>
              <span style={{ fontSize: 14, opacity: active ? 1 : 0.7 }}>{n.icon}</span>
              {n.label}
              {n.id === "post" && pendingCount > 0 && (
                <span style={{
                  marginLeft: "auto", fontSize: 10, fontWeight: 600,
                  padding: "1px 6px", borderRadius: 10,
                  background: T.warningBg, color: T.warningText,
                  border: `1px solid ${T.warningBorder}`,
                }}>{pendingCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Live inventory */}
      <div style={{ padding: "16px 10px 10px", marginTop: "auto", borderTop: `1px solid ${T.b1}` }}>
        <div style={{ fontSize: 10, color: T.t3, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10, paddingLeft: 4 }}>
          Live inventory
        </div>
        {PRODUCTS.map(p => {
          const cnt = stats[p]?.count || 0;
          const maxCount = Math.max(...PRODUCTS.map(x => stats[x]?.count || 0), 1);
          const pct = cnt / maxCount;
          const color = productColor(p);
          return (
            <div key={p} style={{ marginBottom: 8, padding: "6px 8px", borderRadius: 6, cursor: "pointer" }}
              onClick={() => setTab("inventory")}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: T.t2, fontWeight: 500 }}>{p}</span>
                </div>
                <span style={{ fontSize: 11, color: T.t1, fontFamily: T.fontMono, fontWeight: 500 }}>
                  {cnt.toLocaleString()}
                </span>
              </div>
              <div style={{ height: 3, background: T.bg3, borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${pct * 100}%`,
                  background: color, borderRadius: 2,
                  opacity: 0.7,
                  transition: "width 0.5s ease",
                }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* User */}
      <div style={{ padding: "10px 12px 14px", borderTop: `1px solid ${T.b1}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: T.bg4, border: `1px solid ${T.b2}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, color: T.t2, fontWeight: 600, flexShrink: 0,
          }}>MF</div>
          <div>
            <div style={{ fontSize: 12, color: T.t1, fontWeight: 500 }}>Marlene F.</div>
            <div style={{ fontSize: 10, color: T.t3 }}>Operations</div>
          </div>
        </div>
      </div>
    </div>
  );
}
