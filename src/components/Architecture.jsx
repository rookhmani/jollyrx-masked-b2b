import Spec from "./Spec.jsx";
import { DELUGE, THEME_CSS } from "../data/vault.js";

export default function Architecture() {
  return (
    <section className="wrap sec">
      <h2>How the masked architecture works</h2>
      <p className="sub">Objective: mask and protect partner vendor data while routing public buyer RFQs back to the private backend vault.</p>
      <div className="two">
        <div className="shield">
          <h3>Zoho Creator (internal vault)</h3>
          <Spec label="Stores">Real plant name, address, license, SMF</Spec>
          <Spec label="Transforms">Real plant name to Node ID</Spec>
          <Spec label="Receives">RFQs mapped to Node ID</Spec>
        </div>
        <div className="shield">
          <h3>Zoho Commerce (public storefront)</h3>
          <Spec label="Shows">Node ID, dosage form, certification, MOQ</Spec>
          <Spec label="Hides">Price and Add to Cart</Spec>
          <Spec label="Adds">RFQ popup form</Spec>
        </div>
      </div>
      <h3 style={{ marginTop: 30 }}>Deluge sync and RFQ logging</h3>
      <pre>{DELUGE}</pre>
      <h3 style={{ marginTop: 30 }}>Theme CSS used in Commerce to remove price and cart</h3>
      <pre>{THEME_CSS}</pre>
    </section>
  );
}
