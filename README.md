# Chief of Technical Staff (CoTS) Pre-OKR Operating System

A kit for standing up and running a senior working forum during the **Pre-OKR (convergence) phase** of a high-priority initiative, when neither the core org nor its partner teams have locked goals yet.

It works at any room size. Roles, not headcount, decide who gets agenda time.

## Set up a new forum

1. Fill the setup block and charter in `00_forum_charter.md`, then get the sponsor's approval.
2. Work through week 0 in `01_launch_sequence.md`: a roster with roles, the running log, one checklist per workstream, and one handshake per partner org.
3. Publish the first pre-read from `03_pre_read_template.md` and run the kickoff with `02_meeting_agenda.md`.
4. Repeat weekly: pre-read, meeting, running log. Send an escalation brief when a deadlock is called.
5. Score the forum at weeks 2 and 4 with `08_forum_eval.md`. Stop when the exit gate in the charter is met.

## What is in the kit

| File | When you use it | What it is |
| :--- | :--- | :--- |
| `00_forum_charter.md` | Once, before anything else | Setup block, purpose, decision rights, roles, RAG definitions, operating rules, exit gate |
| `01_launch_sequence.md` | Weeks 0 to 4 | Checklist for standing the forum up |
| `02_meeting_agenda.md` | Every meeting | Timeboxed run of show for 60, 45, and 30 minutes |
| `03_pre_read_template.md` | Every week | Exception-based pre-read with a convergence burn-down |
| `04_running_log.md` | Every week | Decisions, actions, unowned seams, and escalations across the life of the forum |
| `05_partner_handshake.md` | Once per partner org | Co-signed deliverables, assumptions, sign-off, and change control |
| `06_escalation_brief.md` | When a deadlock is called | One-page brief for the escalation owners |
| `07_discovery_checklist.md` | Once per workstream | Nine scoping items with evidence links |
| `07_discovery_checklist.json` | Optional | The same checklist as data, for tools that take a checklist as JSON |
| `08_forum_eval.md` | Weeks 2 and 4, then monthly | Structure eval, scorecard, scoring steps, and countable measures |
| `examples/` | When you want to see it filled in | A fictional week 3 pre-read and a scored scorecard |
| `cots_pre_okr_operating_system.pdf` | When you want it on paper | Everything above in one printable file |

## Glossary

- **CoTS:** Chief of Technical Staff. The person who chairs the forum.
- **Convergence:** the planning phase before OKRs lock, when scope and dependencies are still being settled.
- **DRI:** directly responsible individual. One named owner.
- **Handshake:** the Partner Handshake. The signed record of what two orgs will deliver to each other.
- **OKR and KR:** objectives and key results, and a single key result.
- **RAG:** red, amber, green. This kit says Yellow for amber.
- **RFC:** request for comments. A written design or scoping proposal.
- **Seam:** work that sits between teams and that nobody has claimed.
- **SLO:** service level objective.
- **T-24h:** 24 hours before the meeting starts.
- **TLM, EM, IC, TPM:** tech lead manager, engineering manager, individual contributor, technical program manager.

## Printable version

The PDF is generated from the Markdown files, so the two cannot drift. Rebuild it after any edit:

```
node tools/build_pdf.mjs
```

The script needs Node 18 or later and Google Chrome. Set the `CHROME` environment variable to use another Chromium-based browser.

## License

MIT. See `LICENSE`.
