# 8. Forum Eval (Pre-OKR Convergence Phase)

During the unplanned phase, the forum is evaluated on **clarity velocity, unowned-seam detection, and partner convergence** rather than schedule adherence. The targets, weights, and thresholds below are illustrative. Tune them once OKRs lock.

## A. Structure eval

| Dimension | Pass criteria | Fail mode | Diagnostic question |
| :--- | :--- | :--- | :--- |
| **Room clarity (any size)** | Every attendee has a stated role: decider, workstream DRI, partner DRI, or observer. Agenda time goes to deciders, DRIs with an open item, and partner DRIs in the handshake block. Observers comment in the pre-read | People with no owned item and no stated role. Decisions put to the whole room | Can every person in the room name the scope, RFC, or partner dependency they own, or say that they are observing? |
| **Two-tier cadence** | Weekly working session for the people with open items. Monthly full-org all-hands and demo. Notes after every meeting | Weekly blocker triage combined with broad org broadcasts | Are people outside the working group getting context async rather than losing an hour weekly? |
| **Partner inclusion** | Partner leads whose handshake is Yellow or Red join for the timeboxed 15-minute handshake block | Partner teams are absent, so leads guess external priorities | Did we verify mutual assumptions with partner leads live rather than assuming alignment? |

### When the room is large and you cannot change it

The invite list is often not yours to set, so room size is not scored. These four moves keep a large room working:

- Publish who speaks. Name the deciders and the DRIs with open items at the top of the pre-read.
- Route observer questions through the pre-read comments. The chair picks which ones get airtime.
- Give every decision a named decider. The room advises and does not vote.
- Mark attendance optional for anyone with no open item that week, and send notes within 24 hours.

## B. RAG

The RAG definitions and the aging rule are in `00_forum_charter.md`, section E. They are defined once so that the pre-read and this eval cannot drift apart.

## C. Execution scorecard

| Category | Weight | 1: Needs overhaul | 3: Functional | 5: High-leverage convergence cadence |
| :--- | :---: | :--- | :--- | :--- |
| **1. Signal-to-noise ratio** | 25% | Time is spent reading Green status updates or debating unprepped topics | Green items are skipped, with an occasional recap of pre-read notes | Live time goes to pre-read questions, Reds, Yellows, and partner handshakes |
| **2. Unowned-seam detection** | 25% | Cross-team gaps (staging, on-call, migration tooling) go unnoticed until the build phase | Gaps surface reactively when someone hits a blocker | Leads actively surface grey areas and assign interim investigation DRIs weekly |
| **3. Partner convergence** | 20% | Both orgs draft isolated OKRs with mismatched timelines or APIs | Partner leads attend sporadically to share updates | Partner leads co-sign dependency contracts and target dates before either org locks OKRs |
| **4. Risk and sizing rigor** | 15% | Commitments are made without capacity, latency, or blast-radius estimates | T-shirt sizing is completed for core features only | Scoping explicitly accounts for peak load, reliability SLOs, rollout blast radius, and toil |
| **5. Candor and escalation speed** | 15% | Leads hide ambiguity, and partner deadlocks linger for weeks | Ambiguities are flagged when the chair prompts | Leads flag Yellows early, and hard partner deadlocks reach the escalation owners within the escalation clock |

## D. How to score

- **Who:** the chair scores. For a second view, ask two or three leads to score separately and compare.
- **When:** end of week 2 for a baseline, end of week 4 for the checkpoint, then monthly until lock.
- **How:** score each category from 1 to 5. Use 2 and 4 when the forum sits between two descriptions. Multiply each score by its weight and add the results. The total is out of 5.
- **Record:** keep every scoring in the table below so the trend stays visible.

| Category | Weight | Week 2 | Week 4 | Month 2 |
| :--- | :---: | :---: | :---: | :---: |
| 1. Signal-to-noise ratio | 25% | [1 to 5] | [1 to 5] | [1 to 5] |
| 2. Unowned-seam detection | 25% | [1 to 5] | [1 to 5] | [1 to 5] |
| 3. Partner convergence | 20% | [1 to 5] | [1 to 5] | [1 to 5] |
| 4. Risk and sizing rigor | 15% | [1 to 5] | [1 to 5] | [1 to 5] |
| 5. Candor and escalation speed | 15% | [1 to 5] | [1 to 5] | [1 to 5] |
| **Weighted score** | 100% | [Total] | [Total] | [Total] |

### What the score triggers

| Weighted score | Call | What to do |
| :--- | :--- | :--- |
| 4.0 or higher | Keep | Change nothing. Rescore in a month |
| 3.0 to 3.9 | Fix | Apply the first fix for the lowest category |
| Below 3.0, or any category at 1 | Restructure | Revisit the charter with the sponsor: roles, agenda, and pre-read deadlines |

### First fix by category

| Lowest category | First fix |
| :--- | :--- |
| Signal-to-noise ratio | Enforce the pre-read deadlines. Stop any Green that is read aloud |
| Unowned-seam detection | Ask every DRI to name one seam in their pre-read row. Review the seam table in the log every week |
| Partner convergence | Invite partner leads by handshake status. Put unsigned handshakes first in the handshake block |
| Risk and sizing rigor | Require evidence links for checklist items 5 to 7 before a workstream can be Green |
| Candor and escalation speed | Apply the aging rule without exceptions. The chair meets one-to-one with any DRI whose row has not changed in two weeks |

## E. Countable measures

The scorecard is a judgment. These are counts, taken from the pre-read and the running log.

| Measure | Source | Healthy sign |
| :--- | :--- | :--- |
| Clarity velocity: the weekly drop in total open items (Reds, Yellows, unowned seams, unsigned handshakes) | Pre-read, section 2 | Positive in most weeks after week 2 |
| Decisions made per meeting | Running log | At least one. Zero for two weeks running means the forum is only reporting |
| Age of the oldest open Red | Pre-read, section 4 | Never past its decision deadline |
| Dependencies with a named counterpart DRI | Checklist item 3 | 100% before lock |
| Handshakes signed | Pre-read, section 5 | 100% before lock |
| Actions closed by their due date | Running log | Rising |
