<div align="center">

# JOLLYRX

### B2B Pharma CDMO & Masked Architecture

Protect partner vendor data. Route public buyer RFQs back to a private vault.

![React](https://img.shields.io/badge/React-18-27c4ff?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-9b7bff?style=for-the-badge&logo=vite&logoColor=white)
![Zoho Creator](https://img.shields.io/badge/Zoho-Creator-ff3fd0?style=for-the-badge)
![Zoho Commerce](https://img.shields.io/badge/Zoho-Commerce-1f8bff?style=for-the-badge)

**[Live Demo](https://YOUR-VERCEL-LINK.vercel.app)** · **[Zoho Commerce Storefront](https://YOUR-COMMERCE-LINK)**

</div>

---

## Overview

JollyRx is a prototype B2B marketplace for pharmaceutical contract manufacturing (CDMO). Partner plants are confidential, so buyers never see real plant names, addresses or licenses. They see an anonymous **Node ID** and the specs needed to shortlist a manufacturer. Quote requests flow back into a private backend.

```
 ZOHO CREATOR (Internal Vault)                    ZOHO COMMERCE (Public Storefront)
 ┌──────────────────────────┐   Masked sync      ┌──────────────────────────┐
 │ Real Plant Name          │  ───────────────▶  │ Anonymized Node ID       │
 │ Factory Address          │   (Deluge / API)   │ Dosage Form              │
 │ Drug License             │                    │ Certification            │
 │ Site Master File         │  ◀───────────────  │ MOQ                      │
 │ RFQ_Inquiries log        │   RFQ by NODE-ID   │ Custom RFQ popup         │
 └──────────────────────────┘                    └──────────────────────────┘
```

## Features

| Area | What it does |
|---|---|
| Masked catalog | Only Node ID, Dosage Form, Certification and MOQ reach the storefront |
| No retail pricing | Price and Add to Cart are removed and replaced with a Request Quote button |
| RFQ popup | Captures Buyer Name, Email and Target Quantity with form validation |
| Node mapping | Every inquiry is logged against its Node ID |
| Internal vault view | Confidential fields are hidden by default and can be revealed internally |
| Masked sync | One function pushes public fields only, real plant data never leaves the vault |
| Architecture view | Shows the Deluge script and theme CSS used on Zoho |

## Demo data

All plants, licenses and addresses are **fictional**.

| Node ID | Dosage Form | Certification | MOQ |
|---|---|---|---|
| NODE-BD-01 | Tablets | WHO-GMP | 50,000 units |
| NODE-GJ-02 | Injectables | WHO-GMP + Schedule M | 20,000 vials |
| NODE-HY-03 | Tablets | Schedule M | 100,000 units |

## Quick start

```bash
git clone https://github.com/rookhmani/jollyrx-masked-b2b.git
cd jollyrx-masked-b2b
npm install
npm run dev
```

Open `http://localhost:5173`.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |

## Connect Zoho Creator

1. In Zoho Creator, create a form named `RFQ_Inquiries` with the fields `Node_ID`, `Buyer_Name`, `Email` and `Target_Qty`.
2. Open **Publish** and copy the form permalink.
3. Copy `.env.example` to `.env` and add the link:

```env
VITE_ZOHO_RFQ_ENDPOINT=your_creator_form_permalink
```

Without it, the app runs in demo mode and stores RFQs in the browser.

## Deploy

1. Push this repo to GitHub.
2. Import it in [Vercel](https://vercel.com). Vite is detected automatically.
3. Add `VITE_ZOHO_RFQ_ENDPOINT` under **Settings, Environment Variables**.
4. Deploy.

## Project structure

```
src/
├── App.jsx                   App state and RFQ submit logic
├── main.jsx                  Entry point
├── styles.css                Design system and layout
├── data/vault.js             Dummy vault, masking function, Deluge and CSS snippets
├── hooks/useLocalStorage.js  Persistence hook
└── components/
    ├── Header.jsx            Navigation and storefront / vault switch
    ├── Storefront.jsx        Hero, catalog, process, compliance, FAQ
    ├── NodeNetwork.jsx       Animated node diagram
    ├── ProductCard.jsx       Public card: Node ID, dosage, certification, MOQ
    ├── RFQModal.jsx          Request quote popup
    ├── Console.jsx           Internal view wrapper
    ├── Vault.jsx             Confidential data table
    ├── RFQLog.jsx            Inquiries by Node ID
    ├── Architecture.jsx      Deluge and theme CSS
    └── Footer.jsx
```

## How AI was used

- Planned the masked architecture and the data split between public and confidential fields.
- Generated the React component structure, the Deluge sync and RFQ logging scripts, and the theme CSS.
- Iterated on the UI design from screenshots and fixed layout issues.

## Disclaimer

This is an assignment prototype. All data is dummy data and no real manufacturer information is used.
