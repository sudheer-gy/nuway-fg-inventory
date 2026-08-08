import { useState } from "react";
import { T } from "../styles/theme.js";
import { PRODUCTS } from "../data/mock.js";
import { net, fmtN, Badge, ProdBadge, Card, Btn, Input, Select, Th, Td, SectionHeader } from "./UI.jsx";

const REPORTS = [
  { id:"prod",     title:"Production report",           desc:"Daily carton summary by product and type/size — posted records only",            icon:"📋" },
  { id:"sqlrpt",   title:"Run SQL report",               desc:"All packed cartons from packing scale, regardless of post status",               icon:"🗄" },
  { id:"sopallet", title:"S/O pallet printout",          desc:"Packing list for a ship order grouped by pallet number",                        icon:"🖨" },
  { id:"sorun",    title:"S/O run pallet printout",      desc:"Run and roll detail by pallet for a specific ship order",                       icon:"📑" },
  { id:"aged",     title:"Aged material report",         desc:"Inventory items older than a specified cutoff date, not yet shipped",            icon:"🕐" },
  { id:"onhand",   title:"Qty on hand summary",          desc:"Current available inventory grouped by type/size with totals",                  icon:"📊" },
  { id:"invoiced", title:"Invoiced material report",     desc:"History of all shipped and invoiced cartons within a date range",               icon:"📂" },
  { id:"bytype",   title:"By type/size & carton on hand",desc:"Full carton listing grouped by product and type/size with running totals",      icon:"≡"  },
];

export default function Reports({ inv, pl, sos }) {
  const [activeReport, setActiveReport] = useState(null);
  const [dateRange, setDateRange] = useState({ start: "2026-08-07", end: "2026-08-07" });
  const [soNum, setSoNum] = useState("");
  const [product, setProduct] = useState("ALL");

  const runReport = (id) => {
    setActiveReport(id);
  };

  const reportData = () => {
    if (!activeReport) return [];
    if (activeReport === "prod") {
      return inv.filter(i => i.date >= dateRange.start && i.date <= dateRange.end && (product === "ALL" || i.product === product));
    }
    if (activeReport === "sqlrpt") {
      return pl.filter(r => r.ts.slice(0,10) >= dateRange.start && r.ts.slice(0,10) <= dateRange.end && (product === "ALL" || r.product === product));
    }
    if (activeReport === "onhand") {
      return inv.filter(i => i.so === 0 && i.inv === 0);
    }
    if (activeReport === "sopallet" || activeReport === "sorun") {
      const soId = +soNum;
      return inv.filter(i => i.so === soId);
    }
    if (activeReport === "aged") {
      return inv.filter(i => i.date < dateRange.start && i.so === 0 && i.inv === 0);
    }
    return inv;
  };

  const data = reportData();
  const totalNet = data.reduce((s, i) => s + net(i), 0);
  const totalGross = data.reduce((s, i) => s + (i.gross || 0), 0);

  return (
    <div>
      <SectionHeader title="Reports" subtitle="Generate, view, and export inventory and shipping reports" />

      <div style={{ display: "grid", gridTemplateColumns: activeReport ? "300px 1fr" : "1fr", gap: 16 }}>

        <div>
          <div style={{ display: "grid", gridTemplateColumns: activeReport ? "1fr" : "repeat(4,1fr)", gap: 10 }}>
            {REPORTS.map(r => (
              <Card key={r.id} onClick={() => runReport(r.id)} style={{
                cursor: "pointer",
                borderLeft: activeReport === r.id ? `3px solid ${T.accent}` : `3px solid transparent`,
                background: activeReport === r.id ? T.accentBg : T.bg2,
                display: activeReport ? "flex" : "block",
                alignItems: "center", gap: 12,
                padding: activeReport ? "10px 14px" : "14px 16px",
              }}>
                <div style={{ fontSize: activeReport ? 20 : 28, marginBottom: activeReport ? 0 : 8 }}>{r.icon}</div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 13, color: T.t1, marginBottom: 2 }}>{r.title}</div>
                  {!activeReport && <div style={{ fontSize: 12, color: T.t3, lineHeight: 1.5 }}>{r.desc}</div>}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {activeReport && (
          <div>
            <Card style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.t1 }}>
                    {REPORTS.find(r => r.id === activeReport)?.title}
                  </div>
                  <div style={{ fontSize: 12, color: T.t3, marginTop: 2 }}>
                    {REPORTS.find(r => r.id === activeReport)?.desc}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn small icon="🖨">Print</Btn>
                  <Btn small icon="⬇">Export</Btn>
                  <Btn small onClick={() => setActiveReport(null)}>✕ Close</Btn>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
                {["prod","sqlrpt","aged","invoiced"].includes(activeReport) && <>
                  <Input label="Start date" type="date" value={dateRange.start} onChange={e => setDateRange(p=>({...p,start:e.target.value}))} style={{ width: 160 }} />
                  <Input label="End date" type="date" value={dateRange.end} onChange={e => setDateRange(p=>({...p,end:e.target.value}))} style={{ width: 160 }} />
                </>}
                {["sopallet","sorun"].includes(activeReport) && (
                  <Input label="S/O number" type="number" value={soNum} onChange={e => setSoNum(e.target.value)} placeholder="e.g. 2121" style={{ width: 160 }} />
                )}
                {["prod","sqlrpt"].includes(activeReport) && (
                  <Select label="Product" value={product} onChange={e => setProduct(e.target.value)}
                    options={[["ALL","All products"],...PRODUCTS.map(p=>[p,p])]} style={{ width: 160 }} />
                )}
              </div>
            </Card>

            {data.length === 0 ? (
              <div style={{ padding: "48px", textAlign: "center", color: T.t3, background: T.bg2, borderRadius: T.radiusLg, border: `1px solid ${T.b2}` }}>
                No data for selected criteria
              </div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 14 }}>
                  <Card style={{ padding: "12px 16px" }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: T.t1 }}>{data.length.toLocaleString()}</div>
                    <div style={{ fontSize: 11, color: T.t3 }}>Total cartons</div>
                  </Card>
                  <Card style={{ padding: "12px 16px" }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: T.t1 }}>{fmtN(totalGross)}</div>
                    <div style={{ fontSize: 11, color: T.t3 }}>Total gross lbs</div>
                  </Card>
                  <Card style={{ padding: "12px 16px" }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: T.accentText }}>{fmtN(totalNet)}</div>
                    <div style={{ fontSize: 11, color: T.t3 }}>Total net lbs</div>
                  </Card>
                </div>

                <div style={{ borderRadius: T.radiusLg, border: `1px solid ${T.b2}`, overflow: "hidden", maxHeight: "calc(100vh - 420px)", overflowY: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                    <thead style={{ background: T.bg2, position: "sticky", top: 0 }}>
                      <tr>
                        <Th>Date</Th>
                        <Th>Product</Th>
                        <Th>Type/Size</Th>
                        <Th>Carton #</Th>
                        <Th right>Gross</Th>
                        <Th right>Tare</Th>
                        <Th right>Net</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((r, idx) => (
                        <tr key={r.id || idx} style={{ background: idx % 2 === 0 ? T.bg1 : T.bg0 }}>
                          <Td style={{ fontSize: 11 }}>{r.date || r.ts?.slice(0,10)}</Td>
                          <Td><ProdBadge p={r.product} small /></Td>
                          <Td>{r.typeSize}</Td>
                          <Td mono style={{ fontSize: 11, color: T.t1 }}>{r.carton}</Td>
                          <Td right>{(r.gross||0).toFixed(2)}</Td>
                          <Td right>{(r.tare||0).toFixed(2)}</Td>
                          <Td right style={{ fontWeight: 500, color: T.t1 }}>{net(r).toFixed(2)}</Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
