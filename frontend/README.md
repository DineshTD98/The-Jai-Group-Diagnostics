# Jai Group – Diagnostic Intelligence Portal

Internal web application engineered exclusively for Jai Group to manage a centralized, permanent master database of diagnostic laboratories, genetic testing companies, pathology reference centers, and hospitals across Latin America (LATAM).

---

## 1. Project Overview & Architecture

Jai Group works with international diagnostic principals (e.g., **MedGenome**, **Genomics International**, **Veritas Bio**, **MicrobeDx**) to deploy specialized diagnostic tests and genetic panels throughout LATAM.

Instead of researching and contacting the same laboratories repeatedly whenever a new project arrives, the application maintains **one permanent master database of diagnostic companies**. Whenever a new project is created, the system **automatically identifies and recommends suitable laboratories** from the database based on diagnostic capabilities, specializations, products, country suitability, and previous interactions.

### Core Capabilities:
- **Master Company Database**: Single-source-of-truth directory with capability profiling (NGS, Genetic Testing, Molecular, Oncology, Pathology, In-house Lab verification), contact info, and live duplicate identification.
- **Diagnostic Project Management**: Principal diagnostic mandates with target territories, requirements, and project dashboards.
- **Diagnostic Product Database**: Centralized catalog of specialized clinical NGS panels, clinical exomes, liquid biopsies, and NIPT.
- **Automated Company-Project Mapping Engine**: Algorithmic multi-variable match scoring (0–100) with configurable project weights, categorized into High-Priority ($\ge 75\%$), Potential ($50\%\text{--}74\%$), and Low-Priority ($<50\%$), with detailed rationale and recommended next actions.
- **Company-Project Relationship Tracker**: Independent statuses per project mandate without mixing with company-wide master status.
- **Meetings & Activities Chronology**: Audited timeline of calls, emails, WhatsApp messages, proposals sent, and technical briefings.
- **Follow-ups & Task Management**: Assigned tasks, due dates, priority tiers, and overdue alert monitoring.
- **Sales & Revenue Tracking**: Deal pipeline, monthly test volume forecasts, actual invoicing, and Jai Group commission tracking (15%).
- **Reports & Export Center**: Instant Excel (.xlsx) and CSV (.csv) exports for executive reviews and outreach batches.
- **Documents Vault**: Centralized repository of analytical validation dossiers, protocols, and signed master agreements.
- **Role-Based Access Control (RBAC)**: Configured for Administrator, Managing Director, Project Manager, BD Manager, Analyst, and Sales Executive.

---

## 2. Technology Stack

- **Frontend**: React 18 + Vite (Pure JavaScript / JSX)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts (dynamic bar charts, pie charts, and distribution breakdowns)
- **Data Import / Export**: PapaParse (CSV) & SheetJS XLSX (Excel)
- **Backend / Database**: Supabase (PostgreSQL with Row Level Security)
- **Execution Mode**: Dual-mode architecture — runs with live Supabase PostgreSQL connection or locally with persistent localStorage and authentic LATAM diagnostic seed data.

---

## 3. Database Architecture (20 Essential PostgreSQL Tables)

The complete PostgreSQL migration schema is provided in:
- `supabase/migrations/20260101_initial_schema.sql`
- `supabase/seed.sql`

### Tables Included:
1. `profiles`: User accounts and roles (Administrator, Managing Director, Project Manager, etc.)
2. `countries`: LATAM coverage (Brazil, Mexico, Colombia, Chile, Peru, Argentina, Ecuador, Uruguay, Paraguay, Bolivia)
3. `companies`: Master diagnostic company database (Company ID, capabilities, accreditations, contact person)
4. `company_contacts`: Multiple contacts per laboratory
5. `diagnostic_categories`: Specialized testing domains (NGS, Somatic Oncology, Exomes, NIPT, etc.)
6. `company_capabilities`: Many-to-many relationship mapping
7. `projects`: Diagnostic mandates (MedGenome, etc.) with custom scoring weights
8. `project_requirements`: Clinical specimen, technical, and regulatory requirements
9. `products`: Diagnostic tests, turn-around times, and pricing
10. `product_capabilities`: Capabilities required per product
11. `company_projects`: Independent company-project relationship tracker
12. `product_interest`: Company-level interest tracking per diagnostic test
13. `activities`: Interaction chronology (meetings, emails, calls)
14. `meetings`: Calendar meeting schedules and notes
15. `followups`: Assigned tasks and action items
16. `opportunities`: Commercial revenue pipeline and commission calculations
17. `orders`: Test volume orders and invoicing
18. `commissions`: Jai Group commission payouts
19. `documents`: File attachments and protocol links
20. `audit_logs`: Audit history of system mutations

---

## 4. Setup & Running Locally

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
To connect to your live Supabase project, supply:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```
*If left blank, the portal automatically operates in offline / demo mode with pre-loaded LATAM diagnostic companies (Dasa, Fleury, Hermes Pardini, Chopo, Polanco, Colcan, Synlab, etc.).*

### Step 3: Run the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### Step 4: Build for Production
```bash
npm run build
```

---

## 5. Automated Mapping Engine Algorithm

The Automated Mapping Engine evaluates each candidate laboratory against a project's mandate using a weighted score:

$$\text{Match Score} = S_{\text{spec}} \cdot W_{\text{spec}} + S_{\text{cap}} \cdot W_{\text{cap}} + S_{\text{prod}} \cdot W_{\text{prod}} + S_{\text{country}} \cdot W_{\text{country}} + S_{\text{interest}} \cdot W_{\text{interest}} + S_{\text{rel}} \cdot W_{\text{rel}}$$

- **Diagnostic Specialization (25%)**: Alignment of laboratory focus areas with project categories.
- **Testing Capabilities (25%)**: Presence of required sequencers, NGS, molecular biology, and verified in-house laboratories.
- **Product Relevance (20%)**: Suitability of laboratory infrastructure to run project specific assays.
- **Country Suitability (10%)**: Presence in project target territories (e.g. Brazil, Mexico, Colombia).
- **Previous Interest & History (10%)**: Past interactions, sample shipments, or catalogue requests.
- **Existing Relationship (10%)**: Status as active commercial partner, in discussion, or past client.

Weights are configurable per project inside the portal, enabling instant score recalculation.
