# HookBrief Studio

A Forge app for Jira that helps business/content teams score a short-video hook (0-10 with reasons) and turn an issue into a 30-second video brief: hook, timed beats, caption question, and a publish checklist (original characters, AI label, English captions, pinned comment).

Built for Codegeist 2026, Apps for Business Teams category. Original work by Ammnesia Studio. AI assistance was used to write code; scoring rules are deterministic and run locally in the app — no Forge LLM calls, no external APIs, no user data leaves Atlassian.

## How it works
- `manifest.yml` — `jira:issuePanel` module + resolver function.
- `src/score.js` — pure scoring/brief logic, unit-tested.
- `src/index.js` — Forge resolver exposing `scoreHook` and `makeBrief`.
- `static/main/` — Custom UI panel.

## Run tests
```bash
npm test
```

## Deploy (requires your free Atlassian Cloud developer site)
```bash
npm install -g @forge/cli
forge login
forge register   # creates your app id; paste it into manifest.yml
npm install
forge deploy -e production
forge install -e production
```
Then enable distribution in the Atlassian developer console to get the installation link for judges: Developer Console → your app → Distribution → Edit distribution controls → enable sharing.

## Limits (honest)
Hook scoring is a heuristic checklist, not a virality guarantee. The panel does not read issue fields yet; the team pastes the hook/topic.
