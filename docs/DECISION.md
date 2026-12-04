# DECISIONS (append only, newest at the bottom)

| # | Decision | Why |
|---|---|---|
| 1 | Rules live in one file, AGENTS.md | Read by both Antigravity and Copilot, so switching tool needs no rewrite |
| 2 | Project state lives in docs/HANDOFF.md, not in chat | Chat memory does not transfer between tools; files do |
| 3 | HANDOFF.md is updated after every step | The quota can end without warning |
| 4 | I commit, the AI never does | Real checkpoints, my own history, and I review everything |
| 5 | AI works in plan mode, one small step at a time | Saves quota and I understand each change (needed for the defense) |
| 6 | Backend: Node + Express + Swagger | Same language as Angular, simple to put in Docker |