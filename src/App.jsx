import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Storefront from "./components/Storefront.jsx";
import Console from "./components/Console.jsx";
import Footer from "./components/Footer.jsx";
import RFQModal from "./components/RFQModal.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { VAULT_SEED, maskedSync, ZOHO_RFQ_ENDPOINT } from "./data/vault.js";

export default function App() {
  const [mode, setMode] = useState("store");
  const [vault] = useLocalStorage("jrx_vault", VAULT_SEED);
  const [catalog, setCatalog] = useLocalStorage("jrx_catalog", maskedSync(VAULT_SEED));
  const [synced, setSynced] = useLocalStorage("jrx_synced", true);
  const [log, setLog] = useLocalStorage("jrx_log", []);
  const [rfq, setRfq] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const sync = () => {
    setCatalog(maskedSync(vault));
    setSynced(true);
    setToast(`Synced ${vault.length} masked products to Commerce`);
  };

  const reset = () => {
    setCatalog([]);
    setSynced(false);
    setLog([]);
    setToast("Demo data reset. Sync to publish again.");
  };

  const submitRFQ = async (data) => {
    const entry = { ...data, ts: Date.now(), via: "Logged" };
    if (ZOHO_RFQ_ENDPOINT) {
      try {
        await fetch(ZOHO_RFQ_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ Node_ID: data.nodeId, Buyer_Name: data.buyer, Email: data.email, Target_Qty: String(data.qty) }),
        });
        entry.via = "Sent to Creator";
      } catch {
        entry.via = "Saved locally";
      }
    }
    setLog((l) => [entry, ...l]);
    setRfq(null);
    setToast(`Quote request for ${data.nodeId} sent. See the RFQ log in the internal vault.`);
  };

  const closeRFQ = useCallback(() => setRfq(null), []);
  const switchMode = (m) => { setMode(m); window.scrollTo(0, 0); };

  return (
    <>
      <Header mode={mode} setMode={switchMode} />
      <main>
        {mode === "store" ? (
          <Storefront catalog={catalog} synced={synced} onRFQ={setRfq} goVault={() => switchMode("console")} />
        ) : (
          <Console vault={vault} synced={synced} sync={sync} reset={reset} log={log} clearLog={() => setLog([])} />
        )}
      </main>
      <Footer />
      {rfq && <RFQModal node={rfq} onClose={closeRFQ} onSubmit={submitRFQ} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
