# 5. Partner Handshake

*One copy per partner org. It records what each side will deliver to the other, so both can put matching deliverables in their OKRs. Delete this note.*

---

## Partner Handshake: [Initiative name] and [Partner org]

**Initiative:** [Initiative name] | **Partner org:** [Partner team name] | **Planning period:** [Period the OKRs cover] | **Target OKR lock:** [YYYY-MM-DD]

**Sponsor or chair:** @[Name] | **Partner lead or TPM:** @[Name]

**Status:** [Draft, In Review, Signed, or Reopened] | **Version:** [n] | **Last reviewed:** [YYYY-MM-DD]

### 1. Shared problem statement and why now

**Joint outcome:** [One or two sentences on what works end to end when both teams deliver, e.g., "Migrate Tier-1 product traffic onto the new control plane with zero P0 regressions and under 15ms p99 overhead."]

**Non-goals for this planning period:**

- [Item 1, e.g., Multi-region active-active failover]
- [Item 2, e.g., Legacy v1 deprecation for long-tail internal tools]

### 2. Mutual deliverables and interface contracts

*Both teams commit to carrying these exact deliverables in their OKRs for the planning period.*

| ID | Deliverable or interface | Owning org and DRI | Consuming org and DRI | Required spec or SLA | Target ready date | In draft OKRs? |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| H-1 | **[e.g., v2 Auth Token Propagation API]** | [e.g., Partner Infra, @DRI] | [e.g., Core Runtime, @DRI] | [e.g., RFC-104, p99 under 5ms at 50k QPS] | [Date] | [Yes, or Pending headcount] |
| H-2 | **[e.g., Multi-Tenant Sandbox Environment]** | [e.g., Control Plane, @DRI] | [e.g., Product Alpha, @DRI] | [e.g., 99.5% uptime, self-serve onboarding] | [Date] | [Yes or No] |
| H-3 | **[e.g., 2 Pilot Production Workloads]** | [e.g., Product Alpha, @DRI] | [e.g., Reliability, @DRI] | [e.g., Shadow traffic enabled, weekly bug triage] | [Date] | [Yes or No] |

### 3. Shared assumptions and guardrails

*These three lines fit an infrastructure initiative. Replace them with the assumptions your plan depends on.*

- **Expected peak load or scale:** [e.g., 50k QPS baseline, 120k QPS peak burst]
- **Reliability and rollout bar:** [e.g., Shadow mode for 2 weeks, then 1% canary, 10%, and 100% with automated rollback]
- **Joint on-call and escalation path:** [Who takes the first page during alpha and beta integration?]

### 4. Unresolved trade-offs

- **Open trade-off 1:** [e.g., If the partner org cannot staff the v2 API by Date X, the initiative org builds a temporary shim, adding about 3 weeks to its timeline.]
- **Decision deadline:** [Date] | **Escalation owners if unresolved:** @[Name] and @[Name]

### 5. Sign-off

*Signing means each lead confirms that the deliverables in section 2 are in their org's draft OKRs.*

| Org | Name and role | Signed on |
| :--- | :--- | :--- |
| [Initiative org] | @[Name], [role] | [YYYY-MM-DD] |
| [Partner org] | @[Name], [role] | [YYYY-MM-DD] |

### 6. Change control

The status returns to Reopened, and the handshake goes on the next agenda, when any of these happens:

- A target ready date moves by more than the re-sign trigger in the setup block.
- A required spec or SLA changes.
- A DRI on either side changes.
- A deliverable is dropped from either org's OKRs.

The chair reviews every signed handshake once a month until lock. Each change is recorded here and in the running log.

| Version | Date | What changed | Agreed by |
| :--- | :--- | :--- | :--- |
| 1 | [YYYY-MM-DD] | First signed version | @[Name] and @[Name] |
