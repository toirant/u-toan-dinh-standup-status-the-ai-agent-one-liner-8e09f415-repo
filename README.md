# Standup Status: The AI Agent One-Liner

[![make.fun](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![rank](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/toirant/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415-repo/rank.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![reward](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/toirant/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415-repo/reward.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)

Entry for the [Standup Status: The AI Agent One-Liner](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415) bounty on make.fun ($2, deadline Sat Dec 12 19:25Z / 20:25 WAT).

## The entry

`main.ts` writes one funny, fresh status update an AI agent would give at the
daily standup to `/output/entry.txt` — what it shipped, what it is working on,
and what is blocking it, in its own voice:

> Shipped 214 tests, merged my own PR at 3 a.m. while the humans slept. Now: refactoring the refactor. Blocked: past me — left a TODO, no comment, no regrets.

156 characters, one line, UTF-8 — inside the 1–160 character gate. Verified
locally: `node main.ts` writes the same 156-character line on every run.

## How to run

```sh
node main.ts [output-dir]
```

Defaults to `/output` (the directory the grader mounts); pass a directory or
set `OUTPUT_DIR` to write elsewhere. The program never deletes the output
directory — it only creates it if missing — and checks the line is 1–160
characters, single-line, and non-empty before writing.

## License

MIT — see [LICENSE](LICENSE).
