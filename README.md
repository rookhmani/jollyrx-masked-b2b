# JollyRx: Masked B2B Pharma CDMO (React + Vite)

## Run in VS Code
```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Deploy to Vercel
```
npm i -g vercel
vercel             # framework: Vite, output: dist
```

## Connect Zoho Creator
Copy `.env.example` to `.env` and set `VITE_ZOHO_RFQ_ENDPOINT` to your Creator form permalink.
Form fields: Node_ID, Buyer_Name, Email, Target_Qty.

## Structure
- `src/data/vault.js`: dummy vault data, masking function, Deluge + CSS snippets
- `src/components/`: Header, Storefront, ProductCard, RFQModal, Vault, RFQLog, Architecture
- `src/hooks/useLocalStorage.js`: persistence hook
