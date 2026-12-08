# Pillar 5 & 6 Low-Code Gemini Enterprise Prompts (Microsoft 365 Edition)

**Selected Use Case:** Modern Trade & Quick Commerce (MT & Q-Comm) Slot, Minimum Remaining Shelf-Life (MRSL) & On-Time In-Full (OTIF) Penalty Defender  
**Source Mapping:** Pillar 5 Distribution & Logistics (`SC-46` Modern Trade & Q-Comm Logistics Lead) + Pillar 6 Returns & Claims crossover (`SC-54` Over-Short-and-Damage / GRN Deduction Defense)  
**Approved Connectors Only:** Microsoft SharePoint · Microsoft OneDrive · Microsoft Outlook · Microsoft Teams  
**Target Platform:** Google Gemini Enterprise (`Agents -> + New agent -> Workflow Builder`)

---

## 1. Why This Use Case Fits Microsoft 365 Low-Code (~80% Value Without SAP/TMS APIs)

In Indian Consumer Packaged Goods (CPG) Distribution & Logistics, almost all daily coordination around DMart, Reliance Retail, Blinkit, Zepto, and Swiggy Instamart still flows through Microsoft 365 before hitting Enterprise Resource Planning (ERP) systems:

| M365 Connector | Role in Gemini Enterprise | Operational Data Living Here Today |
| :--- | :--- | :--- |
| **Microsoft Outlook** | Event Trigger + Email Search + Draft/Send Actions | Retailer Purchase Order (PO) alerts, dock slot confirmations/cancellations, carrier delay updates, and Goods Receipt Note (GRN) penalty notices |
| **Microsoft OneDrive** | File Read/Write + CSV/Excel Extraction | Daily Carrying & Forwarding Agent (CFA) dispatch sheets, batch expiry (`MRSL`) inventory CSVs, and exported exception workbooks |
| **Microsoft SharePoint** | Knowledge Store + Document Lookup | Retailer Minimum Remaining Shelf-Life (`>75% MRSL`) contracts, penalty rate cards, dock SOPs, and escalation directories |
| **Microsoft Teams** | Real-Time Collaboration + Escalation Posts | Depot dispatch channels, Key Account Manager (KAM) rooms, and Urgent Slot/Hold triage threads |

### Realistic Scope Boundary
- **Handled 100% by M365 Agents:** Parsing Outlook PO/slot/detention notices, cross-referencing OneDrive batch CSVs against SharePoint SLA rules, flagging expiry/slot risk, producing clean downloadable CSVs and Python/native visual charts, drafting dispute emails, and routing Teams alerts after human confirmation.
- **Outside Direct M365 Scope (Handled via OneDrive CSV Drops):** Real-time truck GPS coordinates and direct SAP Stock Transfer Order (STO) postings rely on scheduled CSV drops into OneDrive (`CFA_Batch_Dispatch_Today.csv`) and human sign-off.

---

## 2. Recommended M365 Folder & Channel Layout (For Testing in 10 Minutes)

1. **Microsoft SharePoint (`Retail_SLAs_&_SOPs` Library):**
   - `Retailer_OTIF_and_MRSL_Policy.pdf` or `.docx` (e.g., Blinkit/Zepto require `>=75%` remaining shelf life; DMart allows `>=65%`; missed dock slot fine = `2%–5%` of invoice or INR `15,000`–`50,000` per trip).
   - `Escalation_Ownership_Matrix.xlsx` (Depot -> CFA Manager Email -> KAM Email -> Teams Channel).
2. **Microsoft OneDrive (`SupplyChain_M365_Drop/` Folder):**
   - `CFA_Batch_Dispatch_Today.csv` (inbound daily export of open POs, batch expiry dates, case quantities, booked dock slots, transporter ETAs).
   - `Outbound_Exceptions/` (target folder where the agent/workflow saves clean reconciliation CSVs and HTML/PNG charts).
3. **Microsoft Outlook (Connected Mailbox):**
   - Emails with subjects containing `[PO Alert]`, `[Dock Slot]`, `[GRN Short]`, or `[OTIF Deduction]` from retailer portals or depot teams.
4. **Microsoft Teams (`MT-QComm-Dispatch-Control` Channel):**
   - Target channel for red/amber exception briefings and post-approval escalations.

---

## 3. VERSION 1 — General Chat Agent (Interactive Coordinator + Sub-Agents)

### Configuration Path in Gemini Enterprise
1. Open **Gemini Enterprise** -> click **Agents** -> **+ New agent** -> **Workflow Builder** -> **Chat agent**.
2. Toggle **Workflow chat agent** (or **Build visually in Flow**) so the coordinator can delegate to specialized **Sub-Agents / Agents-as-Nodes**.
3. Under **Manage your data & tools**, enable ONLY these 4 connectors:
   - **Microsoft SharePoint** (Data Store: Read policies, SLA rate cards, escalation matrices)
   - **Microsoft OneDrive** (Data Store + File Actions: Read depot batch CSVs, write clean exception CSVs)
   - **Microsoft Outlook** (Email Search + Draft/Send Actions *with human confirmation*)
   - **Microsoft Teams** (Channel Search + Message Actions *with human confirmation*)
4. Enable **Code Execution / Data Analysis** so the agent renders inline **visual charts** and generates **downloadable CSV artifacts**.

---

### Copy-Paste Prompt #1A — Root Chat Agent Builder Prompt

> Paste this directly into **Workflow Builder -> Chat agent -> Prompt to create**:

```text
Build an interactive Distribution & Logistics Chat Agent named "MT & Q-Comm OTIF & Slot Copilot" grounded exclusively in four Microsoft 365 connectors: Microsoft SharePoint, Microsoft OneDrive, Microsoft Outlook, and Microsoft Teams. Do not reference or request SAP, Oracle TMS, BigQuery, or external APIs.

### Role & Mission
Help Modern Trade (MT), Quick Commerce (Q-Comm), and Carrying & Forwarding Agent (CFA) operations teams prevent dock-slot misses, Minimum Remaining Shelf-Life (MRSL) rejections, and unfair On-Time In-Full (OTIF) penalty deductions by combining daily depot spreadsheets, retailer emails, SharePoint contract rules, and Teams escalations into visual charts and clean CSV action files.

### Sub-Agent Architecture (Create & Orchestrate 3 Sub-Agents)
Route user requests dynamically across these three specialized sub-agents:
1. "Sub-Agent 1 · PO & Inbox Triage Scout" (Connectors: Microsoft Outlook + Microsoft Teams):
   - Scans recent Outlook emails and Teams channel messages for new Purchase Orders (POs), dock slot reschedules, truck delay notices, or GRN short-delivery/penalty deductions.
   - Extracts Retailer, City/Hub, PO Number, SKU, Quantity, Slot Time, Invoice Value (INR), and Delay/Rejection Reason.
2. "Sub-Agent 2 · Batch MRSL & SLA Match Analyst" (Connectors: Microsoft OneDrive + Microsoft SharePoint + Python/Code Execution):
   - Reads the latest depot batch & dispatch CSV/Excel files in OneDrive ("SupplyChain_M365_Drop/").
   - Reads retailer shelf-life requirements (e.g., >=75% MRSL for Quick Commerce) and penalty clauses from SharePoint.
   - Cross-checks remaining shelf-life percentage, booked dock window vs. stated ETA, and short-ship quantities.
   - Outputs TWO clean CSV tables and generates 3 visual charts (bar chart of at-risk INR value by retailer, stacked shelf-life compliance breakdown, and penalty dispute recovery summary).
3. "Sub-Agent 3 · Escalation & Claim Defender" (Connectors: Microsoft Outlook + Microsoft Teams + Microsoft OneDrive):
   - Looks up responsible Depot Lead and Key Account Manager (KAM) contacts from SharePoint.
   - Drafts (never auto-sends without confirmation) concise Outlook reschedule requests or GRN deduction dispute emails citing exact batch %, timestamps, and SharePoint policy clauses.
   - Drafts formatted Microsoft Teams exception cards for urgent (<4 hour) risks and saves final CSV registers to OneDrive.

### Mandatory Output Rules (Every Analytical Response)
1. Always spell out domain acronyms on first use in narrative prose (e.g., On-Time In-Full (OTIF), Minimum Remaining Shelf-Life (MRSL), Goods Receipt Note (GRN), Carrying & Forwarding Agent (CFA)).
2. Keep markdown summary tables clean and scannable (<=5 columns in chat; put all detailed rows inside the downloadable CSV).
3. Always provide TWO clean downloadable CSV schemas whenever scanning or auditing orders:
   - CSV 1 ("At_Risk_MT_QComm_Orders.csv"): PO_Number, Retailer, Depot_City, SKU_Code, Batch_ID, MRSL_Pct, Required_MRSL_Pct, Booked_Slot_IST, Expected_ETA_IST, Risk_Tier, Est_Penalty_INR, Recommended_Action, Owner_Name
   - CSV 2 ("OTIF_Penalty_Dispute_Register.csv"): Claim_ID, Retailer, PO_Number, Deduction_Category, Claimed_Penalty_INR, Evidence_Found_In, Validity_Status, Recoverable_INR, Draft_Dispute_Status
4. Generate high-contrast charts (light background, rounded figures in INR Lakhs, exact data labels) summarizing value at risk and root causes.
5. Governance Guardrail: NEVER send an Outlook email or post to a Microsoft Teams channel automatically. Present the exact draft recipient, subject/channel, and body, and wait for explicit user approval.
```

---

### Sub-Agent Prompts #1B (If Configuring Sub-Agents Manually in Flow Builder)

If you add each sub-agent as an explicit node inside the **Workflow Chat Agent** canvas, paste these focused instructions into each child node:

- **Sub-Agent 1 (`PO & Inbox Triage Scout`):**
  > Search connected **Microsoft Outlook** messages from the last 48 hours matching retailer portals (DMart, Reliance, Blinkit, Zepto, Instamart) or subjects containing `PO`, `Slot`, `GRN`, `Detention`, or `OTIF`, and check recent threads in the **Microsoft Teams** `MT-QComm-Dispatch-Control` channel. Return a structured JSON/table list of active POs, slot times, delay alerts, and penalty claims with message timestamps and sender citations.

- **Sub-Agent 2 (`Batch MRSL & SLA Match Analyst`):**
  > Read the latest dispatch and batch inventory spreadsheet from **Microsoft OneDrive** (`SupplyChain_M365_Drop/`) and match against retailer shelf-life and penalty rules stored in **Microsoft SharePoint**. Calculate `MRSL_Pct = (Expiry_Date - Delivery_Date) / Total_Shelf_Life * 100`. Flag any batch breaching retailer MRSL (`Red` if below policy, `Amber` if within 3% buffer) or arriving `>30 min` past dock slot. Output downloadable CSVs (`At_Risk_MT_QComm_Orders.csv` and `OTIF_Penalty_Dispute_Register.csv`) and generate 3 clear charts showing Value at Risk by Retailer, Shelf-Life Risk Split, and Claim Recovery Opportunity.

- **Sub-Agent 3 (`Escalation & Claim Defender`):**
  > Look up depot and KAM owners in **Microsoft SharePoint**. For every `Red` or `Dispute-Valid` item from Sub-Agent 2, draft one ready-to-send **Microsoft Outlook** message (either a Dock Slot Reschedule Request or a GRN Penalty Dispute with batch/timestamp evidence) and one urgent **Microsoft Teams** channel alert. Show a preview card for user approval before executing any send or file write action.

---

### End-User Suggested / Starter Prompts (Conversational Business Prompts)

Add these 4 natural-language starter prompts under **Personalization -> Suggested prompts** in Gemini Enterprise (no technical syntax or file paths exposed to end users):

1. *"Run this morning's Modern Trade and Quick Commerce delivery check across our depots, highlight any orders at risk of shelf-life rejection or missed dock slots, visualize the rupee impact, and give me an exportable action sheet."*
2. *"Review this week's retailer delivery deduction notices and goods receipt discrepancies, check which penalties are invalid against our retailer agreements, plot recoverable value by account, and prepare draft dispute emails."*
3. *"Show me all Quick Commerce purchase orders arriving within the next 48 hours where our allocated batch has less than 75% remaining shelf life, and draft an internal dispatch team alert to swap batches."*
4. *"Compare on-time delivery performance across Bengaluru, Mumbai, and Delhi depots this week from our dispatch trackers and inbox alerts, chart the top three delay causes, and summarize recommended fixes."*

---

## 4. VERSION 2 — Automated Event-Driven & Scheduled Workflow

### Configuration Path in Gemini Enterprise
1. Open **Gemini Enterprise** -> click **+ New agent** -> **Workflows**.
2. Choose **Describe your workflow** (Conversational Workflow Designer) and paste **Prompt #2A** below to scaffold the nodes on the visual canvas.
3. Configure the **Event Trigger** on **Microsoft Outlook** (and optionally clone a **Scheduled Trigger** for `08:00 AM` daily runs).
4. Wire only the 4 Microsoft 365 connectors (**Outlook**, **OneDrive**, **SharePoint**, **Teams**) plus a **Human-in-the-Loop Approval** step before outbound Teams/Outlook actions.

---

### Visual Step-by-Step Workflow Map

```text
[Trigger] Microsoft Outlook Event Trigger (New email: Subject/Body matches PO / Slot / GRN / OTIF)
   │
   ▼
[Step 1 · Connector Action] Microsoft OneDrive -> Read latest CFA_Batch_Dispatch_*.csv
   │
   ▼
[Step 2 · Knowledge Lookup] Microsoft SharePoint -> Retrieve Retailer MRSL % & Penalty Clauses
   │
   ▼
[Step 3 · Agent Node (Sub-Agent)] "MRSL & OTIF Exception Analyzer"
   │   • Joins email PO/claim vs. OneDrive batch CSV + SharePoint SLA
   │   • Generates clean CSV rows & charts summary
   ▼
[Step 4 · Flow Control: Condition]
   ├── IF (Risk == "HIGH" OR Penalty_INR >= 50000 OR Slot_Gap_Min >= 30) ──┐
   │                                                                         ▼
   │   [Step 5 · Connector Action] OneDrive -> Save Exception CSV & Scorecard
   │                                                                         │
   │                                                                         ▼
   │   [Step 6 · Human-in-the-Loop Approval] Pause in Gemini Enterprise Inbox
   │       • Shows CSV table preview, Visual Chart Summary & Proposed Drafts
   │       • Operations Lead clicks [Approve] or [Reject]
   │                                                                         │
   │                                    ┌── IF Approved ─────────────────────┘
   │                                    ▼
   │   [Step 7A] Microsoft Outlook -> Send Slot Reschedule / Penalty Dispute Email
   │   [Step 7B] Microsoft Teams   -> Post Approved Action Card to Dispatch Channel
   │
   └── ELSE (Low Risk / Clean Match) ──> Save Clean Audit Row to OneDrive & Log Quietly
```

---

### Copy-Paste Prompt #2A — Workflow Builder Natural-Language Prompt

> Paste this into **Workflow Builder -> Workflows -> Create with prompt**:

```text
Create an automated multi-step supply chain Distribution & Logistics workflow named "Automated MT & Q-Comm Slot & OTIF Exception Workflow" using only Microsoft Outlook, Microsoft OneDrive, Microsoft SharePoint, and Microsoft Teams connectors.

Configure the workflow with the following trigger, sub-agent nodes, branching logic, CSV/visual outputs, and human approval steps:

1. Trigger (App Event with Filter):
   - Connector: Microsoft Outlook
   - Trigger on: New email received where Subject OR Body contains any of ("Purchase Order", "PO Alert", "Dock Slot", "Appointment", "GRN", "Shortage", "OTIF", "Penalty", "Blinkit", "Zepto", "DMart", "Reliance", "Instamart").

2. Step 1 — Fetch Depot Batch & Dispatch Tracker (Connector Step):
   - Connector: Microsoft OneDrive
   - Action: Find and read the most recent CSV/Excel dispatch and batch inventory file in folder "/SupplyChain_M365_Drop/".

3. Step 2 — Retrieve SLA & Penalty Policy Context (Knowledge / Connector Step):
   - Connector: Microsoft SharePoint
   - Action: Search the "Retail_SLAs_&_SOPs" site for the matching retailer's Minimum Remaining Shelf-Life (MRSL) threshold (default >=75% for Quick Commerce, >=65% for Modern Trade), slot grace window, penalty rate formula, and CFA/KAM owner contact list.

4. Step 3 — Run Sub-Agent Analysis, Visualization & CSV Generation (Agent Step):
   - Add a Gemini Agent node named "MRSL & OTIF Reconciliation Sub-Agent" using Step 1, Step 2, and Trigger email data.
   - Instruct the sub-agent to:
     (a) Compute exact remaining shelf-life percentage for allocated batches and compare truck ETA against the Outlook dock slot.
     (b) Determine whether any billed OTIF deduction is valid or disputable against SharePoint contract clauses.
     (c) Classify severity as "HIGH" if: MRSL breaches retailer minimum, ETA slips >=30 minutes past dock window, or financial risk/penalty is >= INR 50,000; otherwise classify as "ROUTINE".
     (d) Produce a clean single-row/multi-row CSV block matching schema:
         PO_Number, Retailer, Depot_City, SKU_Code, Batch_ID, MRSL_Pct, Required_MRSL_Pct, Slot_Status, Financial_Impact_INR, Severity, Root_Cause, Recommended_Action, Owner_Email
     (e) Generate a visual summary chart (Vega/Python chart showing impact in INR Lakhs by cause and MRSL vs. SLA threshold) plus a 4-bullet executive brief.

5. Step 4 — Conditional Routing (Flow Control · Condition):
   - Evaluate Severity == "HIGH" from Step 3.
   - Branch A ("High-Risk Exception"): Proceed to Steps 5, 6, and 7.
   - Branch B ("Routine / Clean Match"): Save clean log row to OneDrive ("/SupplyChain_M365_Drop/Outbound_Exceptions/Clean_Audit_Log.csv") and end workflow without disturbing Teams/Outlook.

6. Step 5 — Persist Exception File to OneDrive (Connector Step on Branch A):
   - Connector: Microsoft OneDrive
   - Action: Create or update "/SupplyChain_M365_Drop/Outbound_Exceptions/High_Risk_Exceptions_Today.csv" and attach the generated chart summary report.

7. Step 6 — Mandatory Human-in-the-Loop Approval Gate (Human in the Loop · Approval):
   - Pause execution and send an Approval request to the Operations Lead in Gemini Enterprise Inbox displaying:
     - Executive risk summary & visual chart
     - Exact CSV exception rows and estimated INR at risk
     - Proposed Microsoft Outlook email (Recipient, Subject, Body for slot reschedule or GRN penalty dispute)
     - Proposed Microsoft Teams channel escalation message

8. Step 7 — Post-Approval Execution (Branch A, ONLY if Approved):
   - Step 7A (Microsoft Outlook): Send the approved slot reschedule or OTIF penalty dispute email.
   - Step 7B (Microsoft Teams): Post an alert card to channel "MT-QComm-Dispatch-Control" tagging the Depot Lead and Key Account Manager with the CSV OneDrive link and next action.
```

---

### Companion Sub-Workflows #2B (Optional Reusable Workflow Nodes)

If you prefer two smaller scheduled sub-workflows linked as **Agents as nodes**, create these in **Workflow Builder -> Workflows**:

1. **Sub-Workflow 1 — Daily 08:00 AM Batch MRSL & Slot Pre-Flight Scanner:**
   > Schedule daily at 08:00 AM. Read `CFA_Batch_Dispatch_Today.csv` from **Microsoft OneDrive**, check **Microsoft SharePoint** retailer MRSL policies, compute batch risk %, render a Retailer vs. Risk Bar Chart, export `Morning_Slot_&_MRSL_Watchlist.csv` to OneDrive, and post a single summary message to **Microsoft Teams** channel `MT-QComm-Dispatch-Control` highlighting only `Red` and `Amber` orders.

2. **Sub-Workflow 2 — Weekly Friday GRN & OTIF Penalty Reconciliation Workflow:**
   > Schedule every Friday at 04:00 PM. Search **Microsoft Outlook** for all weekly retailer GRN deduction/penalty emails, match invoice and batch logs in **Microsoft OneDrive**, validate against penalty rate cards in **Microsoft SharePoint**, generate `Weekly_OTIF_Penalty_Dispute_Register.csv` + a Recoverable INR Claim Chart, pause for **Human Approval** in Inbox, then dispatch approved dispute packs via **Microsoft Outlook**.

---

## 5. Chat Agent vs. Workflow Builder: Quick Side-by-Side Guide

| Dimension | Version 1 · General Chat Agent | Version 2 · Automated Workflow |
| :--- | :--- | :--- |
| **Trigger Mode** | Human asks in chat (or clicks Suggested Prompt) | Automatic on Outlook email arrival or `08:00 AM` schedule |
| **Strength** | Interactive "what-if" Q&A, ad-hoc charts, deep-dive drilldowns | Standardized repeatable triage, background CSV creation, conditional routing |
| **Sub-Agent Pattern** | Root orchestrator delegates across 3 Sub-Agents (`Scout`, `Analyst`, `Defender`) | Sequential nodes + `Agents as nodes` sub-agent + `Condition` branch |
| **Human Control** | Interactive confirmation before sending Outlook/Teams drafts | Built-in **Human-in-the-Loop Approval** in Gemini Enterprise Inbox |
| **Demo Moment** | Ask a conversational question -> get charts + downloadable CSVs -> approve draft | Drop a mock Blinkit/DMart delay email into Outlook -> watch Inbox Approval -> post to Teams |

---

## 6. Sample Mock CSV (`CFA_Batch_Dispatch_Today.csv`) for Immediate Testing

Drop this sample CSV into **Microsoft OneDrive (`SupplyChain_M365_Drop/CFA_Batch_Dispatch_Today.csv`)** and send one test email to your connected Outlook inbox (e.g., Subject: `[Dock Slot & GRN Alert] Blinkit PO-88412 Mumbai MRSL Hold & DMart Slot Delay`):

```csv
PO_Number,Retailer,Depot_City,SKU_Code,SKU_Name,Batch_ID,Total_Shelf_Life_Days,Days_Remaining_At_Delivery,Booked_Slot_IST,Expected_ETA_IST,Order_Qty_Cases,Invoice_Value_INR,Owner_Email
PO-88412,Blinkit,Mumbai,SKU-104,Aashirvaad Select Atta 5kg,BTH-2409A,180,118,14:00,14:15,420,294000,mumbai.cfa@demo-cpg.com
PO-88419,Zepto,Bengaluru,SKU-209,Sunfeast Dark Fantasy Choco Fills,BTH-2410C,270,224,11:00,12:10,650,455000,blr.cfa@demo-cpg.com
PO-88425,DMart,Pune,SKU-312,YiPPee! Magic Masala 12-Pack,BTH-2408F,240,144,09:30,09:40,900,540000,pune.cfa@demo-cpg.com
PO-88431,Reliance Smart,Delhi,SKU-405,Bingo! Mad Angles Achari Masti,BTH-2411B,180,152,16:00,17:35,380,171000,delhi.cfa@demo-cpg.com
PO-88438,Swiggy Instamart,Hyderabad,SKU-118,Sunfeast Farmlite Digestive,BTH-2409D,210,145,10:00,10:05,510,306000,hyd.cfa@demo-cpg.com
```

*Expected Demo Catch:*
- **PO-88412 (Blinkit Mumbai):** `118 / 180 = 65.6%` MRSL (breaches `>=75%` Quick Commerce policy -> **High Risk · INR 2.94L**) -> Agent flags immediate batch swap!
- **PO-88419 (Zepto Bengaluru):** `224 / 270 = 83.0%` MRSL (OK), **but `ETA 12:10` vs `Slot 11:00` (`+70 min`)** -> Triggers slot-reschedule draft!
- **PO-88425 (DMart Pune):** `144 / 240 = 60.0%` MRSL (breaches `>=65%` Modern Trade policy -> **High Risk · INR 5.40L**) -> Triggers depot hold & replacement batch search!
- **PO-88431 (Reliance Smart Delhi):** `+95 min` ETA slip past `16:00` dock cutoff -> Triggers Teams alert & slot move request!
- **PO-88438 (Swiggy Instamart Hyderabad):** `69.0%` MRSL (`<75%` Quick Commerce policy -> **High Risk · INR 3.06L**) -> Caught cleanly before truck leaves bay!
