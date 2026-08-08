import { T, productColor, productDim } from "../styles/theme.js";
import { PRODUCTS, NUFILM, NUWAY, PRODUCT_META, TREND_DATA, CUSTOMERS } from "../data/mock.js";
import { net, fmtN, fmtD, Badge, ProdBadge, Card, Sparkline, SectionHeader, Divider } from "./UI.jsx";

export default function Dashboard({ inv, pl, sos, stats, setTab }) {
  const totalCartons = PRODUCTS.reduce((s, p) => s + (stats[p]?.count || 0), 0);
  const totalNet = PRODUCTS.reduce((s, p) => s + (stats[p]?.net || 0), 0);
  const pendingPost = pl.filter(r => r.post === 0);
  const openSOs = sos.filter(s => s.status === "OPEN");

  const todayPacked = pl.filter(r => r.ts.startsWith("2026-08-07"));
  const todayByProduct = todayPacked.reduce((a, r) => {
    a[r.product] = (a[r.product] || 0) + 1;
    return a;
  }, {});

  return (
    <div>
      <SectionHeader
        title="Dashboard"
        subtitle="Live finished goods inventory across all products"
      />

      {/* Top KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Total cartons", value: totalCartons.toLocaleString(), icon: "📦", color: T.accentText },
          { label: "Total net weight", value: fmtN(totalNet) + " lbs", icon: "⚖", color: T.successText },
          { label: "Pending post", value: pendingPost.length, icon: "⏳", color: pendingPost.length ? T.warningText : T.t3 },
          { label: "Open ship orders", value: openSOs.length, icon: "🚚", color: openSOs.length ? T.t1 : T.t3 },
        ].map(k => (
          <div key={k.label} style={{
            background: T.bg2, borderRadius: T.radiusLg, border: `1px solid ${T.b2}`,
            padding: "14px 16px", display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{ fontSize: 22 }}>{k.icon}</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 600, color: k.color, letterSpacing: "-0.02em" }}>{k.value}</div>
              <div style={{ fontSize: 11, color: T.t3, marginTop: 1, fontWeight: 500 }}>{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Product cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8, marginBottom: 20 }}>
        {PRODUCTS.map(p => {
          const s = stats[p] || { count: 0, net: 0 };
          const color = productColor(p);
          const meta = PRODUCT_META[p];
          const trend = TREND_DATA[p] || [];
          const trendUp = trend.length >= 2 && trend[trend.length - 1] >= trend[trend.length - 2];
          return (
            <div key={p} onClick={() => setTab("inventory")} style={{
              background: T.bg2, borderRadius: T.radiusLg,
              border: `1px solid ${T.b2}`,
              borderTop: `3px solid ${color}`,
              padding: "12px 12px 10px",
              cursor: "pointer", transition: "border-color 0.15s",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: T.t3, letterSpacing: "0.06em" }}>{p}</div>
                <span style={{
                  fontSize: 9, padding: "1px 5px", borderRadius: 3,
                  background: productDim(p), color, fontWeight: 600,
                }}>{meta.label}</span>
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: T.t1, letterSpacing: "-0.03em", marginBottom: 2 }}>
                {s.count.toLocaleString()}
              </div>
              <div style={{ fontSize: 10, color: T.t3, marginBottom: 8 }}>{fmtN(s.net)} lbs</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <Sparkline data={trend} color={color} height={24} width={60} />
                <span style={{ fontSize: 10, color: trendUp ? T.successText : T.dangerText, fontWeight: 600 }}>
                  {trendUp ? "↑" : "↓"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>

        {/* Pending post */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: T.t2 }}>Pending to post</div>
            {pendingPost.length > 0 && (
              <Badge label={`${pendingPost.length} waiting`} type="warning" small />
            )}
          </div>
          {pendingPost.length === 0 ? (
            <div style={{ fontSize: 13, color: T.t3, padding: "8px 0", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: T.successText }}>✓</span> All cartons posted
            </div>
          ) : Object.entries(
            pendingPost.reduce((a, r) => { a[r.product] = (a[r.product] || 0) + 1; return a; }, {})
          ).map(([p, cnt]) => (
            <div key={p} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "6px 0", borderBottom: `1px solid ${T.b1}`, fontSize: 13,
            }}>
              <ProdBadge p={p} small />
              <span style={{ fontWeight: 500, color: T.warningText, fontSize: 12 }}>{cnt} cartons</span>
            </div>
          ))}
          {pendingPost.length > 0 && (
            <button onClick={() => setTab("post")} style={{
              marginTop: 10, width: "100%", padding: "7px", fontSize: 12,
              background: T.warningBg, color: T.warningText,
              border: `1px solid ${T.warningBorder}`, borderRadius: T.radius, cursor: "pointer",
              fontFamily: T.fontSans, fontWeight: 500,
            }}>Go to Post →</button>
          )}
        </Card>

        {/* Open ship orders */}
        <Card>
          <div style={{ fontSize: 12, fontWeight: 500, color: T.t2, marginBottom: 12 }}>Open ship orders</div>
          {openSOs.length === 0 ? (
            <div style={{ fontSize: 13, color: T.t3, padding: "8px 0" }}>No open orders</div>
          ) : openSOs.map(s => (
            <div key={s.id} style={{ padding: "8px 0", borderBottom: `1px solid ${T.b1}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <span style={{ fontWeight: 600, fontSize: 13, color: T.t1 }}>S/O #{s.id}</span>
                <Badge label="OPEN" type="warning" small />
              </div>
              <div style={{ fontSize: 11, color: T.t3 }}>
                {CUSTOMERS[s.custKey]?.name} · {fmtD(s.date)}
              </div>
              <div style={{ fontSize: 11, color: T.t3 }}>{s.lbs?.toLocaleString()} lbs req · {s.po}</div>
            </div>
          ))}
        </Card>

        {/* Today's production */}
        <Card>
          <div style={{ fontSize: 12, fontWeight: 500, color: T.t2, marginBottom: 12 }}>Today's production</div>
          {Object.keys(todayByProduct).length === 0 ? (
            <div style={{ fontSize: 13, color: T.t3, padding: "8px 0" }}>No activity today</div>
          ) : Object.entries(todayByProduct).map(([p, cnt]) => (
            <div key={p} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "6px 0", borderBottom: `1px solid ${T.b1}`, fontSize: 13,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: productColor(p) }} />
                <span style={{ color: T.t2 }}>{p}</span>
              </div>
              <span style={{ fontWeight: 500, color: T.successText, fontSize: 12 }}>{cnt} packed</span>
            </div>
          ))}

          <Divider />

          <div style={{ fontSize: 11, color: T.t3, marginBottom: 6, fontWeight: 500 }}>
            NuFilm vs NuWay split
          </div>
          {["NuFilm", "NuWay"].map(cat => {
            const prods = cat === "NuFilm" ? NUFILM : NUWAY;
            const total = prods.reduce((s, p) => s + (stats[p]?.count || 0), 0);
            const grandTotal = PRODUCTS.reduce((s, p) => s + (stats[p]?.count || 0), 0);
            const pct = grandTotal ? Math.round((total / grandTotal) * 100) : 0;
            return (
              <div key={cat} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: T.t2, marginBottom: 3 }}>
                  <span>{cat}</span>
                  <span>{pct}% · {total.toLocaleString()}</span>
                </div>
                <div style={{ height: 4, background: T.bg3, borderRadius: 2, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${pct}%`, borderRadius: 2,
                    background: cat === "NuFilm" ? "#9B72E6" : "#4F8EF7",
                    transition: "width 0.5s ease",
                  }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}
