---
name: learning-log
description: Use after every completed user story to document, in beginner-friendly language, each course concept used in the code, in docs/LEARNING-LOG.md.
---
1. List the Angular concepts used or touched in this story (component, binding, directive, pipe, service, signal, route, form, guard, interceptor, test, etc.).
2. Open the matching lesson in docs/course/lessons/ (index in docs/course/structure.md). Use the course's words, and the French term from the glossary when there is one.
3. For each concept, add one entry at the bottom of docs/LEARNING-LOG.md in this format:

## <Concept> / <French term> (course: lessons/<file>)
- Where: <file path(s)>
- In one sentence: <simple definition>
- Real-life comparison: <one comparison>
- How it works here: <max 3 lines, plain words, no jargon>
- Old-style equivalent: <for example *ngFor for @for, or "none">
- Common mistake: <one, taken from the lesson when it has one>
- Exam question: <one likely question> -> <short answer>

4. If the concept already has an entry, do not repeat it. Add one line "Also used in: <file>" under it.
5. If the concept is not in the course, write "(not in the course)" instead of a lesson.
6. If the code differs from what the lesson teaches (syntax or naming), add "Differs from the course: <what and why>".
7. Write for an absolute beginner. Never skip an entry because it looks obvious. Maximum 10 lines per entry.
