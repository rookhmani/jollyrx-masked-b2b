import { useEffect, useState } from "react";

export default function RFQModal({ node, onClose, onSubmit }) {
  const [f, setF] = useState({ name: "", email: "", qty: "" });
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Enter the buyer or company name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid work email.";
    if (!(Number(f.qty) > 0)) er.qty = "Enter a quantity greater than 0.";
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    await onSubmit({ nodeId: node.nodeId, buyer: f.name.trim(), email: f.email.trim(), qty: Number(f.qty) });
    setBusy(false);
  };

  return (
    <div className="ov" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} noValidate role="dialog" aria-modal="true" aria-label="Request a quote">
        <button type="button" className="x" onClick={onClose} aria-label="Close">×</button>
        <h3>Request a quote</h3>
        <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>The partner plant stays confidential. We reply within one business day.</p>
        <div className="fld"><label>Node ID</label><input value={node.nodeId} readOnly /></div>
        <div className="fld"><label>Buyer name</label><input value={f.name} onChange={set("name")} placeholder="Company or person" autoFocus />{err.name && <div className="err">{err.name}</div>}</div>
        <div className="fld"><label>Email</label><input type="email" value={f.email} onChange={set("email")} placeholder="you@company.com" />{err.email && <div className="err">{err.email}</div>}</div>
        <div className="fld"><label>Target quantity ({node.moq} minimum)</label><input type="number" min="1" value={f.qty} onChange={set("qty")} placeholder="e.g. 75000" />{err.qty && <div className="err">{err.qty}</div>}</div>
        <button className="btn" style={{ width: "100%", marginTop: 20 }} disabled={busy}>{busy ? "Sending..." : "Submit quote request"}</button>
      </form>
    </div>
  );
}
