# Example: Filled Pre-Read (Week 3)

*Fictional. The initiative, teams, handles, and numbers are invented to show `03_pre_read_template.md` in use.*

---

## Lantern control-plane migration: Senior Working Staff pre-read

**Meeting date:** 2027-01-19 | **Phase:** Pre-OKR convergence | **Target OKR lock:** 2027-02-12 | **Days to lock:** 24

**Published:** 2027-01-18, 10:00 | **Comments close:** 2027-01-19, 08:00

- **Deciders today:** @chair
- **Speaking today:** @routing-lead, @auth-lead, @sandbox-lead
- **Partner leads joining:** @partner-infra-lead, @product-alpha-lead
- **Observers:** Attendance is optional this week. Questions go in the comments.

### 1. Pulse and decisions needed today

**Overall status:** Yellow. One workstream is Green and two moved up from Red, but the routing capacity RFC is stuck on a peak-load number that Product Alpha has not confirmed.

**Decisions needed today:**

1. **Routing sizing assumption:** Size the capacity RFC to a 120k QPS peak now, or hold another week for Product Alpha's number. **Decider:** @chair. **Input from:** @routing-lead and @product-alpha-lead
2. **Unowned seam S-3:** Name a permanent owner for the shared staging environment refresh. **Decider:** @chair

### 2. Convergence burn-down

| Measure | Last week | This week | Change |
| :--- | :---: | :---: | :---: |
| Open Reds | 2 | 1 | -1 |
| Open Yellows | 2 | 2 | 0 |
| Unowned seams | 3 | 2 | -1 |
| Unsigned handshakes | 2 | 2 | 0 |
| **Total open items** | 9 | 7 | -2 |
| Overdue actions | 0 | 1 | +1 |

*Clarity velocity this week is 2: total open items fell from 9 to 7.*

### 3. Carried over

| Log ID | Item | Owner | Was due | New date or escalation |
| :--- | :--- | :--- | :--- | :--- |
| A-4 | Confirm peak QPS for Tier-1 traffic | @product-alpha-lead | 2027-01-15 | Confirm by 2027-01-22, or the chair escalates |

### 4. Workstream tracker

*RAG definitions are in the charter, section E. The number after the colour counts consecutive weeks at that colour.*

| Workstream | Lead | RAG (weeks) | Planning artifact or focus | Top blocker, risk, or seam | Next step: owner and date | Ask today |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Traffic routing** | @routing-lead | 🔴 Red (1) | Capacity RFC | Peak QPS still unconfirmed. Yellow for two weeks, so the aging rule makes it Red | @chair sets a decision deadline today | Decide the sizing assumption |
| **Auth propagation** | @auth-lead | 🟡 Yellow (1) | v2 token propagation API contract (H-1) | Partner Infra named a DRI last week, but headcount for the API is pending | @partner-infra-lead confirms staffing by 2027-01-22 | Confirm the staffing date in the handshake block |
| **Sandbox environments** | @sandbox-lead | 🟡 Yellow (1) | Multi-tenant sandbox sizing | On-call during alpha has an interim DRI only (S-2) | @sandbox-lead proposes a permanent owner by 2027-01-26 | None this week |
| **Migration tooling** | @tooling-lead | 🟢 Green (1) | Schema migration sizing RFC, published | None | None | Skip live |

### 5. Partner Handshake status

| Partner org | Partner DRI | What we need | What they need | Handshake status | RAG |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Partner Infra** | @partner-infra-lead | v2 Auth Token Propagation API (H-1) by 2027-03-31 | Two pilot integrations on the new API by 2027-04-30 | In Review | 🟡 |
| **Product Alpha** | @product-alpha-lead | Two pilot production workloads (H-3) by 2027-04-15, and the peak QPS number now | Self-serve multi-tenant sandbox (H-2) by 2027-03-15 | Draft | 🟡 |

### 6. Live decisions and escalations

*Filled in by the scribe during the meeting and copied to the running log within 24 hours.*

- **Routing sizing:** Size to a 120k QPS peak now. Revisit if Product Alpha's number differs by more than 20%. Decided by @chair. **Log ID:** D-5
- **Peak QPS:** @product-alpha-lead to confirm by 2027-01-22. If it is missed, @chair sends an escalation brief. **Log ID:** A-4
- **Seam S-3:** @tooling-lead stays interim DRI. @chair to propose a permanent owner by 2027-01-26. **Log ID:** A-7
