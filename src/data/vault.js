// Paste your Zoho Creator form permalink in .env (VITE_ZOHO_RFQ_ENDPOINT).
// Empty = demo mode (RFQs saved in browser).
export const ZOHO_RFQ_ENDPOINT = import.meta.env.VITE_ZOHO_RFQ_ENDPOINT || "";

// 1. Zoho Creator "Plant_Vault" dummy data (fictional)
export const VAULT_SEED = [
  { id: 1, realName: "Himalayan BioPharma Pvt. Ltd.", address: "Plot 14, Industrial Area Phase-II, Baddi, Himachal Pradesh 173205", license: "HP/MFG/2019/04417", nodeId: "NODE-BD-01", molecule: "Metformin HCl 500mg", dosage: "Tablets", cert: "WHO-GMP", moq: "50,000 units" },
  { id: 2, realName: "Sabarmati LifeSciences Ltd.", address: "Survey 221, GIDC Estate, Vatva, Ahmedabad, Gujarat 382445", license: "GJ/DRUGS/2017/11982", nodeId: "NODE-GJ-02", molecule: "Ceftriaxone Sodium 1g", dosage: "Injectables", cert: "WHO-GMP + Schedule M", moq: "20,000 vials" },
  { id: 3, realName: "Deccan Formulations Pvt. Ltd.", address: "Block C, Genome Valley, Shameerpet, Hyderabad, Telangana 500078", license: "TS/MFG/2021/07630", nodeId: "NODE-HY-03", molecule: "Atorvastatin 20mg", dosage: "Tablets", cert: "Schedule M", moq: "100,000 units" },
];

// 2. Masked sync: ONLY these 4 public fields ever reach the storefront.
export const maskedSync = (rows) =>
  rows.map(({ nodeId, dosage, cert, moq }) => ({ nodeId, dosage, cert, moq }));

export const DELUGE = `// Zoho Creator -> Workflow on "Plant_Vault" (On Create / On Edit)
payload = Map();
payload.put("name", input.Node_ID);          // Real_Plant_Name is NEVER sent
payload.put("description", "Dosage: " + input.Dosage_Form
          + " | Cert: " + input.Certification
          + " | MOQ: " + input.MOQ);
payload.put("sku", input.Node_ID);
resp = invokeurl [
  url :"https://commerce.zoho.in/store/api/v1/products"
  type :POST
  parameters:payload.toString()
  connection:"zoho_commerce"
];
info resp;

// Zoho Commerce RFQ -> logs back into Creator against NODE-ID
rfq = Map();
rfq.put("Node_ID", node_id);
rfq.put("Buyer_Name", buyer_name);
rfq.put("Email", email);
rfq.put("Target_Qty", qty);
zoho.creator.createRecord("jollyrx","jollyrx_vault","RFQ_Inquiries",rfq,Map(),"zoho_creator");`;

export const THEME_CSS = `.product-price, .price, .add-to-cart, [data-action="add-to-cart"], .buy-now { display:none !important; }
.rfq-btn { background:linear-gradient(90deg,#1f7bff,#7a5cff); color:#fff; border-radius:12px; padding:12px 18px; font-weight:700; }`;
