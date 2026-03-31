# Museum Video Analytics Demo on Snowflake

An end-to-end demo showing how **Snowflake** can power **visitor analytics** for a museum (modelled on **National Gallery Singapore**). Raw video-analytics data is ingested, transformed through 7 layers of Dynamic Tables, and visualised in a Next.js dashboard with interactive floor plans and visitor journey mapping.

## Architecture

```
VA System API ──► JSON Stage ──► RAW_VISITOR_EVENTS (VARIANT)
                                        │
                         ┌──── Dynamic Tables (1 hr lag) ────┐
                         │                                    │
                    CLEANED_EVENTS                   ZONE_TRANSITIONS
                         │                                    │
                 ZONE_HOURLY_METRICS                 VISITOR_SUMMARY
                         │                                    │
                   DAILY_ANALYTICS                   JOURNEY_PATTERNS
                         │
                    FLOOR_SUMMARY
                         │
            ┌────────────┴────────────┐
            │                         │
     BestTime.app              Next.js Dashboard
     Benchmarks             (Floor Plans + Journeys)
```

### What's in the demo

| Layer | Description |
|-------|-------------|
| **Data Generation** | Simulated VA API producing zone events + visitor journeys for 15 zones across 7 levels |
| **Ingestion** | API Pull → JSON file → PUT to stage → COPY INTO (batch pattern) |
| **Transformation** | 7 Dynamic Tables: cleaned → hourly → daily → floor → transitions → visitor → journey patterns |
| **Enrichment** | BestTime.app foot-traffic benchmarks (simulated) |
| **Visualisation** | Next.js dashboard with zone heatmaps, floor plans, animated journey paths, dwell analysis |

### Museum Layout — National Gallery Singapore

15 zones mapped to actual gallery spaces across two wings:

| Wing | Zones |
|------|-------|
| **City Hall Wing** | B1 Concourse & Ticketing, Gallery Store by ABRY, DBS Singapore Gallery, National Kitchen, Keppel Centre (Kids), SingTel Special Exhibition, City Hall Chamber, Wu Guanzhong Gallery, Padang Deck |
| **Supreme Court Wing** | Supreme Court Foyer, UOB SEA Gallery, Rotunda Dome, Ng Teng Fong Roof Garden |
| **Link** | Padang Atrium (entrance), City Hall ↔ Supreme Court Link Bridge |

---

## Prerequisites

- **Snowflake account** with `SYSADMIN` (or equivalent) role
- **Python 3.9+** with `snowflake-connector-python` installed
- **Node.js 18+** and **npm**
- A Snowflake connection configured in `~/.snowflake/connections.toml` (or edit the notebooks to use your own credentials)

---

## Quick Start

### Step 1 — Create Snowflake Resources

Run these in a Snowflake worksheet or SnowSQL:

```sql
USE ROLE SYSADMIN;

CREATE DATABASE IF NOT EXISTS MUSEUM_VA_DEMO;
CREATE SCHEMA IF NOT EXISTS MUSEUM_VA_DEMO.PUBLIC;

CREATE WAREHOUSE IF NOT EXISTS MUSEUM_VA_WH
  WITH WAREHOUSE_SIZE = 'XSMALL'
  AUTO_SUSPEND = 60
  AUTO_RESUME = TRUE;

USE WAREHOUSE MUSEUM_VA_WH;
USE DATABASE MUSEUM_VA_DEMO;
USE SCHEMA PUBLIC;

CREATE STAGE IF NOT EXISTS VA_DATA_STAGE
  DIRECTORY = (ENABLE = TRUE);

CREATE FILE FORMAT IF NOT EXISTS JSON_FF
  TYPE = 'JSON'
  STRIP_OUTER_ARRAY = TRUE;
```

### Step 2 — Run the Data Ingestion Notebook

```bash
cd notebooks/
```

Open and run **`01_data_ingestion.ipynb`** in Jupyter or VS Code. This will:

1. Create `ZONE_CONFIG` table (15 museum zones)
2. Generate simulated VA events (~600 events/day x 31 days = ~18,600 rows)
3. Stage and COPY INTO `RAW_VISITOR_EVENTS`
4. Generate visitor journeys (~39,000 rows) into `VISITOR_JOURNEYS`

> **Connection:** The notebook uses `snowflake.connector.connect(connection_name=...)`. Set the environment variable `SNOWFLAKE_CONNECTION_NAME` to your connection name, or edit the notebook to use `account`, `user`, `password` directly.

```bash
export SNOWFLAKE_CONNECTION_NAME=your_connection_name
jupyter notebook 01_data_ingestion.ipynb
```

### Step 3 — Create Dynamic Tables (Transformation Pipeline)

Run **`02_transformation_layers.ipynb`**. This creates 7 Dynamic Tables with `TARGET_LAG = '1 hour'`:

| # | Dynamic Table | Source |
|---|---------------|--------|
| 1 | `CLEANED_EVENTS` | `RAW_VISITOR_EVENTS` — flattens VARIANT JSON |
| 2 | `ZONE_HOURLY_METRICS` | `CLEANED_EVENTS` — hourly aggregates per zone |
| 3 | `DAILY_ANALYTICS` | `ZONE_HOURLY_METRICS` — daily KPIs per zone |
| 4 | `FLOOR_SUMMARY` | `DAILY_ANALYTICS` — per-floor/level aggregates |
| 5 | `ZONE_TRANSITIONS` | `VISITOR_JOURNEYS` — zone-to-zone transition counts |
| 6 | `VISITOR_SUMMARY` | `VISITOR_JOURNEYS` — per-visitor journey stats |
| 7 | `JOURNEY_PATTERNS` | `VISITOR_JOURNEYS` — aggregated common journey paths |

```bash
jupyter notebook 02_transformation_layers.ipynb
```

### Step 4 — (Optional) BestTime Enrichment

Run **`03_besttime_enrichment.ipynb`** to load simulated foot-traffic benchmarks and create a comparison view.

```bash
jupyter notebook 03_besttime_enrichment.ipynb
```

### Step 5 — Run the Dashboard

```bash
cd museum-dashboard/
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

> **Note:** The dashboard uses **static embedded data** (in `lib/data.ts`) queried from Snowflake during development. No live Snowflake connection is required at runtime — the app is fully portable.

---

## Project Structure

```
museum-va-demo/
├── README.md                          # This file
├── .gitignore
│
├── notebooks/
│   ├── 01_data_ingestion.ipynb        # Zone config + VA event generation + visitor journeys
│   ├── 02_transformation_layers.ipynb # 7 Dynamic Tables
│   └── 03_besttime_enrichment.ipynb   # BestTime.app benchmarks + comparison view
│
└── museum-dashboard/                  # Next.js React app
    ├── app/
    │   ├── page.tsx                   # Main dashboard page
    │   ├── layout.tsx                 # Root layout (Geist fonts)
    │   └── globals.css
    ├── components/
    │   ├── floor-plan-map.tsx         # Interactive SVG floor plan with level tabs
    │   ├── journey-path-map.tsx       # Animated visitor journey paths (cross-section)
    │   ├── zone-heatmap.tsx           # Zone performance heatmap
    │   ├── trend-chart.tsx            # Daily visitor trend (Recharts AreaChart)
    │   ├── hourly-chart.tsx           # Hourly traffic pattern (Recharts BarChart)
    │   ├── dwell-analysis.tsx         # Dwell time scatter plot
    │   ├── flow-diagram.tsx           # Zone transition flow bars
    │   ├── floor-comparison.tsx       # Level-by-level comparison cards
    │   ├── journey-table.tsx          # Top visitor journey paths table
    │   ├── card.tsx                   # Card UI component
    │   └── stat.tsx                   # KPI stat component
    ├── lib/
    │   ├── data.ts                    # All static data (zones, stats, journeys, floor plans)
    │   ├── snowflake.ts               # Snowflake connector (for future live queries)
    │   └── utils.ts                   # Tailwind merge utility
    ├── package.json
    ├── next.config.ts
    ├── tsconfig.json
    └── postcss.config.mjs
```

---

## Dashboard Features

### KPI Summary
- Total visitors, average daily footfall, peak hour, average dwell time, active zones, busiest zone

### Floor Plan (Interactive)
- SVG floor plan of National Gallery Singapore with level tabs (B1 → L6/Rooftop)
- Wing colour coding: City Hall (blue), Supreme Court (yellow), Link (green)
- Room heatmap intensity based on visitor volume
- Transition arrows showing visitor flow between zones on each level

### Visitor Journey Patterns
- 5 curated visitor routes: Art Lover, Family, Full Explorer, Quick Visit, Supreme Court Focus
- Animated SVG paths showing movement across levels (cross-section view)
- Stop-by-stop breakdown with zone names

### Analytics Charts
- Daily visitor trend (30-day area chart)
- Hourly traffic pattern (bar chart with peak highlighting)
- Dwell time vs. visitors scatter analysis
- Zone-to-zone transition flow diagram
- Level comparison cards (weekday vs. weekend)

---

## Snowflake Objects Created

After running all 3 notebooks:

| Object | Type | Approx Rows |
|--------|------|-------------|
| `ZONE_CONFIG` | Table | 15 |
| `RAW_VISITOR_EVENTS` | Table | 18,600 |
| `VISITOR_JOURNEYS` | Table | 39,164 |
| `CLEANED_EVENTS` | Dynamic Table | 18,600 |
| `ZONE_HOURLY_METRICS` | Dynamic Table | 4,650 |
| `DAILY_ANALYTICS` | Dynamic Table | 465 |
| `FLOOR_SUMMARY` | Dynamic Table | 93 |
| `ZONE_TRANSITIONS` | Dynamic Table | 1,987 |
| `VISITOR_SUMMARY` | Dynamic Table | 6,920 |
| `JOURNEY_PATTERNS` | Dynamic Table | 879 |
| `BESTTIME_BENCHMARKS` | Table | 168 |
| `VA_VS_BENCHMARK` | View | — |
| `VA_DATA_STAGE` | Stage | — |
| `JSON_FF` | File Format | — |
| `MUSEUM_VA_WH` | Warehouse (XS) | — |

---

## Customisation

### Use your own museum / venue
1. Edit `MUSEUM_ZONES` in `01_data_ingestion.ipynb` — change zone names, floors, types, capacities
2. Re-run notebooks 1 & 2 to regenerate data
3. Update `lib/data.ts` in the dashboard with your new zone names and floor plan layout

### Connect the dashboard to live Snowflake data
The app includes `lib/snowflake.ts` with a Snowflake connector module. To enable live queries:
1. Set up an API route in `app/api/` that calls Snowflake
2. Replace the static imports in each component with `fetch()` calls
3. Configure authentication (key-pair auth recommended for production)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Data Platform | Snowflake (Dynamic Tables, Stages, Stored Procedures) |
| Data Generation | Python + snowflake-connector-python |
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Charts | Recharts 3 |
| Floor Plans | Custom SVG components |

---

## License

Internal demo — not for production use.
