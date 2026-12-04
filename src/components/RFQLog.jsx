import { ZOHO_RFQ_ENDPOINT } from "../data/vault.js";

export default function RFQLog({ log, onClear }) {
  return (
    <section className="wrap sec">
      <h2>RFQ inquiries</h2>
      <p className="sub">Form: <span className="mono">RFQ_Inquiries</span>. Every storefront request is logged here against its Node ID, so the team can route it to the right partner plant privately.</p>
      <div className="tools">
        <button className="btn sm ghost" onClick={onClear} disabled={!log.length}>Clear log</button>
        <span className="badge"><span className="dot" />{ZOHO_RFQ_ENDPOINT ? "Posting to Zoho Creator" : "Demo mode: stored in this browser"}</span>
      </div>
      {log.length === 0 ? (
        <div className="empty">No inquiries yet. Open the storefront and request a quote.</div>
      ) : (
        <div className="tbl">
          <table>
            <thead><tr><th>Received</th><th>Node ID</th><th>Buyer name</th><th>Email</th><th>Target qty</th><th>Status</th></tr></thead>
            <tbody>
              {log.map((l) => (
                <tr key={l.ts}>
                  <td>{new Date(l.ts).toLocaleString()}</td>
                  <td><b style={{ color: "var(--cyan)" }}>{l.nodeId}</b></td>
                  <td>{l.buyer}</td><td>{l.email}</td><td>{l.qty.toLocaleString()}</td>
                  <td><span className="tag">{l.via}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
