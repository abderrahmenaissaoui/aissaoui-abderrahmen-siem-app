---
name: handoff
description: Update docs/HANDOFF.md after every completed user story, or when the user says handoff or the quota is nearly over, so another AI tool can continue.
---
1. Run git status and git log -1 --oneline (read only).
2. Rewrite docs/HANDOFF.md completely, keeping its headings: Done, In progress, Next step, Then, How to run, Problems.
3. Set "Updated:" to today's date and the tool name you are.
4. Exactly one "Next step", scoped to one full user story.
5. Maximum 40 lines. No secrets, passwords or tokens.
6. If a technical choice was made, add a row to docs/DECISIONS.md.
7. Finish by telling me: "Handoff updated. Please commit."