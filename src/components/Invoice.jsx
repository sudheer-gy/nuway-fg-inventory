import { useState } from "react";
import { T } from "../styles/theme.js";
import { CUSTOMERS } from "../data/mock.js";
import { net, fmtN, fmtD, Badge, ProdBadge, Card, Btn, Input, Th, Td, SectionHeader, Divider, StatBox } from "./UI.jsx";

export default function Invoice({ inv, setInv, sos, setSos, showToast }) {
  const [form, setForm] = useState({ soNum: "", invNum: "", invDate: "" });
  const [confirmed, setConfirmed] = useState(false);

  const soId = +form.soNum;
  const toInvoice = soId ? inv.filter(i => i.so === soId && i.inv === 0) : [];
  const soRecord = sos.find(s => s.id === soId);

  const handlePostIT = () => {
    if (!form.soNum || !form.invNum || !form.invDate) { showToast("Fill in all fields.", "danger"); return; }
    if (!toInvoice.length) { showToast("No cartons assigned to this S/O.", "warning"); return; }
    if (!confirmed) { setConfirmed(true); return; }

    setInv(prev => prev.filter(i => !(i.so === soId && i.inv === 0)));
    setSos(prev => prev.map(s => s.id === soId ? { ...s, status: "INVOICED" } : s));
    showToast(`${toInvoice.length} cartons invoiced on Invoice #${form.invNum}`);
    setForm({ soNum: "", invNum: "", invDate: "" });
    setConfirmed(false);
  };

  const invoicedNet = toInvoice.reduce((s, i) => s + net(i), 0);
  const invoicedGross = toInvoice.reduce((s, i) => s + i.gross, 0);

  return (
    <div>
      <SectionHeader
        title="Invoice"
        subtitle="POST IT — invoice a ship order and remove cartons from inventory"
      />

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 16 }}>

        {/* POST IT form */}
        <div>
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.t1, marginBottom: 4 }}>POST IT</div>
            <div style={{ fontSize: 12, color: T.t3, marginBottom: 16 }}>Invoice a ship order and remove all assigned cartons from inventory</div>

            <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
              <Input label="Ship order number" type="number" value={form.soNum}
                onChange={e => { setForm(p => ({ ...p, soNum: e.target.value })); setConfirmed(false); }}
                placeholder="e.g. 2121" />
              <Input label="Invoice number" type="number" value={form.invNum}
                onChange={e => setForm(p => ({ ...p, invNum: e.target.value }))}
                placeholder="e.g. 3600" />
              <Input label="Invoice date" type="date" value={form.invDate}
                onChange={e => setForm(p => ({ ...p, invDate: e.target.value }))} />
            </div>

            {soId > 0 && (
              <div style={{ marginBottom: 14 }}>
                {toInvoice.length > 0 ? (
                  <div style={{ padding: "12px 14px", background: T.accentBg, border: `1px solid ${T.accentBorder}`, borderRadius: T.radius }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <StatBox label="Cartons" value={toInvoice.length} color={T.accentText} />
                      <StatBox label="Net lbs" value={fmtN(invoicedNet)} color={T.accentText} />
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: "10px 14px", background: T.warningBg, border: `1px solid ${T.warningBorder}`, borderRadius: T.radius, fontSize: 12, color: T.warningText }}>
                    No cartons assigned to S/O #{soId}
                  </div>
                )}
              </div>
            )}

            {confirmed && toInvoice.length > 0 && (
              <div style={{ marginBottom: 12, padding: "10px 14px", background: T.dangerBg, border: `1px solid ${T.dangerBorder}`, borderRadius: T.radius, fontSize: 12, color: T.dangerText }}>
                ⚠ This will remove {toInvoice.length} cartons from inventory. Click POST IT again to confirm.
              </div>
            )}

            <button onClick={handlePostIT} disabled={!toInvoice.length} style={{
              width: "100%", padding: "12px",
              background: confirmed ? T.danger : T.accent,
              color: "#fff", border: "none",
              borderRadius: T.radius, cursor: toInvoice.length ? "pointer" : "not-allowed",
              fontSize: 14, fontWeight: 600, fontFamily: T.fontSans,
              opacity: toInvoice.length ? 1 : 0.4,
              transition: "background 0.15s",
            }}>
              {confirmed ? "⚠ Confirm POST IT" : "◈ POST IT — Invoice and remove"}
            </button>
          </Card>
        </div>

        {/* All ship orders */}
        <div>
          <div style={{ fontSize: 11, color: T.t3, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>All ship orders</div>
          {sos.map(s => {
            const cartons = inv.filter(i => i.so === s.id && i.inv === 0);
            const soNet = cartons.reduce((sm, i) => sm + net(i), 0);
            const isSelected = s.id === soId;
            return (
              <Card key={s.id} style={{
                marginBottom: 10, cursor: "pointer",
                borderLeft: isSelected ? `3px solid ${T.accent}` : `3px solid transparent`,
                background: isSelected ? T.accentBg : T.bg2,
              }} onClick={() => setForm(p => ({ ...p, soNum: String(s.id) }))}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontWeight: 600, fontSize: 15, color: T.t1 }}>S/O #{s.id}</span>
                      <Badge label={s.status} type={s.status === "OPEN" ? "warning" : "success"} small />
                    </div>
                    <div style={{ fontSize: 12, color: T.t3 }}>{CUSTOMERS[s.custKey]?.name} · {fmtD(s.date)}</div>
                    <div style={{ fontSize: 12, color: T.t3 }}>{s.po} · {s.via} · {s.collect}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 18, fontWeight: 600, color: cartons.length ? T.t1 : T.t3 }}>{cartons.length}</div>
                    <div style={{ fontSize: 11, color: T.t3 }}>cartons</div>
                    {cartons.length > 0 && <div style={{ fontSize: 11, color: T.t2, marginTop: 2 }}>{fmtN(soNet)} lbs net</div>}
                  </div>
                </div>

                {isSelected && cartons.length > 0 && (
                  <>
                    <Divider />
                    <div style={{ maxHeight: 200, overflowY: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                        <thead><tr>
                          <Th>Carton #</Th><Th>Product</Th><Th>Type/Size</Th><Th right>Gross</Th><Th right>Net</Th>
                        </tr></thead>
                        <tbody>
                          {cartons.map(r => (
                            <tr key={r.id}>
                              <Td mono style={{ fontSize: 11 }}>{r.carton}</Td>
                              <Td><ProdBadge p={r.product} small /></Td>
                              <Td>{r.typeSize}</Td>
                              <Td right>{r.gross}</Td>
                              <Td right style={{ fontWeight: 500 }}>{net(r).toFixed(2)}</Td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
