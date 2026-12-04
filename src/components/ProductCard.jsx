import Spec from "./Spec.jsx";

const Tablet = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-35 12 12)" /><path d="M9.2 7.4l7.4 9.2" /></svg>
);
const Vial = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v4l-2 3v9a2 2 0 002 2h4a2 2 0 002-2v-9l-2-3V3" /><path d="M8 13h8" /></svg>
);

// Shows ONLY Node ID, Dosage Form, Certification, MOQ. No price, no Add to Cart.
export default function ProductCard({ product, onRFQ }) {
  return (
    <article className="card">
      <div className="top2">
        <div className="idrow">
          <div className="ico">{product.dosage === "Injectables" ? <Vial /> : <Tablet />}</div>
          <span className="id">{product.nodeId}</span>
        </div>
        <span className="tag">Verified</span>
      </div>
      <div>
        <Spec label="Dosage form">{product.dosage}</Spec>
        <Spec label="Certification">{product.cert}</Spec>
        <Spec label="MOQ">{product.moq}</Spec>
      </div>
      <button className="btn" onClick={() => onRFQ(product)}>Request quote (RFQ)</button>
    </article>
  );
}
