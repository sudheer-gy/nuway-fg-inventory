import { useState, useCallback } from "react";
import { T } from "./styles/theme.js";
import { PRODUCTS } from "./data/mock.js";
import { MOCK_INVENTORY, MOCK_PACKING_LABELS, MOCK_SHIP_ORDERS } from "./data/mock.js";
import { net, Toast } from "./components/UI.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Post from "./components/Post.jsx";
import Shipping from "./components/Shipping.jsx";
import Invoice from "./components/Invoice.jsx";
import InventoryScreen from "./components/Inventory.jsx";
import Reports from "./components/Reports.jsx";
import Scrap from "./components/Scrap.jsx";

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [inv, setInv] = useState(MOCK_INVENTORY);
  const [pl, setPl] = useState(MOCK_PACKING_LABELS);
  const [sos, setSos] = useState(MOCK_SHIP_ORDERS);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const stats = PRODUCTS.reduce((acc, p) => {
    const items = inv.filter(i => i.product === p && i.inv === 0);
    acc[p] = {
      count: items.length,
      net: items.reduce((s, i) => s + net(i), 0),
    };
    return acc;
  }, {});

  const pendingCount = pl.filter(r => r.post === 0).length;

  const screens = {
    dashboard: <Dashboard inv={inv} pl={pl} sos={sos} stats={stats} setTab={setTab} />,
    post:      <Post pl={pl} inv={inv} setPl={setPl} setInv={setInv} showToast={showToast} />,
    shipping:  <Shipping inv={inv} setInv={setInv} sos={sos} setSos={setSos} showToast={showToast} />,
    invoice:   <Invoice inv={inv} setInv={setInv} sos={sos} setSos={setSos} showToast={showToast} />,
    inventory: <InventoryScreen inv={inv} />,
    reports:   <Reports inv={inv} pl={pl} sos={sos} />,
    scrap:     <Scrap inv={inv} setInv={setInv} showToast={showToast} />,
  };

  return (
    <div style={{
      display: "flex", minHeight: "100vh",
      background: T.bg0, fontFamily: T.fontSans,
      color: T.t1,
    }}>
      <Sidebar tab={tab} setTab={setTab} stats={stats} pendingCount={pendingCount} />

      <main style={{ flex: 1, overflowY: "auto", padding: "28px 28px 40px" }}>
        {screens[tab] || screens.dashboard}
      </main>

      <Toast toast={toast} />
    </div>
  );
}
