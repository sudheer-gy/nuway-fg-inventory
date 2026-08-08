# NuWay / NuFilm Finished Goods Inventory v2

A modern web application replacing two legacy Microsoft Access databases used for finished goods inventory management at NuWay Tobacco / NuFilm LLC.

## What it replaces

| Old | New |
|-----|-----|
| `T:\Inventory\finished goods.mdb` | This app (BINDER, WRAPPER) |
| `T:\Nufilm\NuFilm Finished Goods-05272026.mdb` | This app (CB, BOTANICAL, FILM, FLAKES, STARCH) |

## Features

| Screen | Replaces |
|--------|----------|
| **Dashboard** | Manual SQL Server queries |
| **Post** | Production Report → Post button |
| **Shipping** | Shipping Order form + AUTO assign |
| **Invoice** | Invoiced Mat'l Post → POST IT |
| **Inventory** | INVENTORY TABLE report |
| **Reports** | All Access reports (Production, S/O Pallet, Aged Material, etc.) |
| **Scrap** | Scrap Material form |

## Tech stack

- **Frontend:** React 18 + Vite
- **Backend (planned):** Node.js REST API
- **Database:** Microsoft SQL Server — `FinishedGoods` database (existing)
- **Auth (planned):** Windows Active Directory

## Getting started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Opens at http://localhost:5173

# Build for production
npm run build
```

## Project structure

```
src/
├── App.jsx                  # Root — state management + routing
├── main.jsx                 # Entry point
├── data/
│   └── mock.js              # Mock data + product constants
├── styles/
│   └── theme.js             # Design tokens + color helpers
└── components/
    ├── UI.jsx               # Shared components (Badge, Card, Btn, Table, etc.)
    ├── Sidebar.jsx          # Navigation + live inventory bars
    ├── Dashboard.jsx        # Overview + product cards + sparklines
    ├── Post.jsx             # Post cartons to SQL Server
    ├── Shipping.jsx         # Create S/O + auto-assign cartons
    ├── Invoice.jsx          # POST IT — invoice + remove from inventory
    ├── Inventory.jsx        # Full searchable carton table
    ├── Reports.jsx          # All reports
    └── Scrap.jsx            # Scrap carton range
```

## Next steps

1. Build Node.js REST API connecting to live SQL Server
2. Replace mock data with real API calls
3. Add Windows auth (who posted, who shipped)
4. Deploy on NuWay internal network (IIS or Node server)
5. Add print/PDF for S/O printouts

## Database schema

See `database/schema.sql` for the full SQL Server schema.

---

*Built by Sudheer Godugu / NexLane Systems*
