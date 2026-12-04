import { useState } from "react";

export default function Vault({ rows, synced, onSync, onReset }) {
  const [reveal, setReveal] = useState(false);
  const hidden = <span className="lock">Hidden</span>;
  return (
    <section className="wrap sec">
      <h2>Internal plant vault</h2>
      <p className="sub">Form: <span className="mono">Plant_Vault</span>. Confidential columns (shaded) never leave this app. Only the Node ID and public specs are synced to the storefront.</p>
      <div className="tools">
        <button className="btn sm ghost" onClick={() => setReveal(!reveal)}>{reveal ? "Hide confidential fields" : "Reveal confidential fields"}</button>
        <button className="btn sm" onClick={onSync}>{synced ? "Sync again to Commerce" : "Sync masked products to Commerce"}</button>
        <button className="btn sm ghost" onClick={onReset}>Reset demo data</button>
        <span className="badge"><span className="dot" style={{ background: synced ? "var(--ok)" : "var(--pink)" }} />{synced ? `${rows.length} products live on storefront` : "Not synced yet"}</span>
      </div>
      <div className="tbl">
        <table>
          <thead>
            <tr>
              <th className="priv">Real plant name</th><th className="priv">Factory address</th><th className="priv">License no.</th>
              <th>Node ID</th><th>Molecule</th><th>Dosage form</th><th>Certification</th><th>MOQ</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="priv">{reveal ? r.realName : hidden}</td>
                <td className="priv">{reveal ? r.address : hidden}</td>
                <td className="priv mono">{reveal ? r.license : hidden}</td>
                <td><b style={{ color: "var(--cyan)" }}>{r.nodeId}</b></td>
                <td>{r.molecule}</td><td>{r.dosage}</td><td>{r.cert}</td><td>{r.moq}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
