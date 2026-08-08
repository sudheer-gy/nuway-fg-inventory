import { useState } from "react";
import { T } from "../styles/theme.js";
import { NUFILM, CUSTOMERS } from "../data/mock.js";
import { net, fmtN, fmtD, Badge, ProdBadge, Card, Btn, Input, Select, Th, Td, SectionHeader, Divider, StatBox } from "./UI.jsx";

export default function Shipping({ inv, setInv, sos, setSos, showToast }) {
  const [selSO, setSelSO] = useState(null);
  const [form, setForm] = useState({ id: "", custKey: "SENCOL", date: "", collect: "COLLECT", po: "", via: "", lbs: "", typeSize: "" });
  const [showForm, setShowForm] = useState(false);

  const assigned = selSO ? inv.filter(i => i.so === selSO) : [];
  const so = sos.find(s => s.id === selSO);

  const handleCreate = () => {
    if (!form.id || !form.date) { showToast("S/O number and date are required.", "danger"); return; }
    const newSO = {
      id: +form.id, custKey: form.custKey, date: form.date,
      collect: form.collect, po: form.po, via: form.via,
      status: "OPEN", lbs: +form.lbs || 0, addrNum: 1,
    };
    setSos(p => [...p, newSO]);
    setSelSO(newSO.id);
    setShowForm(false);
    showToast(`S/O #${newSO.id} created`);
    setForm({ id: "", custKey: "SENCOL", date: "", collect: "COLLECT", po: "", via: "", lbs: "", typeSize: "" });
  };

  const handleAutoAssign = () => {
    if (!so) return;
    let cum = 0; const ids = [];
    const avail = inv.filter(i => i.so === 0 && i.inv === 0 && NUFILM.includes(i.product))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    for (const r of avail) {
      if (cum >= so.lbs) break;
      ids.push(r.id); cum += net(r);
    }
    if (!ids.length) { showToast("No available NuFilm inventory to assign.", "warning"); return; }
    setInv(prev => prev.map(r => ids.includes(r.id) ? { ...r, so: so.id } : r));
    showToast(`${ids.length} cartons assigned to S/O #${so.id}`);
  };

  const handleDeassign = () => {
    setInv(prev => prev.map(i => i.so === selSO ? { ...i, so: 0 } : i));
    showToast(`Cartons removed from S/O #${selSO}`);
  };

  const assignedNet = assigned.reduce((s, i) => s + net(i), 0);
  const assignedGross = assigned.reduce((s, i) => s + i.gross, 0);

  return (
    <div>
      <SectionHeader
        title="Shipping"
        subtitle="Create ship orders and assign cartons from inventory"
        action={<Btn icon="+" onClick={() => setShowForm(p => !p)}>New ship order</Btn>}
      />

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 16 }}>

        {/* Left: ship order list */}
        <div>
          {showForm && (
            <Card style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: T.t1, marginBottom: 12 }}>New ship order</div>
              <div style={{ display: "grid", gap: 10 }}>
                <Input label="S/O number" type="number" value={form.id} onChange={e => setForm(p => ({ ...p, id: e.target.value }))} placeholder="e.g. 2122" />
                <Select label="Customer" value={form.custKey} onChange={e => setForm(p => ({ ...p, custKey: e.target.value }))}
                  options={Object.entries(CUSTOMERS).map(([k, v]) => [k, v.name])} />
                <Input label="Ship date" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <Select label="Collect/Prepaid" value={form.collect} onChange={e => setForm(p => ({ ...p, collect: e.target.value }))}
                    options={[["COLLECT","COLLECT"],["PREPAID","PREPAID"]]} />
                  <Input label="Ship via" value={form.via} onChange={e => setForm(p => ({ ...p, via: e.target.value }))} placeholder="e.g. ABF" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <Input label="P.O. number" value={form.po} onChange={e => setForm(p => ({ ...p, po: e.target.value }))} placeholder="#10633" />
                  <Input label="Lbs required" type="number" value={form.lbs} onChange={e => setForm(p => ({ ...p, lbs: e.target.value }))} placeholder="8500" />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn type="primary" onClick={handleCreate} full>Create</Btn>
                  <Btn onClick={() => setShowForm(false)} full>Cancel</Btn>
                </div>
              </div>
            </Card>
          )}

          <div style={{ fontSize: 11, color: T.t3, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>Ship orders</div>
          {sos.map(s => (
            <div key={s.id} onClick={() => setSelSO(s.id)} style={{
              padding: "11px 13px", marginBottom: 6, borderRadius: T.radius, cursor: "pointer",
              border: selSO === s.id ? `1px solid ${T.accentBorder}` : `1px solid ${T.b1}`,
              background: selSO === s.id ? T.accentBg : T.bg2,
              transition: "all 0.12s",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 14, color: T.t1 }}>S/O #{s.id}</span>
                <Badge label={s.status} type={s.status === "OPEN" ? "warning" : "success"} small />
              </div>
              <div style={{ fontSize: 11, color: T.t3 }}>{CUSTOMERS[s.custKey]?.name}</div>
              <div style={{ fontSize: 11, color: T.t3 }}>{fmtD(s.date)} · {s.lbs?.toLocaleString()} lbs req</div>
              <div style={{ fontSize: 11, color: T.t3 }}>{s.po} · {s.via}</div>
            </div>
          ))}
        </div>

        {/* Right: assigned cartons */}
        <div>
          {!selSO ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, background: T.bg2, borderRadius: T.radiusLg, border: `1px solid ${T.b2}` }}>
              <div style={{ textAlign: "center", color: T.t3 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>⊡</div>
                <div style={{ fontSize: 14 }}>Select a ship order to manage cartons</div>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: T.t1 }}>
                  S/O #{selSO} — {CUSTOMERS[so?.custKey]?.name}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn type="primary" icon="⚡" onClick={handleAutoAssign} small>Auto assign</Btn>
                  <Btn icon="✕" onClick={handleDeassign} small>Deassign all</Btn>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
                <Card style={{ padding: "12px 14px" }}>
                  <StatBox label="Cartons" value={assigned.length} />
                </Card>
                <Card style={{ padding: "12px 14px" }}>
                  <StatBox label="Gross lbs" value={fmtN(assignedGross)} />
                </Card>
                <Card style={{ padding: "12px 14px" }}>
                  <StatBox label="Net lbs" value={fmtN(assignedNet)} color={T.accentText} />
                </Card>
                <Card style={{ padding: "12px 14px" }}>
                  <StatBox label="Lbs req" value={fmtN(so?.lbs || 0)} />
                </Card>
              </div>

              <div style={{ borderRadius: T.radiusLg, border: `1px solid ${T.b2}`, overflow: "hidden", maxHeight: 420, overflowY: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead style={{ background: T.bg2, position: "sticky", top: 0 }}>
                    <tr>
                      <Th>Carton #</Th>
                      <Th>Product</Th>
                      <Th>Type/Size</Th>
                      <Th>Date</Th>
                      <Th>Pallet</Th>
                      <Th right>Gross</Th>
                      <Th right>Net</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {assigned.length === 0 ? (
                      <tr><td colSpan={7} style={{ padding: "32px", textAlign: "center", color: T.t3, fontSize: 13, background: T.bg1 }}>
                        No cartons assigned — click Auto assign or add manually
                      </td></tr>
                    ) : assigned.map(r => (
                      <tr key={r.id} style={{ background: T.bg1 }}>
                        <Td mono style={{ fontSize: 11, color: T.t1 }}>{r.carton}</Td>
                        <Td><ProdBadge p={r.product} small /></Td>
                        <Td>{r.typeSize}</Td>
                        <Td style={{ fontSize: 11 }}>{r.date}</Td>
                        <Td style={{ fontSize: 11 }}>{r.pallet || "—"}</Td>
                        <Td right>{r.gross}</Td>
                        <Td right style={{ fontWeight: 500, color: T.t1 }}>{net(r).toFixed(2)}</Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
