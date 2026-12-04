import { useState } from "react";
import Vault from "./Vault.jsx";
import RFQLog from "./RFQLog.jsx";
import Architecture from "./Architecture.jsx";

export default function Console({ vault, synced, sync, reset, log, clearLog }) {
  const [sub, setSub] = useState("vault");
  const tabs = [["vault", "Plant vault"], ["log", `RFQ log (${log.length})`], ["flow", "Architecture"]];
  return (
    <>
      <div className="cbar"><div className="wrap"><span className="dot" />Internal console (Zoho Creator). Confidential data is visible here only, never on the public storefront.</div></div>
      <div className="wrap">
        <div className="subtabs">
          {tabs.map(([k, l]) => <button key={k} className={"chip" + (sub === k ? " on" : "")} onClick={() => setSub(k)}>{l}</button>)}
        </div>
      </div>
      {sub === "vault" && <Vault rows={vault} synced={synced} onSync={sync} onReset={reset} />}
      {sub === "log" && <RFQLog log={log} onClear={clearLog} />}
      {sub === "flow" && <Architecture />}
    </>
  );
}
