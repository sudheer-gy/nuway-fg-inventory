import { useState } from "react";
import { T } from "../styles/theme.js";
import { PRODUCTS } from "../data/mock.js";
import { net, fmtN, Badge, ProdBadge, Card, Btn, Input, Select, Th, Td, SectionHeader } from "./UI.jsx";

export default function Post({ pl, inv, setPl, setInv, showToast }) {
  const [dateRange, setDateRange] = useState({ start: "2026-08-07", end: "2026-08-07" });
  const [product, setProduct] = useState("ALL");

  const pending = pl.filter(r => {
    if (r.post !== 0) return false;
    const d = r.ts.slice(0, 10);
    return d >= dateRange.start && d <= dateRange.end && (product === "ALL" || r.product === product);
  });

  const pendingNet = pending.reduce((s, r) => s + (r.gross - r.tare), 0);

  const handlePost = () => {
    if (!pending.length) { showToast("No records in this date range.", "warning"); return; }
    setPl(prev => prev.map(r => pending.find(p => p.id === r.id) ? { ...r, post: 1 } : r));
    const newRecs = pending.map((r, i) => ({
      id: Date.now() + i, date: r.ts.slice(0, 10),
      product: r.product, typeSize: r.typeSize,
      carton: String(r.carton), pallet: 0,
      gross: r.gross, tare: r.tare, so: 0, inv: 0,
      run1: 0, mr1: 0,
    }));
    setInv(prev => [...prev, ...newRecs]);
    showToast(`${pending.length} cartons posted to SQL Server`);
  };

  const byProduct = pl.reduce((a, r) => {
    if (!a[r.product]) a[r.product] = { posted: 0, pending: 0 };
    if (r.post === 1) a[r.product].posted++;
    else a[r.product].pending++;
    return a;
  }, {});

  return (
    <div>
      <SectionHeader
        title="Post production"
        subtitle="Export packed cartons from the packing scale to SQL Server"
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16, marginBottom: 20 }}>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 500, color: T.t1, marginBottom: 14 }}>Date range and filter</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
            <Input label="Start date" type="date" value={dateRange.start} onChange={e => setDateRange(p => ({ ...p, start: e.target.value }))} />
            <Input label="End date" type="date" value={dateRange.end} onChange={e => setDateRange(p => ({ ...p, end: e.target.value }))} />
            <Select label="Product" value={product} onChange={e => setProduct(e.target.value)}
              options={[["ALL", "All products"], ...PRODUCTS.map(p => [p, p])]} />
          </div>

          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 16px", borderRadius: T.radius,
            background: pending.length ? T.accentBg : T.bg3,
            border: `1px solid ${pending.length ? T.accentBorder : T.b2}`,
            marginBottom: 0,
          }}>
            <div>
              <span style={{ fontSize: 22, fontWeight: 700, color: pending.length ? T.accentText : T.t3 }}>
                {pending.length}
              </span>
              <span style={{ fontSize: 13, color: T.t2, marginLeft: 8 }}>cartons ready</span>
              {pending.length > 0 && (
                <span style={{ fontSize: 12, color: T.t3, marginLeft: 8 }}>· {fmtN(pendingNet)} lbs net</span>
              )}
            </div>
            <Btn type="primary" onClick={handlePost} disabled={!pending.length} icon="⬆">
              Post to SQL Server
            </Btn>
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 13, fontWeight: 500, color: T.t1, marginBottom: 14 }}>Product summary</div>
          {PRODUCTS.map(p => {
            const s = byProduct[p] || { posted: 0, pending: 0 };
            return (
              <div key={p} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: `1px solid ${T.b1}`, fontSize: 12 }}>
                <ProdBadge p={p} small />
                <div style={{ display: "flex", gap: 8 }}>
                  {s.pending > 0 && <span style={{ color: T.warningText, fontWeight: 500 }}>{s.pending} pending</span>}
                  {s.posted > 0 && <span style={{ color: T.t3 }}>{s.posted} posted</span>}
                  {!s.pending && !s.posted && <span style={{ color: T.t4 }}>—</span>}
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      <div style={{ fontSize: 13, fontWeight: 500, color: T.t2, marginBottom: 10 }}>Packing label records</div>
      <div style={{ borderRadius: T.radiusLg, border: `1px solid ${T.b2}`, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead style={{ background: T.bg2 }}>
            <tr>
              <Th>Carton #</Th>
              <Th>Product</Th>
              <Th>Type/Size</Th>
              <Th>Packed at</Th>
              <Th right>Gross</Th>
              <Th right>Tare</Th>
              <Th right>Net</Th>
              <Th>Scale</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {pl.map(r => {
              const d = r.ts.slice(0, 10);
              const inRange = d >= dateRange.start && d <= dateRange.end;
              const matches = product === "ALL" || r.product === product;
              const isSelected = r.post === 0 && inRange && matches;
              return (
                <tr key={r.id} style={{
                  background: isSelected ? `${T.accentBg}` : T.bg1,
                  opacity: r.post === 1 ? 0.45 : 1,
                  borderLeft: isSelected ? `2px solid ${T.accent}` : "2px solid transparent",
                }}>
                  <Td mono style={{ color: T.t1, fontSize: 12 }}>{r.carton}</Td>
                  <Td><ProdBadge p={r.product} small /></Td>
                  <Td>{r.typeSize}</Td>
                  <Td mono style={{ fontSize: 11 }}>{r.ts}</Td>
                  <Td right>{r.gross}</Td>
                  <Td right>{r.tare}</Td>
                  <Td right style={{ fontWeight: 500, color: T.t1 }}>{(r.gross - r.tare).toFixed(2)}</Td>
                  <Td>{r.scale}</Td>
                  <Td>
                    {r.post === 1
                      ? <Badge label="Posted" type="success" small />
                      : isSelected
                        ? <Badge label="Ready" type="accent" small />
                        : <Badge label="Pending" type="warning" small />}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
