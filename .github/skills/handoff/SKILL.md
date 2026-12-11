---
name: handoff
description: Update docs/HANDOFF.md after every completed task and when a story ends, or when the user says handoff or the quota is nearly over, so another AI tool can continue.
---
1. Run git status and git log -1 --oneline (read only).
2. Rewrite docs/HANDOFF.md completely, keeping its headings.
3. Set "Updated:" to today's date and the tool you are. Set "Branch:" to the story's branch.
4. "Current story": id, title, status (not started, in progress, blocked, done).
5. "Task checklist": the tasks of the approved plan. Tick [x] only what was verified. For the task in progress add one line: what is done, what is left, which files are half-written.
6. When a story is done: add it under "Stories done" with the date, set "Current story" to the next story in docs/BACKLOG.md, and leave its checklist empty.
7. Maximum 50 lines. No secrets, passwords or tokens.
8. If a technical choice was made, add a row to docs/DECISIONS.md.
9. If the current story needs a lesson marked PENDING, write it under "Problems / open questions".
10. If a batch is active, keep the Batch queue section: one line per story with its branch and status (queued, in progress, done, stopped).
11. When a story of a batch is done, set Current story to the next story of the Batch queue.
12. Finish by telling me: "Handoff updated. The commit follows the Git rules in AGENTS.md."
