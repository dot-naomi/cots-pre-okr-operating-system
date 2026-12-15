# 0. Forum Charter & Setup Block

Fill this page first. Every other file in the kit takes its names, dates, and rules from here.

## A. Setup block

| Parameter | Value | Default or example |
| :--- | :--- | :--- |
| Initiative | [Initiative name] | |
| Forum name | [Forum name] | Senior Working Staff |
| Phase | Pre-OKR convergence | |
| Planning period | [Period the OKRs cover] | H1 2027 |
| Target OKR lock date | [YYYY-MM-DD] | |
| Chair | @[Name] | The CoTS, or whoever runs the forum |
| Sponsor | @[Name] | Approves this charter |
| Scribe | @[Name] | Owns the running log |
| Timekeeper | @[Name] | Can be the scribe |
| Escalation owners | @[Name] and @[Name] | One per org, such as each org's VP |
| Meeting slot | [Day, time, length] | Weekly, 60 minutes |
| Broadcast | [Cadence and channel] | Monthly all-hands and demo, plus notes after every meeting |
| Pre-read deadlines | Rows updated T-[48]h, published T-[24]h, comments close T-[2]h | T is the meeting start |
| Yellow aging limit | [2] weeks | Rule in section E |
| Escalation clock | [48] hours | Rule in section E |
| Handshake re-sign trigger | Date slip of more than [2] weeks | `05_partner_handshake.md`, section 6 |
| Partner orgs | [Org and counterpart lead], one line each | One Partner Handshake per org |
| Links | Running log: [link]. Pre-reads: [link]. Handshakes: [link] | |

The examples in this kit are written for an infrastructure initiative (QPS, canary, on-call). Swap that vocabulary for your domain's. The structure does not change.

## B. Purpose

This forum exists to take [initiative] from unplanned to locked OKRs by [lock date]. It is done when every workstream has bounded scope, every dependency is owned on both sides, and no seam between teams is left without an owner.

It is not a status meeting. Anything that is on track is read, not presented.

## C. What this forum decides and what it escalates

| The forum decides | The forum escalates |
| :--- | :--- |
| Workstream boundaries and non-goals | Headcount or budget beyond what the leads control |
| Interim DRIs for unowned seams | A partner deprioritization that blocks planning |
| Sequencing and the cut line across workstreams | A trade-off between orgs that the two leads cannot settle |
| Which sizing assumptions the plan is built on | Any change to the OKR lock date |

**Decision rule:** every decision has a named decider, written in the pre-read. The room advises and the decider decides. This holds at any room size.

## D. Roles

Every attendee holds one of these roles each week. The room can be any size, because only the roles marked "Yes" get agenda time.

| Role | Agenda time | Responsibilities |
| :--- | :---: | :--- |
| **Chair** | Yes | Publishes the pre-read, runs the meeting, calls deadlocks, sends escalation briefs |
| **Decider** | Yes | Named per decision. Makes the call in the meeting or sets a deadline for it |
| **Workstream DRI** | When Red, Yellow, or holding a decision | Updates their row before the deadline, owns their discovery checklist, raises seams |
| **Partner DRI** | In the handshake block | Co-owns one Partner Handshake. Joins when it is Yellow or Red |
| **Scribe** | Read-back only | Records decisions, actions, and seams live. Updates the running log within 24 hours |
| **Observer** | No | Comments in the pre-read before comments close. Attendance is optional |
| **Sponsor** | On request | Approves the charter. Rules on escalations before the decision deadline |

## E. Operating rules

### RAG definitions

These are the only RAG definitions in the kit. During this phase RAG measures clarity and alignment, not schedule.

| Colour | Means | Requires | Airtime |
| :--- | :--- | :--- | :--- |
| 🟢 **Green** | Scope is bounded, the RFC and sizing are on track, and each partner dependency is acknowledged by a named counterpart | Nothing | None, unless challenged in pre-read comments |
| 🟡 **Yellow** | Scope is ambiguous, a sizing assumption such as traffic or capacity is unverified, or partner bandwidth is unconfirmed | An owner and a date for the next step | Yes |
| 🔴 **Red** | Hard impasse: no workstream DRI, an unowned seam, or a partner deprioritization that blocks planning | An owner and a decision deadline, both set in the meeting | First |

### Aging rule

A Yellow is reported as Red when either of these is true:

- It has no owner or no date for its next step.
- It has been Yellow for the Yellow aging limit (two consecutive pre-reads by default) and its next step has still not landed.

### Pre-read rule

Rows are updated, the pre-read is published, and comments close at the deadlines in the setup block. A Green that draws no comment before comments close is accepted as read.

### Escalation rule

The chair calls a deadlock when two DRIs agree they cannot settle an issue at their level, or when a Red passes its decision deadline. An escalation brief (`06_escalation_brief.md`) goes to the escalation owners within the escalation clock.

### Notes rule

Decisions, actions, and seams go into the running log within 24 hours of the meeting. The notes are the broadcast for anyone who did not attend.

## F. Exit gate

The forum has converged when all of these are true:

- [ ] Every workstream has a named DRI and a completed discovery checklist with evidence linked.
- [ ] Every Partner Handshake is signed by both sides.
- [ ] There is no open Red. Every remaining Yellow has an owner and a date, and the sponsor has accepted it as a known risk.
- [ ] Every seam in the running log has a permanent owner or is recorded as a non-goal.
- [ ] Both orgs' draft OKRs contain the deliverables listed in the handshakes.

After OKR lock, choose one and record it in the running log:

- **Re-charter** as an execution review. RAG switches from clarity to schedule, the scorecard weights are retuned, and membership is reviewed.
- **Close** the forum. Final notes go out, open actions are handed to their owners, and the series is cancelled.

## G. Approval

Charter approved by sponsor @[Name] on [YYYY-MM-DD].
