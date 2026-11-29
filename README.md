# SEO Improvements

Working repo for Brian's SEO program across all projects. It does two jobs:

1. **Keeps search-engine and channel rules current** (`engines/`), with a date and source on every rule.
2. **Bridges Claude and Muse.** Muse (Brian's assistant with Anthropic API access) cannot see the Claude project, so both assistants read and write files here.

## Layout

| Path | What it holds |
|---|---|
| `STRATEGY.md` | Program rules, tiers, execution sequence, open decisions |
| `CHECKLIST.md` | Where each project registers, plus the chronological task list (worked top to bottom) |
| `engines/*.md` | One file per engine/channel: current rules, recent changes, verification status |
| `projects/*.md` | One file per project: tier, wedge channels, actions, status |
| `bridge/LOG.md` | Append-only, dated handoff log between Muse and Claude |

## Roles (set by Brian, 2026-11-24)

- **Muse: research and recommendations.** Muse may append to `bridge/LOG.md` and push proposals to a branch named `muse/<topic>` (or open a PR). Muse does not commit directly to `main` outside the log.
- **Claude: final approval and code changes.** Claude reviews Muse's proposals, merges what it approves into `engines/`, `projects/`, `STRATEGY.md` and `CHECKLIST.md`, and makes all code changes on Brian's sites and apps.
- **Brian: goals and anything that can't be undone.** Those stay `ASK BRIAN`.

## How Muse and Claude use it

1. **Read first.** Before working, read `bridge/LOG.md` (newest at the bottom) and the files you plan to touch.
2. **Log every handoff.** Append an entry to `bridge/LOG.md`; never edit or delete past entries.
3. **Update the source of truth.** Rule changes go in `engines/`, project decisions in `projects/`, program changes in `STRATEGY.md`. The log points to them.
4. **Source and date everything.** Each rule carries `Verified: YYYY-MM-DD` and a source URL, or `Status: NEEDS VERIFICATION`.
5. **Small commits, clear messages.** Prefix with the author: `muse: ...` or `claude: ...`.
6. **Brian decides.** Anything that changes a project's goal or can't be undone is logged as `ASK BRIAN` and waits.

## Guardrails

No paid tools. No gray-hat tactics. Measure against money (revenue, leads, signups), not rankings alone.

**This repo is public.** Never commit API keys, tokens, passwords, analytics exports, revenue figures, or client personal data. Keep those out of the bridge log too.
