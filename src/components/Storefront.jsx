import { useMemo, useState } from "react";
import NodeNetwork from "./NodeNetwork.jsx";
import ProductCard from "./ProductCard.jsx";

const Check = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9.5" /><path d="M7.8 12.4l2.9 2.9 5.5-6" /></svg>
);

const STEPS = [
  ["Browse nodes", "Compare dosage form, certification and MOQ across verified manufacturing nodes."],
  ["Request a quote", "Send your target quantity. No cart, no public price list."],
  ["We route it privately", "JollyRx matches your request to the right partner plant behind the scenes."],
  ["Plant reveal", "After commercial terms are agreed, the plant is introduced under NDA."],
];

const CHECKS = [
  ["WHO-GMP", "Audit status confirmed"],
  ["Schedule M", "Indian GMP compliance checked"],
  ["Drug license", "Validated, never published"],
  ["Site Master File", "Reviewed in-house"],
];

const FAQ = [
  ["Why can't I see the plant name?", "Partner plants share capacity with JollyRx on the condition that their identity stays confidential. Each plant appears as an anonymous Node ID until a deal moves forward."],
  ["When do I find out who the manufacturer is?", "Once you accept commercial terms, we introduce the plant and share its license and Site Master File under NDA."],
  ["Why is there no price or Add to Cart?", "CDMO work is quoted per project. Request a quote with your target quantity and we respond with a tailored offer."],
];

export default function Storefront({ catalog, synced, onRFQ, goVault }) {
  const [filter, setFilter] = useState("All");
  const forms = useMemo(() => ["All", ...new Set(catalog.map((c) => c.dosage))], [catalog]);
  const list = catalog.filter((c) => filter === "All" || c.dosage === filter);
  const toCatalog = () => document.getElementById("capacity")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="pill"><span className="dot" />{catalog.length} verified nodes accepting RFQs</span>
            <h1>Pharma contract manufacturing through <span className="gt">verified nodes.</span></h1>
            <p className="lead">Source WHO-GMP and Schedule M certified capacity without chasing unknown vendors. Every plant is vetted by JollyRx and shown under an anonymous Node ID.</p>
            <div className="cta">
              <button className="btn" onClick={toCatalog}>Browse capacity</button>
              <a className="btn ghost" href="#process">How it works</a>
            </div>
            <div className="trust">
              <div><b>WHO-GMP</b><span>and Schedule M audited</span></div>
              <div><b>100%</b><span>vendor identity protected</span></div>
              <div><b>24 hrs</b><span>typical quote response</span></div>
            </div>
          </div>
          <NodeNetwork />
        </div>
      </section>

      <section className="band" id="capacity">
        <div className="wrap">
          <div className="head">
            <h2>Available manufacturing capacity</h2>
            <p>Each node lists only what you need to shortlist: dosage form, certification and minimum order.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter by dosage form">
            {forms.map((f) => <button key={f} className={"chip" + (filter === f ? " on" : "")} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
          {!synced || list.length === 0 ? (
            <div className="empty">
              No formulations are published yet.<br />
              <button className="btn sm" style={{ marginTop: 16 }} onClick={goVault}>Open the vault and sync</button>
            </div>
          ) : (
            <div className="grid">{list.map((p) => <ProductCard key={p.nodeId} product={p} onRFQ={onRFQ} />)}</div>
          )}
        </div>
      </section>

      <section className="band alt" id="process">
        <div className="wrap">
          <div className="head"><h2>From shortlist to signed order</h2><p>You deal with JollyRx at every stage. The plant stays behind the node until you are ready.</p></div>
          <div className="steps">
            {STEPS.map(([t, d], i) => (
              <div className="step" key={t}><div className="n">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="compliance">
        <div className="wrap split">
          <div className="head" style={{ marginBottom: 0 }}>
            <h2>Verified in-house, never published</h2>
            <p>We check every partner's credentials before a node goes live. Buyers see the result of that check, not the paperwork or the plant behind it.</p>
          </div>
          <div className="checks">
            {CHECKS.map(([t, d]) => <div className="chk" key={t}><Check /><b>{t}</b><span>{d}</span></div>)}
          </div>
        </div>
      </section>

      <section className="band alt" id="faq">
        <div className="wrap">
          <div className="head"><h2>Questions buyers ask</h2></div>
          <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Found a node that fits? Ask for a quote.</h2>
          <button className="btn" onClick={toCatalog}>View capacity</button>
        </div>
      </section>
    </>
  );
}
