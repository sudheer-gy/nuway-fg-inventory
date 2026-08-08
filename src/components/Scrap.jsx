import { useState } from "react";
import { T } from "../styles/theme.js";
import { net, fmtN, Badge, ProdBadge, Card, Btn, Input, Th, Td, SectionHeader } from "./UI.jsx";

export default function Scrap({ inv, setInv, showToast }) {
  const [form, setForm] = useState({ startCtn: "", endCtn: "", scrapDate: "" });
  const [preview, setPreview] = useState([]);
  const [scrapLog, setScrapLog] = useState([]);

  const handlePreview = () => {
    if (!form.startCtn || !form.endCtn) { showToast("Enter start and end carton numbers.", "warning"); return; }
    const toScrap = inv.filter(i =>
      i.carton >= form.startCtn && i.carton <= form.endCtn && i.inv === 0
    );
    if (!toScrap.length) { showToast("No cartons found in this range.", "warning"); return; }
    setPreview(toScrap);
  };

  const handleScrap = () => {
    if (!preview.length) return;
    if (!form.scrapDate) { showToast("Enter a scrap date.", "warning"); return; }
    const ids = preview.map(r => r.id);
    const log = preview.map(r => ({
      ...r, dateScrapped: form.scrapDate, status: "SCRAP"
    }));
    setInv(prev => prev.filter(i => !ids.includes(i.id)));
    setScrapLog(prev => [...log, ...prev]);
    showToast(`${preview.length} cartons marked as SCRAP and removed from inventory`);
    setPreview([]);
    setForm({ startCtn: "", endCtn: "", scrapDate: "" });
  };

  const scrapNet = preview.reduce((s, i) => s + net(i), 0);

  return (
    <div>
      <SectionHeader
        title="Scrap"
        subtitle="Mark cartons as scrapped and remove from inventory"
      />

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 16 }}>
        <div>
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: T.t1, marginBottom: 14 }}>Scrap carton range</div>
            <div style={{ display: "grid", gap: 10, marginBottom: 14 }}>
              <Input label="Start carton #" value={form.startCtn} onChange={e => setForm(p => ({ ...p, startCtn: e.target.value }))} placeholder="e.g. 4393320" />
              <Input label="End carton #" value={form.endCtn} onChange={e => setForm(p => ({ ...p, endCtn: e.target.value }))} placeholder="e.g. 4393325" />
              <Input label="Scrap date" type="date" value={form.scrapDate} onChange={e => setForm(p => ({ ...p, scrapDate: e.target.value }))} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn onClick={handlePreview} full>Preview cartons</Btn>
              <Btn type="danger" onClick={handleScrap} disabled={!preview.length} full>Mark as SCRAP</Btn>
            </div>
          </Card>

          {preview.length > 0 && (
            <Card style={{ background: T.dangerBg, borderColor: T.dangerBorder }}>
              <div style={{ fontSize: 12, color: T.dangerText, fontWeight: 500, marginBottom: 8 }}>⚠ Preview — will be removed</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: T.dangerText }}>{preview.length}</div>
                  <div style={{ fontSize: 11, color: T.t3 }}>cartons</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: T.dangerText }}>{fmtN(scrapNet)}</div>
                  <div style={{ fontSize: 11, color: T.t3 }}>lbs net</div>
                </div>
              </div>
            </Card>
          )}
        </div>

        <div>
          {preview.length > 0 && (
            <>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.t2, marginBottom: 10 }}>Cartons to be scrapped</div>
              <div style={{ borderRadius: T.radiusLg, border: `1px solid ${T.dangerBorder}`, overflow: "hidden", marginBottom: 20 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead style={{ background: T.dangerBg }}>
                    <tr><Th>Carton #</Th><Th>Product</Th><Th>Type/Size</Th><Th>Date</Th><Th right>Net</Th></tr>
                  </thead>
                  <tbody>
                    {preview.map(r => (
                      <tr key={r.id} style={{ background: T.bg1 }}>
                        <Td mono style={{ fontSize: 11, color: T.t1 }}>{r.carton}</Td>
                        <Td><ProdBadge p={r.product} small /></Td>
                        <Td>{r.typeSize}</Td>
                        <Td style={{ fontSize: 11 }}>{r.date}</Td>
                        <Td right style={{ fontWeight: 500 }}>{net(r).toFixed(2)}</Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {scrapLog.length > 0 && (
            <>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.t2, marginBottom: 10 }}>Scrap history</div>
              <div style={{ borderRadius: T.radiusLg, border: `1px solid ${T.b2}`, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead style={{ background: T.bg2 }}>
                    <tr>
                      <Th>Carton #</Th><Th>Product</Th><Th>Type/Size</Th>
                      <Th>Date produced</Th><Th>Date scrapped</Th><Th right>Net</Th><Th>Status</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {scrapLog.map((r, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? T.bg1 : T.bg0 }}>
                        <Td mono style={{ fontSize: 11, color: T.t1 }}>{r.carton}</Td>
                        <Td><ProdBadge p={r.product} small /></Td>
                        <Td>{r.typeSize}</Td>
                        <Td style={{ fontSize: 11 }}>{r.date}</Td>
                        <Td style={{ fontSize: 11 }}>{r.dateScrapped}</Td>
                        <Td right style={{ fontWeight: 500 }}>{net(r).toFixed(2)}</Td>
                        <Td><Badge label="SCRAP" type="danger" small /></Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {!preview.length && !scrapLog.length && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, background: T.bg2, borderRadius: T.radiusLg, border: `1px solid ${T.b2}` }}>
              <div style={{ textAlign: "center", color: T.t3 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>⊗</div>
                <div style={{ fontSize: 14 }}>Enter a carton range and preview to get started</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
