import { useState } from "react";
import { T } from "../styles/theme.js";
import { PRODUCTS } from "../data/mock.js";
import { net, fmtN, Badge, ProdBadge, Btn, Input, Select, Th, Td, SectionHeader } from "./UI.jsx";

export default function InventoryScreen({ inv }) {
  const [fProd, setFProd] = useState("ALL");
  const [fStatus, setFStatus] = useState("ALL");
  const [search, setSearch] = useState("");
  const [sortCol, setSortCol] = useState("date");
  const [sortDir, setSortDir] = useState("desc");

  const filtered = inv.filter(i => {
    if (fProd !== "ALL" && i.product !== fProd) return false;
    if (fStatus === "AVAILABLE" && (i.so > 0 || i.inv > 0)) return false;
    if (fStatus === "ASSIGNED" && i.so === 0) return false;
    if (fStatus === "INVOICED" && i.inv === 0) return false;
    if (search) {
      const q = search.toLowerCase();
      return i.carton.includes(q) || i.product.toLowerCase().includes(q) || i.typeSize.toLowerCase().includes(q);
    }
    return true;
  }).sort((a, b) => {
    const dir = sortDir === "asc" ? 1 : -1;
    if (sortCol === "date") return dir * (new Date(a.date) - new Date(b.date));
    if (sortCol === "gross") return dir * (a.gross - b.gross);
    if (sortCol === "net") return dir * (net(a) - net(b));
    if (sortCol === "carton") return dir * a.carton.localeCompare(b.carton);
    return 0;
  });

  const totalNet = filtered.reduce((s, i) => s + net(i), 0);
  const totalGross = filtered.reduce((s, i) => s + i.gross, 0);

  const handleSort = (col) => {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("desc"); }
  };

  const SortTh = ({ col, children, right }) => (
    <th onClick={() => handleSort(col)} style={{
      textAlign: right ? "right" : "left", padding: "9px 12px",
      color: sortCol === col ? T.accentText : T.t3,
      fontWeight: 500, fontSize: 11,
      borderBottom: `1px solid ${T.b2}`,
      letterSpacing: "0.05em", textTransform: "uppercase",
      cursor: "pointer", whiteSpace: "nowrap", userSelect: "none",
    }}>
      {children} {sortCol === col ? (sortDir === "asc" ? "↑" : "↓") : ""}
    </th>
  );

  return (
    <div>
      <SectionHeader
        title="Inventory"
        subtitle={`${filtered.length.toLocaleString()} cartons · ${fmtN(totalNet)} lbs net`}
        action={
          <Btn icon="⬇" small>Export CSV</Btn>
        }
      />

      <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "flex-end" }}>
        <Input
          label="Search"
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Carton #, product, type/size..."
          style={{ width: 260 }}
        />
        <Select label="Product" value={fProd} onChange={e => setFProd(e.target.value)}
          options={[["ALL", "All products"], ...PRODUCTS.map(p => [p, p])]}
          style={{ width: 160 }} />
        <Select label="Status" value={fStatus} onChange={e => setFStatus(e.target.value)}
          options={[["ALL","All"],["AVAILABLE","Available"],["ASSIGNED","Assigned to S/O"],["INVOICED","Invoiced"]]}
          style={{ width: 180 }} />
        <div style={{ marginLeft: "auto", display: "flex", gap: 14, alignItems: "flex-end", paddingBottom: 2 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: T.t1 }}>{filtered.length.toLocaleString()}</div>
            <div style={{ fontSize: 11, color: T.t3 }}>cartons</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: T.accentText }}>{fmtN(totalNet)}</div>
            <div style={{ fontSize: 11, color: T.t3 }}>lbs net</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: T.t2 }}>{fmtN(totalGross)}</div>
            <div style={{ fontSize: 11, color: T.t3 }}>lbs gross</div>
          </div>
        </div>
      </div>

      <div style={{ borderRadius: T.radiusLg, border: `1px solid ${T.b2}`, overflow: "hidden" }}>
        <div style={{ maxHeight: "calc(100vh - 300px)", overflowY: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead style={{ background: T.bg2, position: "sticky", top: 0, zIndex: 1 }}>
              <tr>
                <SortTh col="date">Date</SortTh>
                <Th>Product</Th>
                <Th>Type/Size</Th>
                <SortTh col="carton">Carton #</SortTh>
                <Th>Pallet</Th>
                <SortTh col="gross" right>Gross</SortTh>
                <Th right>Tare</Th>
                <SortTh col="net" right>Net</SortTh>
                <Th>S/O #</Th>
                <Th>Run #1</Th>
                <Th>M/R #1</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={12} style={{ padding: "48px", textAlign: "center", color: T.t3, fontSize: 14, background: T.bg1 }}>
                  No inventory records match your filters
                </td></tr>
              ) : filtered.map((r, idx) => (
                <tr key={r.id} style={{ background: idx % 2 === 0 ? T.bg1 : T.bg0 }}>
                  <Td style={{ fontSize: 11, color: T.t3 }}>{r.date}</Td>
                  <Td><ProdBadge p={r.product} small /></Td>
                  <Td>{r.typeSize}</Td>
                  <Td mono style={{ fontSize: 11, color: T.t1 }}>{r.carton}</Td>
                  <Td mono style={{ fontSize: 11 }}>{r.pallet || "—"}</Td>
                  <Td right>{r.gross.toFixed(2)}</Td>
                  <Td right>{r.tare.toFixed(2)}</Td>
                  <Td right style={{ fontWeight: 500, color: T.t1 }}>{net(r).toFixed(2)}</Td>
                  <Td mono style={{ fontSize: 11 }}>{r.so || "—"}</Td>
                  <Td mono style={{ fontSize: 11 }}>{r.run1 || "—"}</Td>
                  <Td mono style={{ fontSize: 11 }}>{r.mr1 || "—"}</Td>
                  <Td>
                    {r.inv > 0
                      ? <Badge label="Invoiced" type="muted" small />
                      : r.so > 0
                        ? <Badge label="Assigned" type="warning" small />
                        : <Badge label="Available" type="success" small />}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
